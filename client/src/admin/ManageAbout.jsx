import React, { useEffect, useState } from "react";
import api, { uploadFile, getFileUrl } from "../api/api";

const ManageAbout = () => {
  const [form, setForm] = useState(null);
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get("/about").then((res) => setForm(res.data));
  }, []);

  if (!form) {
    return (
      <div className="flex items-center justify-center py-20">
        <p className="text-gray-400 text-sm">Loading...</p>
      </div>
    );
  }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSocialChange = (e) =>
    setForm({ ...form, socials: { ...form.socials, [e.target.name]: e.target.value } });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      let photo = form.photo;
      if (file) photo = await uploadFile(file);
      const res = await api.put("/about", { ...form, photo });
      setForm(res.data);
      setFile(null);
      alert("About section updated!");
    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-3xl sm:text-3xl font-bold text-gray-900">Manage About</h1>
        <p className="text-gray-500 text-sm mt-1">
          Update your bio, location, and social links.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-6"
      >
        {/* Profile photo */}
        <div>
          <label className="text-3xl   font-medium text-gray-500 mb-2 block">
            Profile Photo
          </label>
          <div className="flex items-center gap-4">
            {form.photo ? (
              <img
                src={getFileUrl(form.photo)}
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
              className="flex-1 text-xl text-gray-600 border border-gray-200 rounded-xl px-3 py-2.5 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-gray-900 file:text-white file:text-xl file:font-medium file:cursor-pointer cursor-pointer"
            />
          </div>
        </div>

        <div>
          <label className="text-2xl font-medium text-gray-500 mb-1.5 block">
            Location
          </label>
          <input
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="e.g. Lahore, Pakistan"
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xl outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all duration-200"
          />
        </div>

        {/* Bio content */}
        <div className="flex flex-col gap-4 pt-2 border-t border-gray-100">
          <h3 className="text-3xl font-semibold text-gray-400 uppercase tracking-wider -mb-1">
            Bio Content
          </h3>

          <div>
            <label className="text-2xl font-medium text-gray-500 mb-1.5 block">
              Paragraph 1
            </label>
            <textarea
              name="paragraph1"
              value={form.paragraph1}
              onChange={handleChange}
              rows={3}
              placeholder="Introduce yourself..."
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all duration-200 resize-none"
            />
          </div>

          <div>
            <label className="text-2xl font-medium text-gray-500 mb-1.5 block">
              Paragraph 2
            </label>
            <textarea
              name="paragraph2"
              value={form.paragraph2}
              onChange={handleChange}
              rows={4}
              placeholder="Tell your story..."
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all duration-200 resize-none"
            />
          </div>

          <div>
            <label className="text-2xl font-medium text-gray-500 mb-1.5 block">
              Closing Line
            </label>
            <textarea
              name="closingLine"
              value={form.closingLine}
              onChange={handleChange}
              rows={2}
              placeholder="A closing thought..."
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all duration-200 resize-none"
            />
          </div>
        </div>

        {/* Social links */}
        <div className="flex flex-col gap-4 pt-2 border-t border-gray-100">
          <h3 className="text-3xl font-semibold text-gray-400 uppercase tracking-wider -mb-1">
            Social Links
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-2xl font-medium text-gray-500 mb-1.5 block">
                Email
              </label>
              <input
                name="email"
                value={form.socials?.email || ""}
                onChange={handleSocialChange}
                placeholder="you@example.com"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all duration-200"
              />
            </div>

            <div>
              <label className="text-2xl font-medium text-gray-500 mb-1.5 block">
                Instagram
              </label>
              <input
                name="instagram"
                value={form.socials?.instagram || ""}
                onChange={handleSocialChange}
                placeholder="Instagram URL"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all duration-200"
              />
            </div>

            <div>
              <label className="text-2xl font-medium text-gray-500 mb-1.5 block">
                TikTok
              </label>
              <input
                name="tiktok"
                value={form.socials?.tiktok || ""}
                onChange={handleSocialChange}
                placeholder="TikTok URL"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all duration-200"
              />
            </div>

            <div>
              <label className="text-2xl font-medium text-gray-500 mb-1.5 block">
                Threads
              </label>
              <input
                name="threads"
                value={form.socials?.threads || ""}
                onChange={handleSocialChange}
                placeholder="Threads URL"
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all duration-200"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="bg-gray-900 text-white rounded-2xl py-2.5 font-medium text-3xl hover:bg-gray-800 active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:active:scale-100 mt-2"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </div>
  );
};

export default ManageAbout;