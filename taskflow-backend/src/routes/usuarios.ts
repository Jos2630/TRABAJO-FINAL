import { Router } from 'express';
import prisma from '../config/prisma';

const router = Router();

// LOG para verificar que el archivo se carga
console.log('✅ Cargando rutas de usuarios (GET, POST, PUT, DELETE)');

// GET /api/usuarios - Listar usuarios
router.get('/', async (req, res) => {
  try {
    const usuarios = await prisma.usuario.findMany();
    res.json(usuarios);
  } catch (error) {
    console.error('Error en GET /api/usuarios:', error);
    res.status(500).json({ error: 'Error al obtener usuarios' });
  }
});

// POST /api/usuarios - Crear usuario
router.post('/', async (req, res) => {
  try {
    const { nombre, email, password } = req.body;

    if (!nombre || nombre.length < 2) {
      return res.status(400).json({ error: 'El nombre debe tener al menos 2 caracteres' });
    }
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ error: 'Email inválido' });
    }
    if (!password || password.length < 6) {
      return res.status(400).json({ error: 'La contraseña debe tener al menos 6 caracteres' });
    }

    const nuevoUsuario = await prisma.usuario.create({
      data: { nombre, email, password },
    });

    const { password: _, ...usuarioSinPassword } = nuevoUsuario;
    res.status(201).json(usuarioSinPassword);
  } catch (error: any) {
    if (error.code === 'P2002') {
      return res.status(409).json({ error: 'El email ya está registrado' });
    }
    console.error('Error en POST /api/usuarios:', error);
    res.status(500).json({ error: 'Error al crear usuario' });
  }
});

// GET /api/usuarios/:id - Obtener un usuario por ID (útil para pruebas)
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const usuario = await prisma.usuario.findUnique({
      where: { id: Number(id) },
    });
    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    const { password, ...usuarioSinPassword } = usuario;
    res.json(usuarioSinPassword);
  } catch (error) {
    console.error('Error en GET /api/usuarios/:id:', error);
    res.status(500).json({ error: 'Error al obtener usuario' });
  }
});

// PUT /api/usuarios/:id - Actualizar usuario
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, email, password } = req.body;

    if (nombre && nombre.length < 2) {
      return res.status(400).json({ error: 'El nombre debe tener al menos 2 caracteres' });
    }
    if (email && !/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ error: 'Email inválido' });
    }
    if (password && password.length < 6) {
      return res.status(400).json({ error: 'La contraseña debe tener al menos 6 caracteres' });
    }

    const usuarioActualizado = await prisma.usuario.update({
      where: { id: Number(id) },
      data: { nombre, email, password },
    });

    const { password: _, ...usuarioSinPassword } = usuarioActualizado;
    res.json(usuarioSinPassword);
  } catch (error: any) {
    if (error.code === 'P2002') {
      return res.status(409).json({ error: 'El email ya está registrado' });
    }
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    console.error('Error en PUT:', error);
    res.status(500).json({ error: 'Error al actualizar usuario' });
  }
});

// DELETE /api/usuarios/:id - Eliminar usuario (en cascada)
router.delete('/:id', async (req, res) => {
  console.log(`🔴 DELETE recibido para ID: ${req.params.id}`); // LOG DE DEPURACIÓN
  try {
    const { id } = req.params;
    await prisma.usuario.delete({
      where: { id: Number(id) },
    });
    console.log(`✅ Usuario ${id} eliminado correctamente`);
    res.status(204).send();
  } catch (error: any) {
    if (error.code === 'P2025') {
      console.log(`⚠️ Usuario ${req.params.id} no encontrado`);
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    console.error('Error en DELETE:', error);
    res.status(500).json({ error: 'Error al eliminar usuario' });
  }
});

export default router;