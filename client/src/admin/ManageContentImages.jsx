import React, { useEffect, useState } from "react";
import { FaTrash, FaImage } from "react-icons/fa6";
import api, { uploadFile, getFileUrl } from "../api/api";

const ManageContentImages = () => {
  const [images, setImages] = useState([]);
  const [file, setFile] = useState(null);
  const [order, setOrder] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    const res = await api.get("/content-images");
    setImages(res.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select an image");
    setUploading(true);
    try {
      const url = await uploadFile(file);
      await api.post("/content-images", { imageUrl: url, order: Number(order) || 0 });
      setFile(null);
      setOrder(0);
      e.target.reset();
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this image?")) return;
    await api.delete(`/content-images/${id}`);
    fetchData();
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-3xl font-bold text-gray-900">Manage Content Images</h1>
        <p className="text-gray-500 text-lg mt-1">
          Upload and organize gallery photos shown on your site.
        </p>
      </div>

      {/* Upload form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-10 flex flex-col sm:flex-row sm:items-end gap-4"
      >
        <div className="flex-1">
          <label className="text-2xl font-medium text-gray-500 mb-1.5 block">
            Image
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files[0])}
            required
            className="w-full text-sm text-gray-600 border border-gray-200 rounded-xl px-3 py-2.5 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-gray-900 file:text-white file:text-xs file:font-medium file:cursor-pointer cursor-pointer"
          />
        </div>

        <button
          type="submit"
          disabled={uploading}
          className="bg-gray-900 text-white rounded-xl px-6 py-2.5 font-medium text-2xl hover:bg-gray-800 active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:active:scale-100 w-full sm:w-fit shrink-0"
        >
          {uploading ? "Uploading..." : "Add Image"}
        </button>
      </form>

      {/* Gallery */}
      {loading ? (
        <p className="text-gray-400 text-sm text-center py-16">Loading...</p>
      ) : images.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 bg-white rounded-2xl border border-dashed border-gray-200">
          <FaImage className="w-8 h-8 text-gray-300 mb-3" />
          <p className="text-gray-500 text-sm font-medium">No images yet</p>
          <p className="text-gray-400 text-xs mt-1">Upload your first image above to get started.</p>
        </div>
      ) : (
        <>
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
            {images.length} {images.length === 1 ? "Image" : "Images"}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
            {images.map((img) => (
              <div
                key={img._id}
                className="group relative bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <div className="relative">
                  <img
                    src={getFileUrl(img.imageUrl)}
                    alt="content"
                    className="w-full aspect-square object-cover"
                  />
                  <button
                    onClick={() => handleDelete(img._id)}
                    className="absolute top-2 right-2 w-8 h-8 rounded-lg bg-white/90 backdrop-blur text-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-red-50 transition-all duration-200"
                    title="Delete image"
                  >
                    <FaTrash className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="px-3 py-2.5 flex items-center justify-between">
                  <span className="text-xs text-gray-400 font-medium">
                    Order: {img.order}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ManageContentImages;