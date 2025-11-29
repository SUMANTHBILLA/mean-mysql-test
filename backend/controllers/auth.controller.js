const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1h';
const BCRYPT_SALT_ROUNDS = parseInt(process.env.BCRYPT_SALT_ROUNDS || '10', 10);




async function register(req, res) {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
        return res.status(400).json({ message: 'Username, email, and password required' });
    }

    try {
        const exists = await User.findOne({ where: { username } });
        if (exists) return res.status(409).json({ message: 'Username already taken' });

        // Check email too
        const emailExists = await User.findOne({ where: { email } });
        if (emailExists) return res.status(409).json({ message: 'Email already registered' });

        const hash = await bcrypt.hash(password, parseInt(process.env.BCRYPT_SALT_ROUNDS || '10'));

        const user = await User.create({ username, email, password: hash });
        return res.status(201).json({ id: user.id, username: user.username, email: user.email });
    } catch (err) {
        console.error('Register error', err);
        return res.status(500).json({ message: 'Server error' });
    }
}


async function login(req, res) {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: 'username and password required' });

    try {
        const user = await User.findOne({ where: { username } });
        if (!user) return res.status(401).json({ message: 'Invalid credentials' });

        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(401).json({ message: 'Invalid credentials' });

        const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
        return res.json({ token });
    } catch (err) {
        console.error('Login error', err);
        return res.status(500).json({ message: 'Server error' });
    }
}

module.exports = { register, login };