import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/Home.page';
import { UsuariosPage } from './pages/Usuarios.page';
import { ProyectosPage } from './pages/Proyectos.page';
import { TareasPage } from './pages/Tareas.page';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <nav className="bg-gray-800 text-white p-4">
          <div className="container mx-auto flex gap-4">
            <a href="/" className="hover:text-gray-300">Inicio</a>
            <a href="/usuarios" className="hover:text-gray-300">Usuarios</a>
            <a href="/proyectos" className="hover:text-gray-300">Proyectos</a>
            <a href="/tareas" className="hover:text-gray-300">Tareas</a>
          </div>
        </nav>
        <main className="flex-grow container mx-auto p-4">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/usuarios" element={<UsuariosPage />} />
            <Route path="/proyectos" element={<ProyectosPage />} />
            <Route path="/tareas" element={<TareasPage />} />
            <Route path="*" element={<div className="text-center py-8">Página no encontrada</div>} />
          </Routes>
        </main>
        <footer className="bg-gray-800 text-white text-center p-2">
          TaskFlow - React + Tailwind + TypeScript
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;