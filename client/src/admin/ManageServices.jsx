import React, { useEffect, useState } from "react";
import { FaPen, FaTrash } from "react-icons/fa6";
import api from "../api/api";

const emptyForm = { title: "", subtitle: "", icon: "✨", items: "", order: 0 };

const ManageServices = () => {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  const fetchServices = async () => {
    const res = await api.get("/services");
    setServices(res.data);
    setFetching(false);
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const payload = {
      ...form,
      items: form.items.split(",").map((i) => i.trim()).filter(Boolean),
      order: Number(form.order) || 0,
    };
    try {
      if (editingId) {
        await api.put(`/services/${editingId}`, payload);
      } else {
        await api.post("/services", payload);
      }
      resetForm();
      fetchServices();
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (service) => {
    setForm({
      title: service.title,
      subtitle: service.subtitle,
      icon: service.icon,
      items: service.items.join(", "),
      order: service.order,
    });
    setEditingId(service._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this service?")) return;
    await api.delete(`/services/${id}`);
    fetchServices();
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Manage Services</h1>
        <p className="text-gray-500 text-sm mt-1">
          Add and edit the service cards shown on your site.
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
            <span className="text-xs font-medium text-gray-600">Editing existing service</span>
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
            <label className="text-2xl font-medium text-gray-500 mb-1.5 block">Title</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. UGC Videos"
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all duration-200"
            />
          </div>

          <div>
            <label className="text-2xl font-medium text-gray-500 mb-1.5 block">Subtitle</label>
            <input
              name="subtitle"
              value={form.subtitle}
              onChange={handleChange}
              placeholder="Short tagline"
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all duration-200"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_140px] gap-4">
          <div>
            <label className="text-2xl font-medium text-gray-500 mb-1.5 block">Icon</label>
            <input
              name="icon"
              value={form.icon}
              onChange={handleChange}
              placeholder="🎬"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all duration-200"
            />
          </div>

          <div>
            <label className="text-2xl font-medium text-gray-500 mb-1.5 block">
              Bullet items <span className="text-gray-300 text-sm normal-case">(comma separated)</span>
            </label>
            <input
              name="items"
              value={form.items}
              onChange={handleChange}
              placeholder="Editing, Filming, Strategy"
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all duration-200"
            />
          </div>
        </div>

        <div className="flex gap-3 mt-1">
          <button
            type="submit"
            disabled={loading}
            className="bg-gray-900 text-white px-6 py-2.5 flex-2 rounded-xl font-medium text-3xl hover:bg-gray-800 active:scale-[0.98] transition-all duration-200 disabled:opacity-50"
          >
            {loading ? "Saving..." : editingId ? "Update Service" : "Add Service"}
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
        <p className="text-gray-400 text-sm text-center py-16 ">Loading...</p>
      ) : services.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 bg-white rounded-2xl border border-dashed border-gray-200">
          <p className="text-gray-500 text-sm font-medium">No services yet</p>
          <p className="text-gray-400 text-xs mt-1">Add your first service using the form above.</p>
        </div>
      ) : (
        <>
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
            {services.length} {services.length === 1 ? "Service" : "Services"}
          </h3>
          <div className="grid gap-3">
            {services.map((s) => (
              <div
                key={s._id}
                className={`bg-white p-4 rounded-2xl shadow-sm border flex items-center justify-between gap-4 transition-all duration-200 ${
                  editingId === s._id ? "border-gray-900 ring-4 ring-gray-100" : "border-gray-100"
                }`}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-lg shrink-0">
                    {s.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-gray-900 truncate">{s.title}</p>
                    </div>
                    <p className="text-sm text-gray-500 truncate">{s.subtitle}</p>
                    {s.items?.length > 0 && (
                      <p className="text-xs text-gray-400 mt-1 truncate">{s.items.join(" • ")}</p>
                    )}
                  </div>
                </div>

                <div className="flex gap-1.5 shrink-0">
                  <button
                    onClick={() => handleEdit(s)}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors duration-200"
                    title="Edit"
                  >
                    <FaPen className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(s._id)}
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

export default ManageServices;