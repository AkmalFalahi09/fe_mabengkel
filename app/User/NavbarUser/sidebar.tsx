import Link from "next/link";
import TukangPage from "../tukang/page";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  return (
    <div
      className={`fixed top-0 left-0 h-full w-64 bg-gray-800 text-white transform transition-transform z-50 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      } md:translate-x-0`}
    >
      <div className="p-4 flex justify-between items-center border-b border-gray-700">
        <span className="font-bold text-lg">Menu Admin</span>
        <button className="md:hidden" onClick={onClose}>
          ✕
        </button>
      </div>

      <ul className="mt-4">
        <li>
          <Link href="/Admin/tukang">
            <span className="block px-4 py-2 hover:bg-gray-700 rounded">History</span>
          </Link>
        </li>
        {/* <li>
          <Link href="/Admin/order">
            <a className="block px-4 py-2 hover:bg-gray-700 rounded">Order</a>
          </Link>
        </li> */}
      </ul>
    </div>
  );
};

export default Sidebar;
