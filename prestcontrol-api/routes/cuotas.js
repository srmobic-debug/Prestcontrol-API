const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET todas las cuotas
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT c.*, p.id_cliente, cl.nombre as cliente_nombre FROM cuotas c LEFT JOIN prestamos p ON c.id_prestamo = p.id_prestamo LEFT JOIN clientes cl ON p.id_cliente = cl.id_cliente ORDER BY c.fecha_vencimiento DESC'
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET cuotas por préstamo
router.get('/prestamo/:id_prestamo', async (req, res) => {
  try {
    const { id_prestamo } = req.params;
    const result = await pool.query(
      'SELECT * FROM cuotas WHERE id_prestamo = $1 ORDER BY numero ASC',
      [id_prestamo]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET cuotas pendientes
router.get('/estado/pendiente', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM cuotas WHERE estado IN (\'Pendiente\', \'Vencida\') ORDER BY fecha_vencimiento ASC'
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET cuota por ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM cuotas WHERE id_cuota = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Cuota no encontrada' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST crear cuota
router.post('/', async (req, res) => {
  try {
    const { id_prestamo, cliente, numero, fecha_vencimiento, monto, estado, fecha_pago, metodo_pago, notas } = req.body;

    if (!id_prestamo || !numero || !monto) {
      return res.status(400).json({ error: 'id_prestamo, numero y monto son requeridos' });
    }

    const result = await pool.query(
      'INSERT INTO cuotas (id_prestamo, cliente, numero, fecha_vencimiento, monto, estado, fecha_pago, metodo_pago, notas) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *',
      [id_prestamo, cliente, numero, fecha_vencimiento, monto, estado, fecha_pago, metodo_pago, notas]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT actualizar cuota
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { id_prestamo, cliente, numero, fecha_vencimiento, monto, estado, fecha_pago, metodo_pago, notas } = req.body;

    const result = await pool.query(
      'UPDATE cuotas SET id_prestamo = $1, cliente = $2, numero = $3, fecha_vencimiento = $4, monto = $5, estado = $6, fecha_pago = $7, metodo_pago = $8, notas = $9, updated_at = CURRENT_TIMESTAMP WHERE id_cuota = $10 RETURNING *',
      [id_prestamo, cliente, numero, fecha_vencimiento, monto, estado, fecha_pago, metodo_pago, notas, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Cuota no encontrada' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE cuota
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM cuotas WHERE id_cuota = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Cuota no encontrada' });
    }
    res.json({ message: 'Cuota eliminada', cuota: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
