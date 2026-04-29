import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { proyectoService } from '../services/proyecto.service';
import { usuarioService } from '../services/usuario.service';
import { Modal } from '../components/Modal';

export const ProyectosPage = () => {
  const [proyectos, setProyectos] = useState<any[]>([]);
  const [usuarios, setUsuarios] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<any>();

  const loadProyectos = async () => {
    try {
      setLoading(true);
      const data = await proyectoService.getAll();
      setProyectos(data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError('Error al cargar proyectos');
    } finally {
      setLoading(false);
    }
  };

  const loadUsuarios = async () => {
    try {
      const data = await usuarioService.getAll();
      setUsuarios(data);
    } catch (err) {
      console.error('No se pudieron cargar los usuarios para el selector');
    }
  };

  useEffect(() => {
    loadProyectos();
    loadUsuarios();
  }, []);

const onSubmit = async (data: any) => {
  try {
    const payload = {
      nombre: data.nombre.trim(),
      descripcion: data.descripcion ? data.descripcion.trim() : null,
      usuarioId: Number(data.usuarioId),
    };
    console.log('Payload a enviar:', payload);
    await proyectoService.create(payload);
    reset();
    setModalOpen(false);
    loadProyectos();
  } catch (err: any) {
    console.error('Error completo:', err);
    if (err.response) {
      console.error('Datos del error:', err.response.data);
      alert(`Error ${err.response.status}: ${err.response.data.error || err.response.data.message}`);
    } else {
      alert('Error de red o servidor');
    }
  }
};

  const handleDelete = async (id: number, nombre: string) => {
    if (!confirm(`¿Eliminar el proyecto "${nombre}"? Se eliminarán también todas sus tareas en cascada.`)) return;
    try {
      await proyectoService.delete(id);
      loadProyectos();
    } catch (err) {
      alert('Error al eliminar proyecto');
    }
  };

  if (loading) return <div className="text-center py-8">Cargando proyectos...</div>;
  if (error) return <div className="text-red-600 text-center py-8">{error}</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Proyectos</h1>
        <button
          onClick={() => setModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Nuevo proyecto
        </button>
      </div>

      {proyectos.length === 0 ? (
        <div className="text-center text-gray-500 py-8">No hay proyectos registrados</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border">
            <thead>
              <tr className="bg-gray-100">
                <th className="py-2 px-4 border">ID</th>
                <th className="py-2 px-4 border">Nombre</th>
                <th className="py-2 px-4 border">Descripción</th>
                <th className="py-2 px-4 border">Responsable</th>
                <th className="py-2 px-4 border">Fecha</th>
                <th className="py-2 px-4 border">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {proyectos.map((proyecto: any) => (
                <tr key={proyecto.id} className="hover:bg-gray-50">
                  <td className="py-2 px-4 border text-center">{proyecto.id}</td>
                  <td className="py-2 px-4 border">{proyecto.nombre}</td>
                  <td className="py-2 px-4 border">{proyecto.descripcion || '-'}</td>
                  <td className="py-2 px-4 border">{proyecto.usuario?.nombre || proyecto.usuarioId}</td>
                  <td className="py-2 px-4 border">{new Date(proyecto.creadoEn).toLocaleDateString()}</td>
                  <td className="py-2 px-4 border text-center">
                    <button
                      onClick={() => handleDelete(proyecto.id, proyecto.nombre)}
                      className="text-red-600 hover:text-red-800"
                    >
                      🗑️ Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Nuevo proyecto">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Nombre *</label>
            <input
              type="text"
              {...register('nombre', { required: 'Requerido', minLength: { value: 3, message: 'Mínimo 3 caracteres' } })}
              className="w-full border rounded px-3 py-2"
            />
            {errors.nombre && <p className="text-red-600 text-sm">{errors.nombre.message as string}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Descripción</label>
            <textarea
              {...register('descripcion')}
              className="w-full border rounded px-3 py-2"
              rows={3}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Responsable *</label>
            <select
              {...register('usuarioId', { required: 'Debe seleccionar un usuario' })}
              className="w-full border rounded px-3 py-2"
            >
              <option value="">Seleccione un usuario</option>
              {usuarios.map((user: any) => (
                <option key={user.id} value={user.id}>{user.nombre} ({user.email})</option>
              ))}
            </select>
            {errors.usuarioId && <p className="text-red-600 text-sm">{errors.usuarioId.message as string}</p>}
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 border rounded">Cancelar</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Crear</button>
          </div>
        </form>
      </Modal>
    </div>
  );
};