"use client";

import { useEffect, useState } from "react";
import { axiosInstance } from "@/lib/api";
import Navbar from "./NavbarUser/page";

interface Tukang {
  id: string;
  name: string;
  category: string;
  status: boolean;
  price: number;
}

export default function TukangList() {
  const [tukangs, setTukangs] = useState<Tukang[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTukangs = async () => {
    try {
      const res = await axiosInstance.get("/tukang");
      setTukangs(res.data);
    } catch (err) {
      console.error("Error fetch tukang:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleOrder = async (id: string) => {
    try {
      // contoh order sederhana
      await axiosInstance.post("/order", { tukangId: id });
      alert("Order berhasil dibuat!");
    } catch (err) {
      console.error("Error order:", err);
      alert("Gagal order");
    }
  };

  useEffect(() => {
    fetchTukangs();
  }, []);

  if (loading) return <p className="text-center p-4">Loading...</p>;

  return (
    <div>
      <Navbar />
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Daftar Tukang</h1>
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 rounded-lg shadow">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 text-left">Nama</th>
                <th className="px-4 py-2 text-left">Kategori</th>
                <th className="px-4 py-2 text-left">Status</th>
                <th className="px-4 py-2 text-left">Harga</th>
                <th className="px-4 py-2 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {tukangs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center p-4">
                    Tidak ada tukang tersedia
                  </td>
                </tr>
              ) : (
                tukangs.map((tukang) => (
                  <tr
                    key={tukang.id}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="px-4 py-2">{tukang.name}</td>
                    <td className="px-4 py-2">{tukang.category}</td>
                    <td className="px-4 py-2">
                      {tukang.status ? (
                        <span className="px-2 py-1 text-xs font-semibold bg-green-100 text-green-700 rounded">
                          Aktif
                        </span>
                      ) : (
                        <span className="px-2 py-1 text-xs font-semibold bg-red-100 text-red-700 rounded">
                          Tidak Aktif
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-2">
                      Rp {tukang.price.toLocaleString()}
                    </td>
                    <td className="px-4 py-2 text-center">
                      <button
                        onClick={() => handleOrder(tukang.id)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1 rounded-lg shadow"
                        disabled={!tukang.status}
                      >
                        Order
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
