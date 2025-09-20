"use client";

import { useEffect, useState } from "react";
import { axiosInstance } from "@/lib/api";

interface Tukang {
  id: string;
  name: string;
  category: string;
  status: boolean;
  price: number;
}

export default function TukangPage() {
  const [tukangs, setTukangs] = useState<Tukang[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [newTukang, setNewTukang] = useState({
    name: "",
    category: "",
    status: false,
    price: 0,
  });

  const fetchTukangs = async () => {
    try {
      const res = await axiosInstance.get("/tukang");
      setTukangs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchCategories = async () => {
    try {
      // Kalau backend udah ada endpoint categories
      const res = await axiosInstance.get("/tukang/categories");
      setCategories(res.data);
    } catch (err) {
      console.error(err);

      // fallback kalau backend belum ada endpoint
      setCategories(["MATIC", "MANUAL", "KOPLING"]);
    }
  };
  // Ambil daftar tukang
  useEffect(() => {
    fetchTukangs();
    fetchCategories();
  }, []);

  const handleAddTukang = async () => {
    try {
      await axiosInstance.post("/tukang/create", newTukang);
      setNewTukang({ name: "", category: "", status: false, price: 0 });
      setShowForm(false);
      fetchTukangs();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Manajemen Tukang</h1>

      <button
        onClick={() => setShowForm(!showForm)}
        className="mb-4 px-4 py-2 bg-blue-600 text-white rounded"
      >
        {showForm ? "Tutup Form" : "Tambah Tukang"}
      </button>

      {showForm && (
        <div className="mb-6 border p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-3">Form Tambah Tukang</h2>
          <div className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="Nama Tukang"
              value={newTukang.name}
              onChange={(e) =>
                setNewTukang({ ...newTukang, name: e.target.value })
              }
              className="border rounded px-2 py-1"
            />

            <select
              value={newTukang.category}
              onChange={(e) =>
                setNewTukang({ ...newTukang, category: e.target.value })
              }
              className="border rounded px-2 py-1"
            >
              <option value="">-- Pilih Kategori --</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <input
              type="number"
              placeholder="Harga"
              value={newTukang.price}
              onChange={(e) =>
                setNewTukang({ ...newTukang, price: Number(e.target.value) })
              }
              className="border rounded px-2 py-1"
            />

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={newTukang.status}
                onChange={(e) =>
                  setNewTukang({
                    ...newTukang,
                    status: e.target.checked,
                  })
                }
              />
              Aktif
            </label>

            <button
              onClick={handleAddTukang}
              className="px-4 py-2 bg-green-600 text-white rounded"
            >
              Simpan
            </button>
          </div>
        </div>
      )}

      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-2 py-1">Nama</th>
            <th className="border px-2 py-1">Kategori</th>
            <th className="border px-2 py-1">Harga</th>
            <th className="border px-2 py-1">Status</th>
          </tr>
        </thead>
        <tbody>
          {tukangs.map((tukang) => (
            <tr key={tukang.id}>
              <td className="border px-2 py-1">{tukang.name}</td>
              <td className="border px-2 py-1">{tukang.category}</td>
              <td className="border px-2 py-1">Rp {tukang.price}</td>
              <td className="border px-2 py-1">
                {tukang.status ? "Aktif" : "Nonaktif"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
