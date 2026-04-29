import { Router } from 'express';
import prisma from '../config/prisma';

const router = Router();

console.log('✅ Cargando rutas de tareas (GET, POST, PUT, DELETE)');

// GET /api/tareas - Listar tareas con filtros opcionales (proyectoId, estado)
router.get('/', async (req, res) => {
  try {
    const { proyectoId, estado } = req.query;
    const where: any = {};
    if (proyectoId) where.proyectoId = Number(proyectoId);
    if (estado) where.estado = estado as string;

    const tareas = await prisma.tarea.findMany({
      where,
      include: {
        proyecto: { select: { id: true, nombre: true } },
        usuario: { select: { id: true, nombre: true } }
      }
    });
    res.json(tareas);
  } catch (error) {
    console.error('Error en GET /api/tareas:', error);
    res.status(500).json({ error: 'Error al obtener tareas' });
  }
});

// GET /api/tareas/:id - Obtener una tarea por ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const tarea = await prisma.tarea.findUnique({
      where: { id: Number(id) },
      include: {
        proyecto: { select: { id: true, nombre: true } },
        usuario: { select: { id: true, nombre: true } }
      }
    });
    if (!tarea) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }
    res.json(tarea);
  } catch (error) {
    console.error('Error en GET /api/tareas/:id:', error);
    res.status(500).json({ error: 'Error al obtener tarea' });
  }
});

// POST /api/tareas - Crear tarea
router.post('/', async (req, res) => {
  try {
    const { titulo, descripcion, estado, proyectoId, usuarioId } = req.body;

    if (!titulo || titulo.length < 3) {
      return res.status(400).json({ error: 'El título debe tener al menos 3 caracteres' });
    }
    if (!proyectoId) {
      return res.status(400).json({ error: 'Debe seleccionar un proyecto' });
    }

    const nuevaTarea = await prisma.tarea.create({
      data: {
        titulo,
        descripcion: descripcion || null,
        estado: (estado as any) || 'PENDIENTE',
        proyectoId: Number(proyectoId),
        usuarioId: usuarioId ? Number(usuarioId) : null
      },
      include: {
        proyecto: { select: { nombre: true } },
        usuario: { select: { nombre: true } }
      }
    });
    res.status(201).json(nuevaTarea);
  } catch (error: any) {
    if (error.code === 'P2003') {
      return res.status(400).json({ error: 'Proyecto o usuario no existe' });
    }
    console.error('Error en POST /api/tareas:', error);
    res.status(500).json({ error: 'Error al crear tarea' });
  }
});

// PUT /api/tareas/:id - Actualizar tarea (principalmente para cambiar estado)
router.put('/:id', async (req, res) => {
  console.log(`🟡 PUT recibido para tarea ID: ${req.params.id}`, req.body);
  try {
    const { id } = req.params;
    const { titulo, descripcion, estado, proyectoId, usuarioId } = req.body;

    const tareaActualizada = await prisma.tarea.update({
      where: { id: Number(id) },
      data: {
        titulo,
        descripcion: descripcion !== undefined ? (descripcion || null) : undefined,
        estado: estado as any,
        proyectoId: proyectoId ? Number(proyectoId) : undefined,
        usuarioId: usuarioId !== undefined ? (usuarioId ? Number(usuarioId) : null) : undefined
      },
      include: {
        proyecto: { select: { nombre: true } },
        usuario: { select: { nombre: true } }
      }
    });
    console.log(`✅ Tarea ${id} actualizada correctamente`);
    res.json(tareaActualizada);
  } catch (error: any) {
    if (error.code === 'P2025') {
      console.log(`⚠️ Tarea ${req.params.id} no encontrada`);
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }
    if (error.code === 'P2003') {
      return res.status(400).json({ error: 'Proyecto o usuario no existe' });
    }
    console.error('Error en PUT /api/tareas:', error);
    res.status(500).json({ error: 'Error al actualizar tarea' });
  }
});

// DELETE /api/tareas/:id - Eliminar tarea
router.delete('/:id', async (req, res) => {
  console.log(`🔴 DELETE recibido para tarea ID: ${req.params.id}`);
  try {
    const { id } = req.params;
    await prisma.tarea.delete({
      where: { id: Number(id) },
    });
    console.log(`✅ Tarea ${id} eliminada correctamente`);
    res.status(204).send();
  } catch (error: any) {
    if (error.code === 'P2025') {
      console.log(`⚠️ Tarea ${req.params.id} no encontrada`);
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }
    console.error('Error en DELETE /api/tareas:', error);
    res.status(500).json({ error: 'Error al eliminar tarea' });
  }
});

export default router;