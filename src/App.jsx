import React, { useState, useEffect } from "react";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

function App() {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [query, setQuery] = useState("");
  const [list, setList] = useState([]);

  const addProduct = async (e) => {
    e.preventDefault();
    if (!name) return alert("Vui lòng nhập tên sản phẩm!");
    const res = await fetch(`${API_BASE}/api/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, description: desc, price: Number(price) }),
    });
    if (res.ok) {
      setName("");
      setDesc("");
      setPrice("");
      fetchList();
    } else {
      alert("Lỗi khi thêm sản phẩm!");
    }
  };

  const fetchList = async () => {
    const res = await fetch(
      `${API_BASE}/api/products?query=${encodeURIComponent(query)}`
    );
    const data = await res.json();
    setList(data);
  };

  useEffect(() => {
    fetchList();
  }, [query]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100 p-6">
      <div className="bg-white shadow-xl rounded-3xl p-10 w-full max-w-4xl">
        <h1 className="text-4xl font-extrabold text-center text-blue-700 mb-10">
          🛍️ Quản Lý Sản Phẩm
        </h1>

        {/* Khu vực form và tìm kiếm */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Form thêm sản phẩm */}
          <div className="flex flex-col">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center md:text-left">
              ➕ Thêm Sản Phẩm Mới
            </h2>

            <form onSubmit={addProduct} className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <input
                  className="border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none transition"
                  placeholder="Nhập tên sản phẩm..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <label className="text-gray-600 font-medium">Tên sản phẩm</label>
              </div>

              <div className="flex flex-col gap-2">
                <input
                  className="border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none transition"
                  placeholder="Mô tả sản phẩm..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <label className="text-gray-600 font-medium">Mô tả</label>
              </div>

              <div className="flex flex-col gap-2">
                <input
                  type="number"
                  className="border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none transition"
                  placeholder="Nhập giá sản phẩm..."
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
                <label className="text-gray-600 font-medium">Giá (VND)</label>
              </div>

              <button
                type="submit"
                className="bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 shadow-md hover:shadow-lg transition-all"
              >
                ➕ Thêm Sản Phẩm
              </button>
            </form>
          </div>

          {/* Form tìm kiếm và danh sách sản phẩm */}
          <div className="flex flex-col">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center md:text-left">
              🔍 Tìm & Xem Sản Phẩm
            </h2>

            <div className="flex flex-col gap-5">
              <div className="flex gap-3">
                <input
                  className="flex-1 border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none transition"
                  placeholder="Nhập từ khóa tìm kiếm..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <button
                  onClick={fetchList}
                  className="bg-gray-700 text-white px-5 rounded-xl hover:bg-gray-800 shadow-sm hover:shadow-md transition"
                >
                  Tìm
                </button>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-4">
                  Danh sách sản phẩm ({list.length})
                </h3>

                {list.length === 0 ? (
                  <p className="text-gray-500 italic">
                    Không có sản phẩm nào phù hợp.
                  </p>
                ) : (
                  <div className="flex flex-col gap-3 max-h-72 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-blue-300 scrollbar-track-blue-50">
                    {list.map((p) => (
                      <div
                        key={p._id}
                        className="border rounded-xl p-4 bg-blue-50 hover:bg-blue-100 transition shadow-sm hover:shadow-md"
                      >
                        <h4 className="text-lg font-bold text-gray-800">
                          {p.name}
                        </h4>
                        <p className="text-gray-600 text-sm mt-1">
                          {p.description}
                        </p>
                        <p className="text-blue-700 font-semibold mt-2">
                          💰 {p.price?.toLocaleString() || 0} VND
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
