import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config(); // Asegurar que variables de entorno estén cargadas

console.log('DATABASE_URL:', process.env.DATABASE_URL ? 'Definida' : 'NO DEFINIDA');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

// Probar conexión al iniciar
prisma.$connect()
  .then(() => console.log('✅ Conectado a la base de datos'))
  .catch((err) => console.error('❌ Error de conexión:', err));

export default prisma;