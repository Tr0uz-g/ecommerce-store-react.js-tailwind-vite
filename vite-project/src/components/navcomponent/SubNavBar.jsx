import { Link } from "react-router-dom";

const categories = [
  { name: "Ropa Callejera", path: "callejera" },
  { name: "Ropa Deportiva", path: "deportiva" },
  { name: "Ropa Casual", path: "casual" },
  { name: "Accesorios", path: "accesorios" },
];

export default function SubNavBar() {
  return (
    <div className="hidden md:block bg-gray-100 shadow-sm sticky top-16 z-40">
      <div className="max-w-7xl mx-auto px-6 py-3 flex gap-6 overflow-x-auto">
        {categories.map((cat, idx) => (
          <Link
            key={idx}
            to={`/coleccion/${cat.path}`}
            className="text-gray-700 font-medium hover:text-blue-600"
          >
            {cat.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

