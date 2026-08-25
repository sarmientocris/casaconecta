const bcrypt = require('bcrypt');
const { sql, getPool } = require('../config/db');

const SALT_ROUNDS = 10;

async function registrarUsuario(req, res) {
  const { nombre, correo, contrasena, direccion, telefono } = req.body;
  if (!nombre || !correo || !contrasena) {
    return res.status(400).json({ error: 'nombre, correo y contraseña son obligatorios' });
  }
  try {
    const contrasena_hash = await bcrypt.hash(contrasena, SALT_ROUNDS);
    const pool = await getPool();
    const result = await pool.request()
      .input('nombre', sql.NVarChar, nombre)
      .input('correo', sql.NVarChar, correo)
      .input('contrasena_hash', sql.NVarChar, contrasena_hash)
      .input('direccion', sql.NVarChar, direccion || null)
      .input('telefono', sql.NVarChar, telefono || null)
      .query(`
        INSERT INTO Usuarios (nombre, correo, contrasena_hash, direccion, telefono)
        OUTPUT INSERTED.id_usuario
        VALUES (@nombre, @correo, @contrasena_hash, @direccion, @telefono);
      `);
    res.status(201).json({ id_usuario: result.recordset[0].id_usuario, nombre, correo });
  } catch (err) {
    if (err.number === 2627) {
      return res.status(409).json({ error: 'Ese correo ya está registrado' });
    }
    res.status(500).json({ error: 'Error al registrar el usuario', detalle: err.message });
  }
}

async function loginUsuario(req, res) {
  const { correo, contrasena } = req.body;
  if (!correo || !contrasena) {
    return res.status(400).json({ error: 'correo y contraseña son obligatorios' });
  }
  try {
    const pool = await getPool();
    const result = await pool.request()
      .input('correo', sql.NVarChar, correo)
      .query('SELECT * FROM Usuarios WHERE correo = @correo;');
    const usuario = result.recordset[0];
    if (!usuario) {
      return res.status(401).json({ error: 'Correo o contraseña incorrectos' });
    }
    const coincide = await bcrypt.compare(contrasena, usuario.contrasena_hash);
    if (!coincide) {
      return res.status(401).json({ error: 'Correo o contraseña incorrectos' });
    }
    delete usuario.contrasena_hash;
    res.json(usuario);
  } catch (err) {
    res.status(500).json({ error: 'Error al iniciar sesión', detalle: err.message });
  }
}

async function getUsuarioPorId(req, res) {
  try {
    const pool = await getPool();
    const result = await pool.request()
      .input('id', sql.Int, req.params.id)
      .query('SELECT id_usuario, nombre, correo, direccion, telefono, fecha_registro FROM Usuarios WHERE id_usuario = @id;');
    if (result.recordset.length === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    res.json(result.recordset[0]);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener el usuario', detalle: err.message });
  }
}

module.exports = { registrarUsuario, loginUsuario, getUsuarioPorId };