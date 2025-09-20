// pages/admin/index.tsx
import MainLayout from "./MainLayout";

export default function AdminDashboard() {
  return (
    <MainLayout>
      <h2 className="text-2xl font-bold">Selamat datang, Admin!</h2>
      <p>Pilih menu Tukang atau Order di sidebar.</p>
    </MainLayout>
  );
}
