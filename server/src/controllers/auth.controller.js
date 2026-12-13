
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
        req.session.regenerate((err) => {
            if (err) {
                return res.status(500).json({
                    message: 'Session creation failed',
                });
            }

            req.session.userId = user.id;

            req.session.save((err) => {
                if (err) {
                    return res.status(500).json({
                        message: 'Session save failed',
                    });
                }

                return res.status(200).json({
                    message: 'Login successful',
                    user: {
                        id: user.id,
                        fullName: user.full_name,
                        email: user.email,
                    },
                });
            });
        });

    } catch (error) {
        console.error('Login error:', error);

        return res.status(500).json({
            message: 'Internal server error',
        });
    }
}

export const getMe = async (req, res) => {
    try {
        const userId = req.session.userId;

        if (!userId) {
            return res.status(401).json({
                message: 'Not authenticated',
            });
        }

        const [rows] = await pool.execute(
            `SELECT id, full_name, email FROM users WHERE id = ?`,
            [userId]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                message: 'User not found',
            });
        }

        const user = rows[0];

        return res.status(200).json({
            user: {
                id: user.id,
                fullName: user.full_name,
                email: user.email,
            },
        });
    } catch (error) {
        console.error('Get user error:', error);

        return res.status(500).json({
            message: 'Internal server error',
        });
    }
};
export const logout = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({
                message: 'Logout failed',
            });
        }

        res.clearCookie('connect.sid');

        return res.status(200).json({
            message: 'Logout successful',
        });
    });
};