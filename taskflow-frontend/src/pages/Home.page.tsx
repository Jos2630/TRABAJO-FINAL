import { Link } from 'react-router-dom';

export const HomePage = () => {
  return (
    <div className="space-y-12">
      {/* Hero section */}
      <div className="relative bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl shadow-xl overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative px-6 py-16 md:py-24 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            TaskFlow
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 opacity-90">
            Organiza proyectos, asigna tareas y haz seguimiento del progreso de tu equipo.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/usuarios"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition shadow-md"
            >
              Comenzar ahora
            </Link>
            <Link
              to="/proyectos"
              className="border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition"
            >
              Ver proyectos
            </Link>
          </div>
        </div>
      </div>

      {/* Features grid */}
      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition">
          <div className="text-5xl mb-4">👥</div>
          <h3 className="text-xl font-semibold mb-2">Usuarios</h3>
          <p className="text-gray-600 mb-4">Gestiona los miembros de tu equipo con roles y perfiles.</p>
          <Link to="/usuarios" className="text-blue-600 hover:underline">Administrar →</Link>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition">
          <div className="text-5xl mb-4">📁</div>
          <h3 className="text-xl font-semibold mb-2">Proyectos</h3>
          <p className="text-gray-600 mb-4">Crea y organiza proyectos, asigna responsables y haz seguimiento.</p>
          <Link to="/proyectos" className="text-blue-600 hover:underline">Ver proyectos →</Link>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition">
          <div className="text-5xl mb-4">✅</div>
          <h3 className="text-xl font-semibold mb-2">Tareas</h3>
          <p className="text-gray-600 mb-4">Divide el trabajo en tareas, asigna prioridades y cambia estados.</p>
          <Link to="/tareas" className="text-blue-600 hover:underline">Gestionar tareas →</Link>
        </div>
      </div>

      {/* Stats o extra (opcional) */}
      <div className="bg-gray-50 rounded-xl p-6 text-center">
        <p className="text-gray-500 text-sm">
          TaskFlow - Gestión de proyectos moderna. Desarrollado con React, TypeScript y TailwindCSS.
        </p>
      </div>
    </div>
  );
};