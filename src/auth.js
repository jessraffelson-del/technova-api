import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET || 'technova-secret-key';

export const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, username: user.username },
    SECRET,
    { expiresIn: '24h' }
  );
};

export const verifyToken = (token) => {
  try {
    return jwt.verify(token, SECRET);
  } catch {
    return null;
  }
};