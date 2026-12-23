const { pool } = require('../db');

exports.getAllGroups = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT id, name, currency, created_at FROM groups ORDER BY id ASC'
        );
        res.status(200).json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
};