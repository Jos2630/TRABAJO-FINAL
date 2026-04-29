import { Router } from 'express';
import prisma from '../config/prisma';

const router = Router();

console.log('✅ Cargando rutas de proyectos (GET, POST, PUT, DELETE)');

// GET /api/proyectos - Listar proyectos con responsable
router.get('/', async (req, res) => {
  try {
    const proyectos = await prisma.proyecto.findMany({
      include: {
        usuario: { select: { id: true, nombre: true } }
      }
    });
    res.json(proyectos);
  } catch (error) {
    console.error('Error en GET /api/proyectos:', error);
    res.status(500).json({ error: 'Error al obtener proyectos' });
  }
});

// GET /api/proyectos/:id - Obtener un proyecto por ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const proyecto = await prisma.proyecto.findUnique({
      where: { id: Number(id) },
      include: { usuario: { select: { id: true, nombre: true } } }
    });
    if (!proyecto) {
      return res.status(404).json({ error: 'Proyecto no encontrado' });
    }
    res.json(proyecto);
  } catch (error) {
    console.error('Error en GET /api/proyectos/:id:', error);
    res.status(500).json({ error: 'Error al obtener proyecto' });
  }
});

// POST /api/proyectos - Crear proyecto
router.post('/', async (req, res) => {
  try {
    const { nombre, descripcion, usuarioId } = req.body;

    if (!nombre || nombre.length < 3) {
      return res.status(400).json({ error: 'El nombre debe tener al menos 3 caracteres' });
    }
    if (!usuarioId) {
      return res.status(400).json({ error: 'Debe seleccionar un usuario responsable' });
    }

    const nuevoProyecto = await prisma.proyecto.create({
      data: {
        nombre,
        descripcion: descripcion || null,
        usuarioId: Number(usuarioId)
      },
      include: { usuario: { select: { id: true, nombre: true } } }
    });

    res.status(201).json(nuevoProyecto);
  } catch (error: any) {
    if (error.code === 'P2003') {
      return res.status(400).json({ error: 'El usuario responsable no existe' });
    }
    console.error('Error en POST /api/proyectos:', error);
    res.status(500).json({ error: 'Error al crear proyecto' });
  }
});

// PUT /api/proyectos/:id - Actualizar proyecto
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion, usuarioId } = req.body;

    if (nombre && nombre.length < 3) {
      return res.status(400).json({ error: 'El nombre debe tener al menos 3 caracteres' });
    }

    const proyectoActualizado = await prisma.proyecto.update({
      where: { id: Number(id) },
      data: {
        nombre,
        descripcion: descripcion !== undefined ? (descripcion || null) : undefined,
        usuarioId: usuarioId ? Number(usuarioId) : undefined
      },
      include: { usuario: { select: { id: true, nombre: true } } }
    });

    res.json(proyectoActualizado);
  } catch (error: any) {
    if (error.code === 'P2003') {
      return res.status(400).json({ error: 'El usuario responsable no existe' });
    }
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Proyecto no encontrado' });
    }
    console.error('Error en PUT /api/proyectos:', error);
    res.status(500).json({ error: 'Error al actualizar proyecto' });
  }
});

// DELETE /api/proyectos/:id - Eliminar proyecto (en cascada sus tareas)
router.delete('/:id', async (req, res) => {
  console.log(`🔴 DELETE recibido para proyecto ID: ${req.params.id}`);
  try {
    const { id } = req.params;
    await prisma.proyecto.delete({
      where: { id: Number(id) },
    });
    console.log(`✅ Proyecto ${id} eliminado correctamente`);
    res.status(204).send();
  } catch (error: any) {
    if (error.code === 'P2025') {
      console.log(`⚠️ Proyecto ${req.params.id} no encontrado`);
      return res.status(404).json({ error: 'Proyecto no encontrado' });
    }
    console.error('Error en DELETE /api/proyectos:', error);
    res.status(500).json({ error: 'Error al eliminar proyecto' });
  }
});

export default router;