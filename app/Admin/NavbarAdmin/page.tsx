// app/Admin/NavbarAdmin/page.tsx
"use client"; // wajib untuk Client Component

import { useRouter } from "next/navigation"; // ✅ pakai next/navigation

interface NavbarProps {
  onToggleSidebar: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar }) => {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token"); // hapus token
    router.push("/login"); // navigasi ke login
  };

  return (
    <nav className="bg-blue-600 text-white flex items-center justify-between p-4 shadow-md">
      <button
        className="text-white focus:outline-none md:hidden"
        onClick={onToggleSidebar}
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      <h1 className="text-xl font-semibold">Admin MaBengkel</h1>

      <button
        className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-md text-sm"
        onClick={handleLogout}
      >
        Logout
      </button>
    </nav>
  );
};

export default Navbar;
