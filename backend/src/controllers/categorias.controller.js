const { sql, getPool } = require('../config/db');

async function getCategorias(req, res) {
  try {
    const pool = await getPool();
    const result = await pool.request().query('SELECT * FROM Categorias ORDER BY nombre;');
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener categorías', detalle: err.message });
  }
}

async function crearCategoria(req, res) {
  const { nombre, descripcion } = req.body;
  if (!nombre) {
    return res.status(400).json({ error: 'El nombre es obligatorio' });
  }
  try {
    const pool = await getPool();
    const result = await pool.request()
      .input('nombre', sql.NVarChar, nombre)
      .input('descripcion', sql.NVarChar, descripcion || null)
      .query(`
        INSERT INTO Categorias (nombre, descripcion)
        OUTPUT INSERTED.id_categoria
        VALUES (@nombre, @descripcion);
      `);
    res.status(201).json({ id_categoria: result.recordset[0].id_categoria });
  } catch (err) {
    if (err.number === 2627) {
      return res.status(409).json({ error: 'Ya existe una categoría con ese nombre' });
    }
    res.status(500).json({ error: 'Error al crear la categoría', detalle: err.message });
  }
}

module.exports = { getCategorias, crearCategoria };