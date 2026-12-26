const { pool } = require('../db');

const parseId = (raw) => {
    if (!/^\d+$/.test(raw)) return null;
    const num = Number(raw);
    return Number.isSafeInteger(num) && num > 0 && num <= 2147483647 ? num : null;
};

const parseExpenseBody = (body) => {
    const { title, amount, paid_by, group_id } = body || {};
    const numericAmount =
        typeof amount === 'number' || typeof amount === 'string'
            ? (amount === '' ? NaN : Number(amount))
            : NaN;
    const numericGroupId =
        typeof group_id === 'number' || typeof group_id === 'string'
            ? (group_id === '' ? NaN : Number(group_id))
            : NaN;

    if (
        typeof title !== 'string' ||
        !title.trim() ||
        title.trim().length > 150 ||
        typeof paid_by !== 'string' ||
        !paid_by.trim() ||
        paid_by.trim().length > 100 ||
        !Number.isFinite(numericAmount) ||
        numericAmount < 0.01 ||
        numericAmount > 99999999.99 ||
        !Number.isInteger(numericGroupId) ||
        numericGroupId <= 0 ||
        numericGroupId > 2147483647
    ) {
        return null;
    }

    return {
        title: title.trim(),
        amount: numericAmount,
        paid_by: paid_by.trim(),
        group_id: numericGroupId,
    };
};

exports.getAllExpenses = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT e.id, e.title, e.amount, e.paid_by, e.group_id, g.name AS group_name, e.created_at
       FROM expenses e
       JOIN groups g ON e.group_id = g.id
       ORDER BY e.id ASC`
        );
        res.status(200).json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
};

exports.getExpenseById = async (req, res) => {
    const id = parseId(req.params.id);
    if (!id) {
        return res.status(400).json({ error: 'Invalid id' });
    }

    try {
        const result = await pool.query(
            `SELECT e.id, e.title, e.amount, e.paid_by, e.group_id, g.name AS group_name, e.created_at
       FROM expenses e
       JOIN groups g ON e.group_id = g.id
       WHERE e.id = $1`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Expense not found' });
        }

        res.status(200).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
};

exports.createExpense = async (req, res) => {
    const data = parseExpenseBody(req.body);
    if (!data) {
        return res.status(400).json({
            error: 'Fields title, amount (> 0), paid_by, and group_id (positive integer) are required',
        });
    }

    try {
        const result = await pool.query(
            `INSERT INTO expenses (title, amount, paid_by, group_id)
       VALUES ($1, $2, $3, $4)
       RETURNING id, title, amount, paid_by, group_id, created_at`,
            [data.title, data.amount, data.paid_by, data.group_id]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        if (err.code === '23503') {
            return res.status(400).json({ error: 'Invalid group_id: group does not exist' });
        }
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
};

exports.updateExpense = async (req, res) => {
    const id = parseId(req.params.id);
    if (!id) {
        return res.status(400).json({ error: 'Invalid id' });
    }

    const data = parseExpenseBody(req.body);
    if (!data) {
        return res.status(400).json({
            error: 'Fields title, amount (> 0), paid_by, and group_id (positive integer) are required',
        });
    }

    try {
        const result = await pool.query(
            `UPDATE expenses
       SET title = $1, amount = $2, paid_by = $3, group_id = $4
       WHERE id = $5
       RETURNING id, title, amount, paid_by, group_id, created_at`,
            [data.title, data.amount, data.paid_by, data.group_id, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Expense not found' });
        }

        res.status(200).json(result.rows[0]);
    } catch (err) {
        if (err.code === '23503') {
            return res.status(400).json({ error: 'Invalid group_id: group does not exist' });
        }
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
};

exports.deleteExpense = async (req, res) => {
    const id = parseId(req.params.id);
    if (!id) {
        return res.status(400).json({ error: 'Invalid id' });
    }

    try {
        const result = await pool.query(
            `DELETE FROM expenses
       WHERE id = $1
       RETURNING id, title, amount, paid_by, group_id, created_at`,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Expense not found' });
        }

        res.status(200).json({ message: 'Expense deleted', expense: result.rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
};