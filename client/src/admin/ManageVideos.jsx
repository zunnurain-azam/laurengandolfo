import React, { useEffect, useState } from "react";
import { FaTrash, FaVideo as FaVideoIcon } from "react-icons/fa6";
import api, { uploadFile, getFileUrl } from "../api/api";

const emptyForm = { title: "", category: "beauty", type: "video", order: 0 };

const ManageVideos = () => {
  const [videos, setVideos] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState(null);
  const [posterFile, setPosterFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [filter, setFilter] = useState("all");

  const fetchData = async () => {
    const res = await api.get("/videos");
    setVideos(res.data);
    setFetching(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a video or image file");
    setUploading(true);
    try {
      const src = await uploadFile(file);
      let poster = "";
      if (posterFile) poster = await uploadFile(posterFile);

      await api.post("/videos", {
        ...form,
        order: Number(form.order) || 0,
        src,
        poster,
      });

      setForm(emptyForm);
      setFile(null);
      setPosterFile(null);
      e.target.reset();
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this video?")) return;
    await api.delete(`/videos/${id}`);
    fetchData();
  };

  const filteredVideos = filter === "all" ? videos : videos.filter((v) => v.category === filter);

  const categoryStyles = {
    beauty: "bg-rose-50 text-rose-600",
    travel: "bg-sky-50 text-sky-600",
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-3xl font-bold text-gray-900">Manage Videos</h1>
        <p className="text-gray-500 text-lg mt-1">
          Upload Beauty & Travel content shown in your reels gallery.
        </p>
      </div>

      {/* Upload form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-10 flex flex-col gap-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-2xl font-medium text-gray-500 mb-1.5 block">Title</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Skincare Routine"
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all duration-200"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-2xl font-medium text-gray-500 mb-1.5 block">Category</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all duration-200 bg-white"
              >
                <option value="beauty">Beauty / Wellness</option>
                <option value="travel">Travel</option>
              </select>
            </div>

            <div>
              <label className="text-2xl font-medium text-gray-500 mb-1.5 block">Type</label>
              <select
                name="type"
                value={form.type}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-4 focus:ring-gray-100 transition-all duration-200 bg-white"
              >
                <option value="video">Video</option>
                <option value="image">Image</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-2xl font-medium text-gray-500 mb-1.5 block">
              Video / Image file
            </label>
            <input
              type="file"
              accept="video/*,image/*"
              onChange={(e) => setFile(e.target.files[0])}
              required
              className="w-full text-sm text-gray-600 border border-gray-200 rounded-xl px-3 py-2.5 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-gray-900 file:text-white file:text-xs file:font-medium file:cursor-pointer cursor-pointer"
            />
          </div>

          <div>
            <label className="text-2xl font-medium text-gray-500 mb-1.5 block">
              Poster / thumbnail <span className="text-gray-300 text-lg normal-case">(optional, for videos)</span>
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setPosterFile(e.target.files[0])}
              className="w-full text-sm text-gray-600 border border-gray-200 rounded-xl px-3 py-2.5 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-gray-100 file:text-gray-700 file:text-xs file:font-medium file:cursor-pointer cursor-pointer"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={uploading}
          className="bg-gray-900 text-white rounded-xl py-2.5 font-medium text-2xl hover:bg-gray-800 active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:active:scale-100 mt-1"
        >
          {uploading ? "Uploading..." : "Add Video"}
        </button>
      </form>

      {/* Filter tabs */}
      {!fetching && videos.length > 0 && (
        <div className="flex items-center gap-2 mb-5">
          {[
            { key: "all", label: "All" },
            { key: "beauty", label: "Beauty / Wellness" },
            { key: "travel", label: "Travel" },
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`text-xs font-medium px-3.5 py-2 rounded-full transition-colors duration-200 ${
                filter === f.key
                  ? "bg-gray-900 text-white"
                  : "bg-white border border-gray-200 text-gray-500 hover:bg-gray-50"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      {/* Gallery */}
      {fetching ? (
        <p className="text-gray-400 text-sm text-center py-16">Loading...</p>
      ) : videos.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 bg-white rounded-2xl border border-dashed border-gray-200">
          <FaVideoIcon className="w-8 h-8 text-gray-300 mb-3" />
          <p className="text-gray-500 text-sm font-medium">No videos yet</p>
          <p className="text-gray-400 text-xs mt-1">Upload your first video using the form above.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
          {filteredVideos.map((v) => (
            <div
              key={v._id}
              className="group relative bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <div className="relative">
                {v.type === "image" ? (
                  <img
                    src={getFileUrl(v.src)}
                    alt={v.title}
                    className="w-full aspect-[9/16] object-cover"
                  />
                ) : (
                  <video
                    src={getFileUrl(v.src)}
                    poster={v.poster ? getFileUrl(v.poster) : undefined}
                    className="w-full aspect-[9/16] object-cover"
                    muted
                  />
                )}
                <span
                  className={`absolute top-2 left-2 text-[10px] font-semibold uppercase px-2 py-1 rounded-lg ${categoryStyles[v.category]}`}
                >
                  {v.category}
                </span>
                <button
                  onClick={() => handleDelete(v._id)}
                  className="absolute top-2 right-2 w-8 h-8 rounded-lg bg-white/90 backdrop-blur text-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-red-50 transition-all duration-200"
                  title="Delete video"
                >
                  <FaTrash className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="p-3">
                <p className="text-xs font-medium text-gray-900 truncate">{v.title}</p>
                <p className="text-[10px] text-gray-400 mt-0.5">Order: {v.order}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageVideos;