import Fastify from 'fastify';
import cors from '@fastify/cors';
import staticPlugin from '@fastify/static';
import { v4 as uuidv4 } from 'uuid';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const JWT_SECRET = process.env.JWT_SECRET || 'tu_clave_secreta_muy_segura_dev'; 

const fastify = Fastify({ logger: true });

await fastify.register(cors, { origin: true });

// Servir archivos estáticos desde /public
fastify.register(staticPlugin, {
  root: join(__dirname, 'public'),
  prefix: '/public/', 
});

// Map para guardar productos en memoria
const items = new Map();

// Map para usuarios en memoria (luego pasarás a MongoDB)
const users = new Map();

// Map para pedidos en memoria
const orders = new Map();

// 🔥 CREAR USUARIO ADMIN POR DEFECTO
const createDefaultAdmin = async () => {
  const adminEmail = 'admin@jibson.com';
  
  if (!users.has(adminEmail)) {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    
    const adminUser = {
      id: uuidv4(),
      username: 'admin',
      email: adminEmail,
      password: hashedPassword,
      role: 'admin', // 🔥 Rol especial para admin
      createdAt: new Date().toISOString()
    };
    
    users.set(adminEmail, adminUser);
    console.log('👑 Usuario admin creado:', adminEmail);
  }
};

// Middleware para verificar token JWT
const authenticateToken = async (request, reply) => {
  const authHeader = request.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    reply.code(401);
    throw new Error('Token de acceso requerido');
  }

  try {
    const user = jwt.verify(token, JWT_SECRET);
    request.user = user;
  } catch (error) {
    reply.code(403);
    throw new Error('Token inválido o expirado');
  }
};

// 🔥 MIDDLEWARE PARA VERIFICAR ROL DE ADMIN
const requireAdmin = async (request, reply) => {
  try {
    await authenticateToken(request, reply);
    
    const userEmail = request.user.email;
    const user = users.get(userEmail);
    
    if (!user || user.role !== 'admin') {
      reply.code(403);
      throw new Error('Acceso denegado. Se requieren privilegios de administrador');
    }
    
    request.admin = user;
  } catch (error) {
    throw error;
  }
};

// 🔥 ESQUEMAS DE VALIDACIÓN PARA ADMIN
const adminStatsSchema = {
  type: 'object',
  properties: {
    startDate: { type: 'string', format: 'date' },
    endDate: { type: 'string', format: 'date' }
  }
};

const updateOrderStatusSchema = {
  type: 'object',
  required: ['status'],
  properties: {
    status: { 
      type: 'string', 
      enum: ['pending', 'paid', 'shipped', 'delivered', 'cancelled'] 
    }
  }
};

// Productos iniciales
const products = [
  {
    id: uuidv4(),
    nombre: 'Camiseta Jibson',
    img: '7928e8a8ce4d833a209e589920f830be.jpg',
    descripcion: 'Camiseta de algodón premium con corte urbano y estampado exclusivo.',
    categoria: 'Street Clothes',
    categoriaImg: '7a623f6e66299d1081cb2f9f2d4abd30.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Sudadera Oversize',
    img: '5ffebf6f8fa6b51222694d61babd030e.jpg',
    descripcion: 'Sudadera oversize en color neutro, ideal para outfits streetwear.',
    categoria: 'Street Clothes',
    categoriaImg: '7a623f6e66299d1081cb2f9f2d4abd30.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Sudadera Oversize',
    img: '5ffebf6f8fa6b51222694d61babd030e.jpg',
    descripcion: 'Sudadera oversize en color neutro, ideal para outfits streetwear.',
    categoria: 'Street Clothes',
    categoriaImg: '7a623f6e66299d1081cb2f9f2d4abd30.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Sudadera Oversize',
    img: '5ffebf6f8fa6b51222694d61babd030e.jpg',
    descripcion: 'Sudadera oversize en color neutro, ideal para outfits streetwear.',
    categoria: 'Street Clothes',
    categoriaImg: '7a623f6e66299d1081cb2f9f2d4abd30.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Sudadera Oversize',
    img: '5ffebf6f8fa6b51222694d61babd030e.jpg',
    descripcion: 'Sudadera oversize en color neutro, ideal para outfits streetwear.',
    categoria: 'Street Clothes',
    categoriaImg: '7a623f6e66299d1081cb2f9f2d4abd30.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Sudadera Oversize',
    img: '5ffebf6f8fa6b51222694d61babd030e.jpg',
    descripcion: 'Sudadera oversize en color neutro, ideal para outfits streetwear.',
    categoria: 'Street Clothes',
    categoriaImg: '7a623f6e66299d1081cb2f9f2d4abd30.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Sudadera Oversize',
    img: '5ffebf6f8fa6b51222694d61babd030e.jpg',
    descripcion: 'Sudadera oversize en color neutro, ideal para outfits streetwear.',
    categoria: 'Street Clothes',
    categoriaImg: '7a623f6e66299d1081cb2f9f2d4abd30.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Sudadera Oversize',
    img: '5ffebf6f8fa6b51222694d61babd030e.jpg',
    descripcion: 'Sudadera oversize en color neutro, ideal para outfits streetwear.',
    categoria: 'Street Clothes',
    categoriaImg: '7a623f6e66299d1081cb2f9f2d4abd30.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Sudadera Oversize',
    img: '5ffebf6f8fa6b51222694d61babd030e.jpg',
    descripcion: 'Sudadera oversize en color neutro, ideal para outfits streetwear.',
    categoria: 'Street Clothes',
    categoriaImg: '7a623f6e66299d1081cb2f9f2d4abd30.jpg',
    price: '16,97'
  },

  // Sports Clothing
  {
    id: uuidv4(),
    nombre: 'Camiseta Deportiva',
    img: '41ee71ff8fea3b3998d129bb4c5cee3a.png',
    descripcion: 'Camiseta transpirable de secado rápido, perfecta para entrenamientos.',
    categoria: 'Sports Clothing',
    categoriaImg: 'a1d0c1aa0f6dd658207028016aaf5c63.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Camiseta Deportiva',
    img: '41ee71ff8fea3b3998d129bb4c5cee3a.png',
    descripcion: 'Camiseta transpirable de secado rápido, perfecta para entrenamientos.',
    categoria: 'Sports Clothing',
    categoriaImg: 'a1d0c1aa0f6dd658207028016aaf5c63.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Camiseta Deportiva',
    img: '41ee71ff8fea3b3998d129bb4c5cee3a.png',
    descripcion: 'Camiseta transpirable de secado rápido, perfecta para entrenamientos.',
    categoria: 'Sports Clothing',
    categoriaImg: 'a1d0c1aa0f6dd658207028016aaf5c63.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Camiseta Deportiva',
    img: '41ee71ff8fea3b3998d129bb4c5cee3a.png',
    descripcion: 'Camiseta transpirable de secado rápido, perfecta para entrenamientos.',
    categoria: 'Sports Clothing',
    categoriaImg: 'a1d0c1aa0f6dd658207028016aaf5c63.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Camiseta Deportiva',
    img: '41ee71ff8fea3b3998d129bb4c5cee3a.png',
    descripcion: 'Camiseta transpirable de secado rápido, perfecta para entrenamientos.',
    categoria: 'Sports Clothing',
    categoriaImg: 'a1d0c1aa0f6dd658207028016aaf5c63.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Camiseta Deportiva',
    img: '41ee71ff8fea3b3998d129bb4c5cee3a.png',
    descripcion: 'Camiseta transpirable de secado rápido, perfecta para entrenamientos.',
    categoria: 'Sports Clothing',
    categoriaImg: 'a1d0c1aa0f6dd658207028016aaf5c63.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Camiseta Deportiva',
    img: '41ee71ff8fea3b3998d129bb4c5cee3a.png',
    descripcion: 'Camiseta transpirable de secado rápido, perfecta para entrenamientos.',
    categoria: 'Sports Clothing',
    categoriaImg: 'a1d0c1aa0f6dd658207028016aaf5c63.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Camiseta Deportiva',
    img: '41ee71ff8fea3b3998d129bb4c5cee3a.png',
    descripcion: 'Camiseta transpirable de secado rápido, perfecta para entrenamientos.',
    categoria: 'Sports Clothing',
    categoriaImg: 'a1d0c1aa0f6dd658207028016aaf5c63.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Camiseta Deportiva',
    img: '41ee71ff8fea3b3998d129bb4c5cee3a.png',
    descripcion: 'Camiseta transpirable de secado rápido, perfecta para entrenamientos.',
    categoria: 'Sports Clothing',
    categoriaImg: 'a1d0c1aa0f6dd658207028016aaf5c63.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Camiseta Deportiva',
    img: '41ee71ff8fea3b3998d129bb4c5cee3a.png',
    descripcion: 'Camiseta transpirable de secado rápido, perfecta para entrenamientos.',
    categoria: 'Sports Clothing',
    categoriaImg: 'a1d0c1aa0f6dd658207028016aaf5c63.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Camiseta Deportiva',
    img: '41ee71ff8fea3b3998d129bb4c5cee3a.png',
    descripcion: 'Camiseta transpirable de secado rápido, perfecta para entrenamientos.',
    categoria: 'Sports Clothing',
    categoriaImg: 'a1d0c1aa0f6dd658207028016aaf5c63.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Pantalón Running',
    img: '9a99974734218ee83d54f8e7d78a880b.png',
    descripcion: 'Pantalón ligero con tecnología anti-sudor para alto rendimiento.',
    categoria: 'Sports Clothing',
    categoriaImg: '837ae84549733543a095459f9186dcff.jpg',
    price: '16,97'
  },

  // Casual Clothing
  {
    id: uuidv4(),
    nombre: 'Camisa Casual',
    img: '18c7e98c9d707aa7b25ed8b126bfb601.jpg',
    descripcion: 'Camisa manga larga de lino, ideal para un look relajado.',
    categoria: 'Casual Clothing',
    categoriaImg: '837ae84549733543a095459f9186dcff.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Camisa Casual',
    img: '18c7e98c9d707aa7b25ed8b126bfb601.jpg',
    descripcion: 'Camisa manga larga de lino, ideal para un look relajado.',
    categoria: 'Casual Clothing',
    categoriaImg: '837ae84549733543a095459f9186dcff.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Camisa Casual',
    img: '18c7e98c9d707aa7b25ed8b126bfb601.jpg',
    descripcion: 'Camisa manga larga de lino, ideal para un look relajado.',
    categoria: 'Casual Clothing',
    categoriaImg: '837ae84549733543a095459f9186dcff.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Camisa Casual',
    img: '18c7e98c9d707aa7b25ed8b126bfb601.jpg',
    descripcion: 'Camisa manga larga de lino, ideal para un look relajado.',
    categoria: 'Casual Clothing',
    categoriaImg: '837ae84549733543a095459f9186dcff.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Camisa Casual',
    img: '18c7e98c9d707aa7b25ed8b126bfb601.jpg',
    descripcion: 'Camisa manga larga de lino, ideal para un look relajado.',
    categoria: 'Casual Clothing',
    categoriaImg: '837ae84549733543a095459f9186dcff.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Camisa Casual',
    img: '18c7e98c9d707aa7b25ed8b126bfb601.jpg',
    descripcion: 'Camisa manga larga de lino, ideal para un look relajado.',
    categoria: 'Casual Clothing',
    categoriaImg: '837ae84549733543a095459f9186dcff.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Camisa Casual',
    img: '18c7e98c9d707aa7b25ed8b126bfb601.jpg',
    descripcion: 'Camisa manga larga de lino, ideal para un look relajado.',
    categoria: 'Casual Clothing',
    categoriaImg: '837ae84549733543a095459f9186dcff.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Jeans Slim Fit',
    img: 'ec4c76766d6af90f2d9ae2227b8765c0.jpg',
    descripcion: 'Jeans denim slim fit, cómodos y combinables con todo.',
    categoria: 'Casual Clothing',
    categoriaImg: '837ae84549733543a095459f9186dcff.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Jeans Slim Fit',
    img: 'ec4c76766d6af90f2d9ae2227b8765c0.jpg',
    descripcion: 'Jeans denim slim fit, cómodos y combinables con todo.',
    categoria: 'Casual Clothing',
    categoriaImg: '837ae84549733543a095459f9186dcff.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Jeans Slim Fit',
    img: 'ec4c76766d6af90f2d9ae2227b8765c0.jpg',
    descripcion: 'Jeans denim slim fit, cómodos y combinables con todo.',
    categoria: 'Casual Clothing',
    categoriaImg: '837ae84549733543a095459f9186dcff.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Jeans Slim Fit',
    img: 'ec4c76766d6af90f2d9ae2227b8765c0.jpg',
    descripcion: 'Jeans denim slim fit, cómodos y combinables con todo.',
    categoria: 'Casual Clothing',
    categoriaImg: '837ae84549733543a095459f9186dcff.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Jeans Slim Fit',
    img: 'ec4c76766d6af90f2d9ae2227b8765c0.jpg',
    descripcion: 'Jeans denim slim fit, cómodos y combinables con todo.',
    categoria: 'Casual Clothing',
    categoriaImg: '837ae84549733543a095459f9186dcff.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Jeans Slim Fit',
    img: 'ec4c76766d6af90f2d9ae2227b8765c0.jpg',
    descripcion: 'Jeans denim slim fit, cómodos y combinables con todo.',
    categoria: 'Casual Clothing',
    categoriaImg: '837ae84549733543a095459f9186dcff.jpg',
    price: '16,97'
  },

  // Accessories
  {
    id: uuidv4(),
    nombre: 'Gorra',
    img: '69393d95241869c643a107e73fa1ab5d.jpg',
    descripcion: 'Gorra con visera curva y logo bordado en el frente.',
    categoria: 'Accessories',
    categoriaImg: '7c8856e15121993790413dcfb670e1b4.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Gorra',
    img: '69393d95241869c643a107e73fa1ab5d.jpg',
    descripcion: 'Gorra con visera curva y logo bordado en el frente.',
    categoria: 'Accessories',
    categoriaImg: '7c8856e15121993790413dcfb670e1b4.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Gorra',
    img: '69393d95241869c643a107e73fa1ab5d.jpg',
    descripcion: 'Gorra con visera curva y logo bordado en el frente.',
    categoria: 'Accessories',
    categoriaImg: '7c8856e15121993790413dcfb670e1b4.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Gorra',
    img: '69393d95241869c643a107e73fa1ab5d.jpg',
    descripcion: 'Gorra con visera curva y logo bordado en el frente.',
    categoria: 'Accessories',
    categoriaImg: '7c8856e15121993790413dcfb670e1b4.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Mochila Urbana',
    img: 'ba4659a640ed78993654a48db30447d0.jpg',
    descripcion: 'Mochila resistente al agua con compartimento para portátil.',
    categoria: 'Accessories',
    categoriaImg: '7c8856e15121993790413dcfb670e1b4.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Mochila Urbana',
    img: 'ba4659a640ed78993654a48db30447d0.jpg',
    descripcion: 'Mochila resistente al agua con compartimento para portátil.',
    categoria: 'Accessories',
    categoriaImg: '7c8856e15121993790413dcfb670e1b4.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Mochila Urbana',
    img: 'ba4659a640ed78993654a48db30447d0.jpg',
    descripcion: 'Mochila resistente al agua con compartimento para portátil.',
    categoria: 'Accessories',
    categoriaImg: '7c8856e15121993790413dcfb670e1b4.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Mochila Urbana',
    img: 'ba4659a640ed78993654a48db30447d0.jpg',
    descripcion: 'Mochila resistente al agua con compartimento para portátil.',
    categoria: 'Accessories',
    categoriaImg: '7c8856e15121993790413dcfb670e1b4.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Mochila Urbana',
    img: 'ba4659a640ed78993654a48db30447d0.jpg',
    descripcion: 'Mochila resistente al agua con compartimento para portátil.',
    categoria: 'Accessories',
    categoriaImg: '7c8856e15121993790413dcfb670e1b4.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Mochila Urbana',
    img: 'ba4659a640ed78993654a48db30447d0.jpg',
    descripcion: 'Mochila resistente al agua con compartimento para portátil.',
    categoria: 'Accessories',
    categoriaImg: '7c8856e15121993790413dcfb670e1b4.jpg',
    price: '16,97'
  },

  // Themes
  {
    id: uuidv4(),
    nombre: 'Playera Retro 90s',
    img: '214dd8c32d7c057e157d3d0b3a6c6c48.jpg',
    descripcion: 'Playera edición temática inspirada en los 90s.',
    categoria: 'Themes',
    categoriaImg: '837ae84549733543a095459f9186dcff.jpg',
    price: '16,97'
  },
  {
    id: uuidv4(),
    nombre: 'Sudadera Anime',
    img: '214dd8c32d7c057e157d3d0b3a6c6c48.jpg',
    descripcion: 'Sudadera con estampado de personajes anime, edición limitada.',
    categoria: 'Themes',
    categoriaImg: '837ae84549733543a095459f9186dcff.jpg',
    price: '16,97'
  }
];
products.forEach(i => items.set(i.id, i));

// Esquemas de validación (tus esquemas existentes)
const itemSchema = {
  type: 'object',
  required: ['nombre', 'img', 'descripcion', 'categoria', 'price'],
  properties: {
    id: { type: 'string' },
    nombre: { type: 'string' },
    img: { type: 'string' },
    descripcion: { type: 'string' },
    categoria: { type: 'string' },
    price: { type: 'string' },
  }
};

const registerSchema = {
  type: 'object',
  required: ['username', 'email', 'password'],
  properties: {
    username: { type: 'string', minLength: 3 },
    email: { type: 'string', format: 'email' },
    password: { type: 'string', minLength: 6 }
  }
};

const loginSchema = {
  type: 'object',
  required: ['email', 'password'],
  properties: {
    email: { type: 'string', format: 'email' },
    password: { type: 'string' }
  }
};

// ==================== ENDPOINTS DE AUTENTICACIÓN ====================

// Registrar usuario
fastify.post('/api/auth/register', { schema: { body: registerSchema } }, async (request, reply) => {
  const { username, email, password } = request.body;

  if (users.has(email)) {
    reply.code(400);
    return { error: 'El usuario ya existe' };
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = {
    id: uuidv4(),
    username,
    email,
    password: hashedPassword,
    role: 'user', // 🔥 Rol por defecto
    createdAt: new Date().toISOString()
  };

  users.set(email, user);

  const token = jwt.sign(
    { 
      id: user.id, 
      email: user.email, 
      username: user.username,
      role: user.role // 🔥 Incluir rol en el token
    },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  reply.code(201);
  return { 
    message: 'Usuario registrado exitosamente',
    token,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role
    }
  };
});

// Login de usuario
fastify.post('/api/auth/login', { schema: { body: loginSchema } }, async (request, reply) => {
  const { email, password } = request.body;

  const user = users.get(email);
  if (!user) {
    reply.code(401);
    return { error: 'Credenciales inválidas' };
  }

  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) {
    reply.code(401);
    return { error: 'Credenciales inválidas' };
  }

  const token = jwt.sign(
    { 
      id: user.id, 
      email: user.email, 
      username: user.username,
      role: user.role // 🔥 Incluir rol en el token
    },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  return {
    message: 'Login exitoso',
    token,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role
    }
  };
});

// ==================== 🔥 ENDPOINTS DE ADMINISTRACIÓN ====================

// 🔥 DASHBOARD DE ADMIN - ESTADÍSTICAS
fastify.get('/api/admin/dashboard', { preHandler: requireAdmin }, async (request, reply) => {
  const allOrders = Array.from(orders.values());
  const allUsers = Array.from(users.values());
  const allProducts = Array.from(items.values());
  
  // Estadísticas de pedidos
  const ordersStats = {
    total: allOrders.length,
    pending: allOrders.filter(o => o.status === 'pending').length,
    paid: allOrders.filter(o => o.status === 'paid').length,
    shipped: allOrders.filter(o => o.status === 'shipped').length,
    delivered: allOrders.filter(o => o.status === 'delivered').length,
    cancelled: allOrders.filter(o => o.status === 'cancelled').length
  };
  
  // Ingresos (sumar totales de pedidos pagados)
  const revenue = allOrders
    .filter(o => o.status === 'paid' || o.status === 'shipped' || o.status === 'delivered')
    .reduce((sum, order) => sum + order.total, 0);
  
  // Productos más vendidos
  const productSales = {};
  allOrders.forEach(order => {
    order.cart.forEach(item => {
      productSales[item.id] = (productSales[item.id] || 0) + item.quantity;
    });
  });
  
  const topProducts = Object.entries(productSales)
    .map(([productId, quantity]) => {
      const product = items.get(productId);
      return product ? {
        id: product.id,
        nombre: product.nombre,
        imagen: product.img,
        categoria: product.categoria,
        cantidadVendida: quantity,
        ingresos: quantity * parseFloat(product.price.replace(',', ''))
      } : null;
    })
    .filter(Boolean)
    .sort((a, b) => b.cantidadVendida - a.cantidadVendida)
    .slice(0, 10);
  
  return {
    dashboard: {
      estadisticasGenerales: {
        totalUsuarios: allUsers.length,
        totalProductos: allProducts.length,
        totalPedidos: ordersStats.total,
        ingresosTotales: revenue
      },
      estadisticasPedidos: ordersStats,
      productosMasVendidos: topProducts,
      pedidosRecientes: allOrders
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 10)
        .map(order => ({
          id: order.id,
          orderNumber: order.orderNumber,
          cliente: order.customerInfo.nombre,
          total: order.total,
          estado: order.status,
          fecha: order.createdAt
        })),
      usuariosRecientes: allUsers
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 10)
        .map(user => ({
          id: user.id,
          username: user.username,
          email: user.email,
          role: user.role,
          fechaRegistro: user.createdAt
        }))
    }
  };
});

// 🔥 GESTIÓN DE USUARIOS
fastify.get('/api/admin/users', { preHandler: requireAdmin }, async (request, reply) => {
  const allUsers = Array.from(users.values());
  
  return {
    users: allUsers.map(user => ({
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt
    })),
    total: allUsers.length
  };
});

// 🔥 PROMOVER USUARIO A ADMIN
fastify.patch('/api/admin/users/:userId/promote', { preHandler: requireAdmin }, async (request, reply) => {
  const { userId } = request.params;
  
  const user = Array.from(users.values()).find(u => u.id === userId);
  if (!user) {
    reply.code(404);
    return { error: 'Usuario no encontrado' };
  }
  
  user.role = 'admin';
  users.set(user.email, user);
  
  return {
    message: 'Usuario promovido a administrador exitosamente',
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: user.role
    }
  };
});

// 🔥 GESTIÓN COMPLETA DE PRODUCTOS (CRUD ADMIN)
fastify.get('/api/admin/products', { preHandler: requireAdmin }, async (request, reply) => {
  const allProducts = Array.from(items.values());
  
  return {
    products: allProducts,
    total: allProducts.length,
    porCategoria: allProducts.reduce((acc, product) => {
      acc[product.categoria] = (acc[product.categoria] || 0) + 1;
      return acc;
    }, {})
  };
});

// 🔥 CREAR PRODUCTO (VERSIÓN ADMIN)
fastify.post('/api/admin/products', { 
  preHandler: requireAdmin,
  schema: { body: itemSchema } 
}, async (request, reply) => {
  const body = request.body;
  const id = uuidv4();
  const newItem = { 
    id, 
    ...body,
    createdBy: request.admin.id,
    createdAt: new Date().toISOString(),
    stock: body.stock || 0,
    activo: true
  };
  items.set(id, newItem);
  
  reply.code(201);
  return {
    message: 'Producto creado exitosamente',
    product: newItem
  };
});

// 🔥 ACTUALIZAR PRODUCTO (VERSIÓN ADMIN)
fastify.put('/api/admin/products/:id', { 
  preHandler: requireAdmin,
  schema: { body: itemSchema } 
}, async (request, reply) => {
  const { id } = request.params;
  if (!items.has(id)) {
    reply.code(404);
    return { error: 'Producto no encontrado' };
  }
  
  const body = request.body;
  const existingItem = items.get(id);
  const updated = { 
    ...existingItem,
    ...body,
    updatedAt: new Date().toISOString(),
    updatedBy: request.admin.id
  };
  items.set(id, updated);
  
  return {
    message: 'Producto actualizado exitosamente',
    product: updated
  };
});

// 🔥 ELIMINAR PRODUCTO (VERSIÓN ADMIN)
fastify.delete('/api/admin/products/:id', { 
  preHandler: requireAdmin 
}, async (request, reply) => {
  const { id } = request.params;
  if (!items.has(id)) {
    reply.code(404);
    return { error: 'Producto no encontrado' };
  }
  
  items.delete(id);
  return { message: 'Producto eliminado exitosamente' };
});

// 🔥 GESTIÓN DE PEDIDOS (ADMIN)
fastify.get('/api/admin/orders', { preHandler: requireAdmin }, async (request, reply) => {
  const allOrders = Array.from(orders.values());
  
  return {
    orders: allOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    total: allOrders.length,
    estadisticas: {
      pending: allOrders.filter(o => o.status === 'pending').length,
      paid: allOrders.filter(o => o.status === 'paid').length,
      shipped: allOrders.filter(o => o.status === 'shipped').length,
      delivered: allOrders.filter(o => o.status === 'delivered').length,
      cancelled: allOrders.filter(o => o.status === 'cancelled').length
    }
  };
});

// 🔥 ACTUALIZAR ESTADO DE PEDIDO
fastify.patch('/api/admin/orders/:id/status', { 
  preHandler: requireAdmin,
  schema: { body: updateOrderStatusSchema } 
}, async (request, reply) => {
  const { id } = request.params;
  const { status } = request.body;
  
  if (!orders.has(id)) {
    reply.code(404);
    return { error: 'Pedido no encontrado' };
  }
  
  const order = orders.get(id);
  order.status = status;
  order.updatedAt = new Date().toISOString();
  order.updatedBy = request.admin.id;
  
  if (status === 'shipped') {
    order.shippedAt = new Date().toISOString();
  } else if (status === 'delivered') {
    order.deliveredAt = new Date().toISOString();
  }
  
  orders.set(id, order);
  
  return {
    message: `Estado del pedido actualizado a: ${status}`,
    order: {
      id: order.id,
      orderNumber: order.orderNumber,
      status: order.status,
      cliente: order.customerInfo.nombre
    }
  };
});

// 🔥 OBTENER DETALLES DE PEDIDO (ADMIN)
fastify.get('/api/admin/orders/:id', { preHandler: requireAdmin }, async (request, reply) => {
  const { id } = request.params;
  
  if (!orders.has(id)) {
    reply.code(404);
    return { error: 'Pedido no encontrado' };
  }

  const order = orders.get(id);
  
  // Enriquecer información del pedido con detalles de productos
  const enrichedCart = order.cart.map(item => {
    const product = items.get(item.id);
    return {
      ...item,
      product: product ? {
        nombre: product.nombre,
        imagen: product.img,
        categoria: product.categoria
      } : null
    };
  });

  return {
    ...order,
    cart: enrichedCart
  };
});

// ==================== ENDPOINTS PÚBLICOS ====================

// Obtener todos los productos (público)
fastify.get('/api/items', async () => {
  return Array.from(items.values());
});

// Obtener producto por ID (público)
fastify.get('/api/items/:id', async (request, reply) => {
  const { id } = request.params;
  if (!items.has(id)) {
    reply.code(404);
    return { error: 'Producto no encontrado' };
  }
  return items.get(id);
});

// Obtener productos por categoría (público)
fastify.get('/api/items/category/:categoria', async (request, reply) => {
  const { categoria } = request.params;
  const filteredItems = Array.from(items.values()).filter(
    item => item.categoria.toLowerCase() === categoria.toLowerCase()
  );
  
  return filteredItems;
});

// Buscar productos (público)
fastify.get('/api/items/search/:query', async (request, reply) => {
  const { query } = request.params;
  const searchResults = Array.from(items.values()).filter(
    item => 
      item.nombre.toLowerCase().includes(query.toLowerCase()) ||
      item.descripcion.toLowerCase().includes(query.toLowerCase()) ||
      item.categoria.toLowerCase().includes(query.toLowerCase())
  );
  
  return searchResults;
});

// Health check
fastify.get('/api/health', async (request, reply) => {
  return { 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    products: items.size,
    users: users.size
  };
});

// ==================== ENDPOINTS DE AUTENTICACIÓN (AGREGAR ESTOS) ====================

// Verificar token
fastify.get('/api/auth/verify', { preHandler: authenticateToken }, async (request, reply) => {
  return {
    user: request.user,
    valid: true
  };
});

// Obtener perfil de usuario (protegido)
fastify.get('/api/auth/profile', { preHandler: authenticateToken }, async (request, reply) => {
  const userEmail = request.user.email;
  const user = users.get(userEmail);
  
  if (!user) {
    reply.code(404);
    return { error: 'Usuario no encontrado' };
  }

  return {
    id: user.id,
    username: user.username,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt
  };
});

// Verificar token (alternativo sin protección)
fastify.get('/api/auth/check', async (request, reply) => {
  const authHeader = request.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return { valid: false, user: null };
  }

  try {
    const user = jwt.verify(token, JWT_SECRET);
    const userData = users.get(user.email);
    
    if (!userData) {
      return { valid: false, user: null };
    }

    return {
      valid: true,
      user: {
        id: userData.id,
        username: userData.username,
        email: userData.email,
        role: userData.role
      }
    };
  } catch (error) {
    return { valid: false, user: null };
  }
});

// ==================== ENDPOINTS DE PEDIDOS ====================

// Esquema para crear pedido
const orderSchema = {
  type: 'object',
  required: ['customerInfo', 'cart', 'total', 'paymentMethod'],
  properties: {
    customerInfo: {
      type: 'object',
      required: ['nombre', 'email', 'direccion'],
      properties: {
        nombre: { type: 'string' },
        email: { type: 'string', format: 'email' },
        direccion: { type: 'string' },
        telefono: { type: 'string' }
      }
    },
    cart: { type: 'array' },
    total: { type: 'number' },
    paymentMethod: { type: 'string' },
    status: { type: 'string' }
  }
};

// Crear pedido
fastify.post('/api/orders', { 
  schema: { body: orderSchema } 
}, async (request, reply) => {
  const { customerInfo, cart, total, paymentMethod, status = 'pending' } = request.body;
  
  const order = {
    id: uuidv4(),
    customerInfo,
    cart,
    total,
    paymentMethod,
    status,
    createdAt: new Date().toISOString(),
    orderNumber: `ORD${Date.now()}${Math.random().toString(36).substr(2, 5).toUpperCase()}`
  };

  orders.set(order.id, order);
  
  console.log('📦 Nuevo pedido creado:', {
    orderNumber: order.orderNumber,
    customer: customerInfo.nombre,
    total: total,
    items: cart.length
  });
  
  reply.code(201);
  return {
    message: 'Pedido creado exitosamente',
    order: {
      id: order.id,
      orderNumber: order.orderNumber,
      total: order.total,
      status: order.status,
      customerInfo: order.customerInfo,
      paymentMethod: order.paymentMethod,
      createdAt: order.createdAt
    }
  };
});

// Verificar pago (simulado)
fastify.post('/api/orders/:id/verify-payment', async (request, reply) => {
  const { id } = request.params;
  
  if (!orders.has(id)) {
    reply.code(404);
    return { error: 'Pedido no encontrado' };
  }

  const order = orders.get(id);
  
  // Simular verificación de pago (en realidad conectarías con Nequi/PayPal API)
  const paymentVerified = Math.random() > 0.1; // 90% de éxito
  
  if (paymentVerified) {
    order.status = 'paid';
    order.paidAt = new Date().toISOString();
    orders.set(id, order);
    
    console.log('✅ Pago verificado para pedido:', order.orderNumber);
    
    return { 
      success: true, 
      message: 'Pago verificado exitosamente',
      order: {
        id: order.id,
        orderNumber: order.orderNumber,
        status: order.status,
        paidAt: order.paidAt
      }
    };
  } else {
    order.status = 'failed';
    orders.set(id, order);
    
    console.log('❌ Pago fallido para pedido:', order.orderNumber);
    
    reply.code(400);
    return { 
      success: false, 
      message: 'Pago no verificado. Por favor intenta nuevamente.' 
    };
  }
});

// Obtener pedido por ID
fastify.get('/api/orders/:id', async (request, reply) => {
  const { id } = request.params;
  
  if (!orders.has(id)) {
    reply.code(404);
    return { error: 'Pedido no encontrado' };
  }

  return orders.get(id);
});

// Endpoint simulado para enviar confirmación por email
fastify.post('/api/send-confirmation', async (request, reply) => {
  const { order, customerEmail } = request.body;
  
  // Simular envío de email
  console.log('📧 Email de confirmación enviado a:', customerEmail);
  console.log('📦 Detalles del pedido:', order.orderNumber);
  
  return {
    success: true,
    message: 'Email de confirmación enviado exitosamente',
    sentTo: customerEmail
  };
});

// Generar QR de Nequi (simulado)
fastify.post('/api/generate-nequi-qr', async (request, reply) => {
  const { phoneNumber, amount, orderNumber } = request.body;
  
  // Simular generación de QR
  const qrData = {
    nequiNumber: phoneNumber,
    amount: amount,
    orderNumber: orderNumber,
    qrImage: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=Nequi:${phoneNumber}?amount=${amount}&message=Orden-${orderNumber}`,
    timestamp: new Date().toISOString()
  };

  return {
    success: true,
    qrData: qrData,
    instructions: {
      step1: 'Abre la app de Nequi',
      step2: 'Toca "Pagar"',
      step3: 'Elige "Escáner QR"', 
      step4: 'Escanea este código',
      step5: 'Confirma el pago'
    }
  };
});



// ==================== INICIALIZACIÓN ====================

const start = async () => {
  try {
    // Crear usuario admin por defecto
    await createDefaultAdmin();
    
    await fastify.listen({ port: 4000, host: '0.0.0.0' });
    console.log("✅ API corriendo en http://localhost:4000");
    console.log("🛍️ Endpoints Públicos:");
    console.log("   GET  /api/items");
    console.log("   GET  /api/items/:id"); 
    console.log("   GET  /api/items/category/:categoria");
    console.log("   GET  /api/items/search/:query");
    console.log("   POST /api/orders");
    console.log("👑 Panel Admin:");
    console.log("   GET  /api/admin/dashboard");
    console.log("   GET  /api/admin/users");
    console.log("   GET  /api/admin/products");
    console.log("   GET  /api/admin/orders");
    console.log("🔐 Credenciales Admin:");
    console.log("   Email: admin@jibson.com");
    console.log("   Password: admin123");
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();