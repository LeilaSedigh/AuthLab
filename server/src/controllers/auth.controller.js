
import { pool } from '../config/database.js';
import argon2 from 'argon2';

export const register = async (req, res) => {
    try {
        const { fullName, email, password } = req.body;
        const passwordHash = await argon2.hash(password);
        const [result] = await pool.execute(
            `INSERT INTO users (full_name, email, password_hash)
             VALUES (?, ?, ?)`,
            [fullName, email, passwordHash]
        );

        return res.status(201).json({
            message: 'User registered successfully',
            user: {
                id: result.insertId,
                fullName,
                email,
            },
        });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                message: 'Email already exists',
            })
        }
        console.error('Registration error:', error);
        return res.status(500).json({
            message: 'Internal server error'
        })
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const [rows] = await pool.execute(
            `SELECT * FROM users WHERE email = ?`,
            [email]
        );
        if (rows.length === 0) {
            return res.status(401).json({
                message: 'Invalid email or password',
            })
        }
        const user = rows[0];
        const isPasswordValid = await argon2.verify(
            user.password_hash,
            password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: 'Invalid email or password',
            })
        }
        return res.status(200).json({
            message: 'Login successful',
            user: {
                id: user.id,
                fullName: user.full_name,
                email: user.email,
            },
        });

    } catch (error) {
        console.error('Login error:', error);

        return res.status(500).json({
            message: 'Internal server error',
        });
    }



}
