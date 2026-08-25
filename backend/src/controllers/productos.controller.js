// backend/src/controllers/productos.controller.js
const { sql, getPool } = require('../config/db');

// GET /api/productos
async function getProductos(req, res) {
  try {
    const pool = await getPool();
    const result = await pool.request().query(`
      SELECT p.id_producto, p.nombre, p.descripcion, p.precio, p.stock,
             p.imagen_url, p.requiere_instalacion_disponible,
             c.nombre AS categoria
      FROM Productos p
      INNER JOIN Categorias c ON p.id_categoria = c.id_categoria
      WHERE p.activo = 1
      ORDER BY p.nombre;
    `);
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener productos', detalle: err.message });
  }
}

// GET /api/productos/:id
async function getProductoPorId(req, res) {
  try {
    const pool = await getPool();
    const result = await pool.request()
      .input('id', sql.Int, req.params.id)
      .query(`
        SELECT p.*, c.nombre AS categoria
        FROM Productos p
        INNER JOIN Categorias c ON p.id_categoria = c.id_categoria
        WHERE p.id_producto = @id AND p.activo = 1;
      `);

    if (result.recordset.length === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.json(result.recordset[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener el producto', detalle: err.message });
  }
}

// POST /api/productos
async function crearProducto(req, res) {
  const { nombre, descripcion, id_categoria, precio, stock, imagen_url, requiere_instalacion_disponible } = req.body;

  if (!nombre || !id_categoria || precio === undefined) {
    return res.status(400).json({ error: 'nombre, id_categoria y precio son obligatorios' });
  }

  try {
    const pool = await getPool();
    const result = await pool.request()
      .input('nombre', sql.NVarChar, nombre)
      .input('descripcion', sql.NVarChar, descripcion || null)
      .input('id_categoria', sql.Int, id_categoria)
      .input('precio', sql.Decimal(10, 2), precio)
      .input('stock', sql.Int, stock || 0)
      .input('imagen_url', sql.NVarChar, imagen_url || null)
      .input('requiere_instalacion_disponible', sql.Bit, requiere_instalacion_disponible ?? 1)
      .query(`
        INSERT INTO Productos (nombre, descripcion, id_categoria, precio, stock, imagen_url, requiere_instalacion_disponible)
        OUTPUT INSERTED.id_producto
        VALUES (@nombre, @descripcion, @id_categoria, @precio, @stock, @imagen_url, @requiere_instalacion_disponible);
      `);

    res.status(201).json({ id_producto: result.recordset[0].id_producto });
  } catch (err) {
    res.status(500).json({ error: 'Error al crear el producto', detalle: err.message });
  }
}

module.exports = { getProductos, getProductoPorId, crearProducto };
