import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { tareaService } from '../services/tarea.service';
import { proyectoService } from '../services/proyecto.service';
import { usuarioService } from '../services/usuario.service';
import { Modal } from '../components/Modal';

type Estado = 'PENDIENTE' | 'EN_PROGRESO' | 'COMPLETADA';

const estadoColors: Record<Estado, string> = {
  PENDIENTE: 'bg-amber-100 text-amber-800',
  EN_PROGRESO: 'bg-blue-100 text-blue-800',
  COMPLETADA: 'bg-green-100 text-green-800',
};

export const TareasPage = () => {
  const [tareas, setTareas] = useState<any[]>([]);
  const [proyectos, setProyectos] = useState<any[]>([]);
  const [usuarios, setUsuarios] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<any>();

  const loadData = async () => {
    try {
      setLoading(true);
      const [tareasRes, proyectosRes, usuariosRes] = await Promise.all([
        tareaService.getAll(),
        proyectoService.getAll(),
        usuarioService.getAll(),
      ]);
      setTareas(tareasRes);
      setProyectos(proyectosRes);
      setUsuarios(usuariosRes);
      setError(null);
    } catch (err) {
      console.error(err);
      setError('Error al cargar datos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const onCreateSubmit = async (data: any) => {
    try {
      const payload = {
        titulo: data.titulo,
        descripcion: data.descripcion || null,
        proyectoId: Number(data.proyectoId),
        usuarioId: data.usuarioId ? Number(data.usuarioId) : null,
        estado: data.estado || 'PENDIENTE',
      };
      await tareaService.create(payload);
      reset();
      setModalOpen(false);
      loadData();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Error al crear tarea');
    }
  };

  const handleUpdateEstado = async (id: number, nuevoEstado: Estado) => {
    try {
      await tareaService.update(id, { estado: nuevoEstado });
      loadData();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Error al actualizar estado');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('¿Eliminar esta tarea?')) return;
    try {
      await tareaService.delete(id);
      loadData();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Error al eliminar tarea');
    }
  };

  if (loading) return <div className="text-center py-8">Cargando tareas...</div>;
  if (error) return <div className="text-red-600 text-center py-8">{error}</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Tareas</h1>
        <button
          onClick={() => setModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Nueva tarea
        </button>
      </div>

      {tareas.length === 0 ? (
        <div className="text-center text-gray-500 py-8">No hay tareas</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border">
            <thead>
              <tr className="bg-gray-100">
                <th className="py-2 px-4 border">ID</th>
                <th className="py-2 px-4 border">Título</th>
                <th className="py-2 px-4 border">Descripción</th>
                <th className="py-2 px-4 border">Estado</th>
                <th className="py-2 px-4 border">Proyecto</th>
                <th className="py-2 px-4 border">Asignado a</th>
                <th className="py-2 px-4 border">Fecha</th>
                <th className="py-2 px-4 border">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {tareas.map(t => (
                <tr key={t.id} className="hover:bg-gray-50">
                  <td className="py-2 px-4 border text-center">{t.id}</td>
                  <td className="py-2 px-4 border">{t.titulo}</td>
                  <td className="py-2 px-4 border">{t.descripcion || '-'}</td>
                  <td className="py-2 px-4 border">
                    <select
                      value={t.estado}
                      onChange={(e) => handleUpdateEstado(t.id, e.target.value as Estado)}
                      className={`px-2 py-1 rounded text-sm font-semibold ${estadoColors[t.estado as Estado]}`}
                    >
                      <option value="PENDIENTE">Pendiente</option>
                      <option value="EN_PROGRESO">En progreso</option>
                      <option value="COMPLETADA">Completada</option>
                    </select>
                  </td>
                  <td className="py-2 px-4 border">{t.proyecto?.nombre || '-'}</td>
                  <td className="py-2 px-4 border">{t.usuario?.nombre || 'Sin asignar'}</td>
                  <td className="py-2 px-4 border">{new Date(t.creadoEn).toLocaleDateString()}</td>
                  <td className="py-2 px-4 border text-center">
                    <button
                      onClick={() => handleDelete(t.id)}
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

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Nueva tarea">
        <form onSubmit={handleSubmit(onCreateSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Título *</label>
            <input
              type="text"
              {...register('titulo', { required: 'Requerido', minLength: { value: 3, message: 'Mínimo 3 caracteres' } })}
              className="w-full border rounded px-3 py-2"
            />
            {errors.titulo && <p className="text-red-600 text-sm">{errors.titulo.message as string}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium">Descripción</label>
            <textarea {...register('descripcion')} className="w-full border rounded px-3 py-2" rows={2} />
          </div>
          <div>
            <label className="block text-sm font-medium">Proyecto *</label>
            <select
              {...register('proyectoId', { required: 'Seleccione un proyecto' })}
              className="w-full border rounded px-3 py-2"
            >
              <option value="">Seleccione</option>
              {proyectos.map(p => (
                <option key={p.id} value={p.id}>{p.nombre}</option>
              ))}
            </select>
            {errors.proyectoId && <p className="text-red-600 text-sm">{errors.proyectoId.message as string}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium">Asignar a (opcional)</label>
            <select {...register('usuarioId')} className="w-full border rounded px-3 py-2">
              <option value="">Sin asignar</option>
              {usuarios.map(u => (
                <option key={u.id} value={u.id}>{u.nombre} ({u.email})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium">Estado inicial</label>
            <select {...register('estado')} className="w-full border rounded px-3 py-2">
              <option value="PENDIENTE">Pendiente</option>
              <option value="EN_PROGRESO">En progreso</option>
              <option value="COMPLETADA">Completada</option>
            </select>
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