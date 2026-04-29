import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import usuariosRouter from './routes/usuarios';
import proyectosRouter from './routes/proyectos';
import tareasRouter from './routes/tareas';
import swaggerUi from 'swagger-ui-express';
import swaggerDocument from './swagger.json';


dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get('/api/health', (req, res) => {
  res.json({ message: 'TaskFlow API funcionando 🚀' });
});

// Rutas de la API
app.use('/api/usuarios', usuariosRouter);
app.use('/api/proyectos', proyectosRouter);
app.use('/api/tareas', tareasRouter);
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

// Documentación Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));



