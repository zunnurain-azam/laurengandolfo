import React, { useEffect, useState } from "react";
import { FaPen, FaTrash, FaQuoteLeft } from "react-icons/fa6";
import api from "../api/api";

const emptyForm = { name: "", role: "", text: "", order: 0 };

const ManageTestimonials = () => {
  const [list, setList] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [fetching, setFetching] = useState(true);

  const fetchData = async () => {
    const res = await api.get("/testimonials");
    setList(res.data);
    setFetching(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = { ...form, order: Number(form.order) || 0 };
    try {
      if (editingId) {
        await api.put(`/testimonials/${editingId}`, payload);
      } else {
        await api.post("/testimonials", payload);
      }
      resetForm();
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (t) => {
    setForm({ name: t.name, role: t.role, text: t.text, order: t.order });
    setEditingId(t._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this testimonial?")) return;
    await api.delete(`/testimonials/${id}`);
    fetchData();
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-3xl font-bold text-gray-900">Manage Testimonials</h1>
        <p className="text-gray-500 text-lg mt-1">
          Add and edit client reviews shown on your site.
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className={`bg-white p-6 rounded-2xl shadow-sm border mb-10 flex flex-col gap-4 transition-colors duration-200 ${
          editingId ? "border-gray-900 ring-4 ring-gray-100" : "border-gray-100"
        }`}
      >
        {editingId && (
          <div className="flex items-center justify-between bg-gray-50 -mt-1 -mx-1 px-3 py-2 rounded-lg">
            <span className="text-xs font-medium text-gray-600">Editing existing testimonial</span>
            <button
              type="button"
              onClick={resetForm}
              className="text-xs font-medium text-gray-400 hover:text-gray-700"
            >
              Cancel
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-2xl font-medium text-gray-500 mb-1.5 block">Client name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Sarah Khan"
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all duration-200"
            />
          </div>

          <div>
            <label className="text-2xl font-medium text-gray-500 mb-1.5 block">Role</label>
            <input
              name="role"
              value={form.role}
              onChange={handleChange}
              placeholder="e.g. Brand Owner"
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all duration-200"
            />
          </div>
        </div>

        <div>
          <label className="text-2xl font-medium text-gray-500 mb-1.5 block">Testimonial text</label>
          <textarea
            name="text"
            value={form.text}
            onChange={handleChange}
            placeholder="What did they say about working with you?"
            required
            rows={3}
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all duration-200 resize-none"
          />
        </div>

        <div className="flex gap-3 mt-1">
          <button
            type="submit"
            disabled={saving}
            className="bg-gray-900 text-white px-6 py-2.5 rounded-xl font-medium text-2xl flex-2 hover:bg-gray-800 active:scale-[0.98] transition-all duration-200 disabled:opacity-50"
          >
            {saving ? "Saving..." : editingId ? "Update Testimonial" : "Add Testimonial"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="px-6 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors duration-200"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* List */}
      {fetching ? (
        <p className="text-gray-400 text-sm text-center py-16">Loading...</p>
      ) : list.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 bg-white rounded-2xl border border-dashed border-gray-200">
          <FaQuoteLeft className="w-8 h-8 text-gray-300 mb-3" />
          <p className="text-gray-500 text-sm font-medium">No testimonials yet</p>
          <p className="text-gray-400 text-xs mt-1">Add your first testimonial using the form above.</p>
        </div>
      ) : (
        <>
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
            {list.length} {list.length === 1 ? "Testimonial" : "Testimonials"}
          </h3>
          <div className="grid gap-3">
            {list.map((t) => (
              <div
                key={t._id}
                className={`bg-white p-4 rounded-2xl shadow-sm border flex items-start justify-between gap-4 transition-all duration-200 ${
                  editingId === t._id ? "border-gray-900 ring-4 ring-gray-100" : "border-gray-100"
                }`}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                    <FaQuoteLeft className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-semibold text-gray-900">{t.name}</p>
                      <span className="text-gray-400 text-sm">— {t.role}</span>
                      <span className="text-[10px] font-medium text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded">
                        #{t.order}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1 leading-relaxed">{t.text}</p>
                  </div>
                </div>

                <div className="flex gap-1.5 shrink-0">
                  <button
                    onClick={() => handleEdit(t)}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors duration-200"
                    title="Edit"
                  >
                    <FaPen className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(t._id)}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors duration-200"
                    title="Delete"
                  >
                    <FaTrash className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ManageTestimonials;