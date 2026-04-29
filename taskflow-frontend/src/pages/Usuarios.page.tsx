import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { usuarioService } from '../services/usuario.service';
import { Modal } from '../components/Modal';

export const UsuariosPage = () => {
  const [usuarios, setUsuarios] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<any>();

  const loadUsuarios = async () => {
    try {
      setLoading(true);
      const data = await usuarioService.getAll();
      setUsuarios(data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError('Error al cargar usuarios');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsuarios();
  }, []);

  const onSubmit = async (data: any) => {
    try {
      await usuarioService.create(data);
      reset();
      setModalOpen(false);
      loadUsuarios();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Error al crear usuario');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('¿Eliminar este usuario? Se eliminarán sus proyectos y tareas.')) return;
    try {
      await usuarioService.delete(id);
      loadUsuarios();
    } catch (err) {
      alert('Error al eliminar usuario');
    }
  };

  if (loading) return <div className="text-center py-8">Cargando usuarios...</div>;
  if (error) return <div className="text-red-600 text-center py-8">{error}</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Usuarios</h1>
        <button
          onClick={() => setModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          + Nuevo usuario
        </button>
      </div>

      {usuarios.length === 0 ? (
        <div className="text-center text-gray-500 py-8">No hay usuarios registrados</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border">
            <thead>
              <tr className="bg-gray-100">
                <th className="py-2 px-4 border">ID</th>
                <th className="py-2 px-4 border">Nombre</th>
                <th className="py-2 px-4 border">Email</th>
                <th className="py-2 px-4 border">Fecha registro</th>
                <th className="py-2 px-4 border">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((usuario: any) => (
                <tr key={usuario.id} className="hover:bg-gray-50">
                  <td className="py-2 px-4 border text-center">{usuario.id}</td>
                  <td className="py-2 px-4 border">{usuario.nombre}</td>
                  <td className="py-2 px-4 border">{usuario.email}</td>
                  <td className="py-2 px-4 border">{new Date(usuario.creadoEn).toLocaleDateString()}</td>
                  <td className="py-2 px-4 border text-center">
                    <button
                      onClick={() => handleDelete(usuario.id)}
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

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Nuevo usuario">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Nombre *</label>
            <input
              type="text"
              {...register('nombre', { required: 'Requerido', minLength: { value: 2, message: 'Mínimo 2 caracteres' } })}
              className="w-full border rounded px-3 py-2"
            />
            {errors.nombre && <p className="text-red-600 text-sm">{errors.nombre.message as string}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email *</label>
            <input
              type="email"
              {...register('email', { required: 'Requerido', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Email inválido' } })}
              className="w-full border rounded px-3 py-2"
            />
            {errors.email && <p className="text-red-600 text-sm">{errors.email.message as string}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Contraseña *</label>
            <input
              type="password"
              {...register('password', { required: 'Requerido', minLength: { value: 6, message: 'Mínimo 6 caracteres' } })}
              className="w-full border rounded px-3 py-2"
            />
            {errors.password && <p className="text-red-600 text-sm">{errors.password.message as string}</p>}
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