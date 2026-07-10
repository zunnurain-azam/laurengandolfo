import React, { useEffect, useState } from "react";
import api from "../api/api";

const ManageMessages = () => {
  const [messages, setMessages] = useState([]);

  const fetchData = async () => {
    const res = await api.get("/contact");
    setMessages(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm("Delete this message?")) return;
    await api.delete(`/contact/${id}`);
    fetchData();
  };

  const handleMarkRead = async (id) => {
    await api.put(`/contact/${id}/read`);
    fetchData();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Contact Messages</h1>
      <div className="grid gap-3">
        {messages.length === 0 && <p className="text-gray-500">No messages yet.</p>}
        {messages.map((m) => (
          <div key={m._id} className={`bg-white p-4 rounded-xl shadow-sm ${!m.read ? "border-l-4 border-black" : ""}`}>
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold">{m.name} <span className="text-gray-400 font-normal text-sm">({m.email})</span></p>
                <p className="text-sm text-gray-600 mt-1">{m.message}</p>
                <p className="text-xs text-gray-400 mt-2">{new Date(m.createdAt).toLocaleString()}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                {!m.read && (
                  <button onClick={() => handleMarkRead(m._id)} className="text-blue-600 text-sm font-medium">Mark read</button>
                )}
                <button onClick={() => handleDelete(m._id)} className="text-red-600 text-sm font-medium">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageMessages;
