const { sql, getPool } = require('../config/db');

async function crearPedido(req, res) {
  const { id_usuario, productos } = req.body;
  if (!id_usuario || !Array.isArray(productos) || productos.length === 0) {
    return res.status(400).json({ error: 'id_usuario y al menos un producto son obligatorios' });
  }

  const pool = await getPool();
  const transaction = new sql.Transaction(pool);

  try {
    await transaction.begin();

    const total = productos.reduce((acc, p) => acc + p.cantidad * p.precio_unitario, 0);

    const pedidoResult = await new sql.Request(transaction)
      .input('id_usuario', sql.Int, id_usuario)
      .input('total', sql.Decimal(10, 2), total)
      .query(`
        INSERT INTO Pedidos (id_usuario, total, estado)
        OUTPUT INSERTED.id_pedido
        VALUES (@id_usuario, @total, 'Pendiente');
      `);

    const id_pedido = pedidoResult.recordset[0].id_pedido;

    for (const p of productos) {
      const detalleResult = await new sql.Request(transaction)
        .input('id_pedido', sql.Int, id_pedido)
        .input('id_producto', sql.Int, p.id_producto)
        .input('cantidad', sql.Int, p.cantidad)
        .input('precio_unitario', sql.Decimal(10, 2), p.precio_unitario)
        .input('requiere_instalacion', sql.Bit, !!p.requiere_instalacion)
        .query(`
          INSERT INTO Detalle_Pedido (id_pedido, id_producto, cantidad, precio_unitario, requiere_instalacion)
          OUTPUT INSERTED.id_detalle
          VALUES (@id_pedido, @id_producto, @cantidad, @precio_unitario, @requiere_instalacion);
        `);

      const id_detalle = detalleResult.recordset[0].id_detalle;

      await new sql.Request(transaction)
        .input('id_producto', sql.Int, p.id_producto)
        .input('cantidad', sql.Int, p.cantidad)
        .query('UPDATE Productos SET stock = stock - @cantidad WHERE id_producto = @id_producto;');

      if (p.requiere_instalacion && p.instalacion) {
        await new sql.Request(transaction)
          .input('id_detalle', sql.Int, id_detalle)
          .input('fecha_solicitada', sql.Date, p.instalacion.fecha_solicitada)
          .input('hora_solicitada', sql.VarChar, p.instalacion.hora_solicitada || null)
          .input('direccion', sql.NVarChar, p.instalacion.direccion)
          .input('notas', sql.NVarChar, p.instalacion.notas || null)
          .query(`
            INSERT INTO Instalaciones (id_detalle, fecha_solicitada, hora_solicitada, direccion, notas)
            VALUES (@id_detalle, @fecha_solicitada, @hora_solicitada, @direccion, @notas);
          `);
      }
    }

    await transaction.commit();
    res.status(201).json({ id_pedido, total });

  } catch (err) {
    await transaction.rollback();
    res.status(500).json({ error: 'Error al crear el pedido', detalle: err.message });
  }
}

async function getPedidosPorUsuario(req, res) {
  try {
    const pool = await getPool();
    const result = await pool.request()
      .input('id_usuario', sql.Int, req.params.id_usuario)
      .query(`
        SELECT id_pedido, fecha_pedido, estado, total
        FROM Pedidos
        WHERE id_usuario = @id_usuario
        ORDER BY fecha_pedido DESC;
      `);
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener los pedidos', detalle: err.message });
  }
}

async function getPedidoDetalle(req, res) {
  try {
    const pool = await getPool();
    const pedido = await pool.request()
      .input('id', sql.Int, req.params.id)
      .query('SELECT * FROM Pedidos WHERE id_pedido = @id;');
    if (pedido.recordset.length === 0) {
      return res.status(404).json({ error: 'Pedido no encontrado' });
    }
    const detalle = await pool.request()
      .input('id_pedido', sql.Int, req.params.id)
      .query(`
        SELECT dp.id_detalle, dp.id_producto, pr.nombre AS producto, dp.cantidad,
               dp.precio_unitario, dp.requiere_instalacion,
               i.id_instalacion, i.fecha_solicitada, i.estado AS estado_instalacion
        FROM Detalle_Pedido dp
        INNER JOIN Productos pr ON dp.id_producto = pr.id_producto
        LEFT JOIN Instalaciones i ON i.id_detalle = dp.id_detalle
        WHERE dp.id_pedido = @id_pedido;
      `);
    res.json({ ...pedido.recordset[0], productos: detalle.recordset });
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener el detalle del pedido', detalle: err.message });
  }
}

module.exports = { crearPedido, getPedidosPorUsuario, getPedidoDetalle };