const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET todos los préstamos
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT p.*, c.nombre as cliente_nombre FROM prestamos p LEFT JOIN clientes c ON p.id_cliente = c.id_cliente ORDER BY p.fecha DESC'
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET préstamos por cliente
router.get('/cliente/:id_cliente', async (req, res) => {
  try {
    const { id_cliente } = req.params;
    const result = await pool.query(
      'SELECT * FROM prestamos WHERE id_cliente = $1 ORDER BY fecha DESC',
      [id_cliente]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET préstamo por ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM prestamos WHERE id_prestamo = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Préstamo no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST crear préstamo
router.post('/', async (req, res) => {
  try {
    const { id_cliente, cliente, fecha, monto, interes, tipo, n_cuotas, total, cuota, ganancia, estado, notas } = req.body;

    if (!id_cliente || !fecha || !monto) {
      return res.status(400).json({ error: 'id_cliente, fecha y monto son requeridos' });
    }

    const result = await pool.query(
      'INSERT INTO prestamos (id_cliente, cliente, fecha, monto, interes, tipo, n_cuotas, total, cuota, ganancia, estado, notas) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12) RETURNING *',
      [id_cliente, cliente, fecha, monto, interes, tipo, n_cuotas, total, cuota, ganancia, estado, notas]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT actualizar préstamo
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { id_cliente, cliente, fecha, monto, interes, tipo, n_cuotas, total, cuota, ganancia, estado, notas } = req.body;

    const result = await pool.query(
      'UPDATE prestamos SET id_cliente = $1, cliente = $2, fecha = $3, monto = $4, interes = $5, tipo = $6, n_cuotas = $7, total = $8, cuota = $9, ganancia = $10, estado = $11, notas = $12, updated_at = CURRENT_TIMESTAMP WHERE id_prestamo = $13 RETURNING *',
      [id_cliente, cliente, fecha, monto, interes, tipo, n_cuotas, total, cuota, ganancia, estado, notas, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Préstamo no encontrado' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE préstamo
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM prestamos WHERE id_prestamo = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Préstamo no encontrado' });
    }
    res.json({ message: 'Préstamo eliminado', prestamo: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
