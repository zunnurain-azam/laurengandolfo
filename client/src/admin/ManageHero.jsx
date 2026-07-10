import React, { useEffect, useState } from "react";
import api, { uploadFile, getFileUrl } from "../api/api";

const ManageHero = () => {
  const [form, setForm] = useState(null);
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get("/hero").then((res) => setForm(res.data));
  }, []);

  if (!form) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-gray-400 text-sm">Loading...</p>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      let profilePhoto = form.profilePhoto;
      if (file) profilePhoto = await uploadFile(file);
      const res = await api.put("/hero", { ...form, profilePhoto });
      setForm(res.data);
      setFile(null);
      alert("Hero section updated!");
    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  const previewUrl = file ? URL.createObjectURL(file) : form.profilePhoto ? getFileUrl(form.profilePhoto) : null;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-3xl sm:text-3xl font-bold text-gray-900">Manage Hero</h1>
        <p className="text-gray-500 text-sm mt-1">
          This is the first thing visitors see on your site.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-6"
      >
        <div>
          <label className="text-3xl font-medium text-gray-500 mb-1.5 block">
            Display Name
          </label>
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Jane Doe"
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xl outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all duration-200"
          />
        </div>

        <div>
          <label className="text-3xl font-medium text-gray-500 mb-2 block">
            Profile Photo
          </label>
          <div className="flex items-center gap-4">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt="current"
                className="w-40 h-40 object-cover rounded-full border border-gray-100 shrink-0"
              />
            ) : (
              <div className="w-40 h-40 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 text-xl shrink-0">
                No photo
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files[0])}
              className="flex-1 text-sm text-gray-600 border border-gray-200 rounded-xl px-3 py-2.5 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-gray-900 file:text-white file:text-xl file:font-medium file:cursor-pointer cursor-pointer"
            />
          </div>
          {file && (
            <p className="text-xs text-amber-600 mt-2">
              New photo selected — click Save Changes to upload.
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={saving}
          className="bg-gray-900 text-white rounded-xl py-2.5 font-medium text-2xl hover:bg-gray-800 active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:active:scale-100 mt-1"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
};

export default ManageHero;