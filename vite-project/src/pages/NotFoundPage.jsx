
import { Home } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-6">
      <h1 className="text-9xl font-extrabold text-blue-600">404</h1>
      <p className="mt-4 text-2xl font-semibold text-gray-800">
        ¡Ups! Página no encontrada
      </p>
      <p className="mt-2 text-gray-500 text-center max-w-md">
        Lo sentimos, pero la página que buscas no existe o fue movida.
      </p>
      <button
        onClick={() => navigate("/")}
        className="mt-6 flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-xl shadow-md hover:bg-blue-700 transition"
      >
        <Home size={20} />
        Volver al inicio
      </button>
    </div>
  );
}
