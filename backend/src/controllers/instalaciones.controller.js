const { sql, getPool } = require('../config/db');

async function getInstalacionesPorUsuario(req, res) {
  try {
    const pool = await getPool();
    const result = await pool.request()
      .input('id_usuario', sql.Int, req.params.id_usuario)
      .query(`
        SELECT i.id_instalacion, i.fecha_solicitada, i.hora_solicitada, i.direccion,
               i.estado, i.notas, pr.nombre AS producto, pe.id_pedido
        FROM Instalaciones i
        INNER JOIN Detalle_Pedido dp ON i.id_detalle = dp.id_detalle
        INNER JOIN Productos pr ON dp.id_producto = pr.id_producto
        INNER JOIN Pedidos pe ON dp.id_pedido = pe.id_pedido
        WHERE pe.id_usuario = @id_usuario
        ORDER BY i.fecha_solicitada;
      `);
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener las instalaciones', detalle: err.message });
  }
}

async function actualizarEstadoInstalacion(req, res) {
  const { estado } = req.body;
  const estadosValidos = ['Solicitada', 'Confirmada', 'Realizada', 'Cancelada'];
  if (!estado || !estadosValidos.includes(estado)) {
    return res.status(400).json({ error: `estado debe ser uno de: ${estadosValidos.join(', ')}` });
  }
  try {
    const pool = await getPool();
    const result = await pool.request()
      .input('id', sql.Int, req.params.id)
      .input('estado', sql.NVarChar, estado)
      .query(`
        UPDATE Instalaciones SET estado = @estado
        OUTPUT INSERTED.id_instalacion
        WHERE id_instalacion = @id;
      `);
    if (result.recordset.length === 0) {
      return res.status(404).json({ error: 'Instalación no encontrada' });
    }
    res.json({ id_instalacion: result.recordset[0].id_instalacion, estado });
  } catch (err) {
    res.status(500).json({ error: 'Error al actualizar la instalación', detalle: err.message });
  }
}

module.exports = { getInstalacionesPorUsuario, actualizarEstadoInstalacion };