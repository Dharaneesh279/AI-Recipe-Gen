import Users from '../models/user.js';
import UserPreference from '../models/userPreference.js';
import jwt from 'jsonwebtoken';

const generateToken =(user) => {
    return jwt.sign(
        {id:user.id,email:user.email},
        process.env.JWT_SECRET,
        {expiresIn: '30d'}
    );
};

