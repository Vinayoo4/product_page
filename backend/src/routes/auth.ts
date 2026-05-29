import { Router, Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { hashPassword, verifyPassword, generateToken, verifyToken } from '../auth/auth';
import { readJson, writeJson } from '../storage/jsonStore';
import { User } from '../../../shared/types/user';

const router = Router();
const USERS_FILE = 'users/users.json';

interface AuthRequest extends Request {
  user?: User;
}

export const authenticateToken = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }

  try {
    const payload = verifyToken(token);
    const users = await readJson<User[]>(USERS_FILE, []);
    const user = users.find(u => u.id === payload.userId);

    if (!user) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    req.user = user;
    next();
  } catch (err) {
    res.status(403).json({ error: 'Forbidden' });
  }
};

router.post('/register', async (req: Request, res: Response): Promise<void> => {
  const { username, password } = req.body;
  if (!username || !password) {
    res.status(400).json({ error: 'Username and password required' });
    return;
  }

  const users = await readJson<User[]>(USERS_FILE, []);
  if (users.find(u => u.username === username)) {
    res.status(400).json({ error: 'User already exists' });
    return;
  }

  const password_hash = await hashPassword(password);
  const newUser: User = {
    id: `usr_${uuidv4()}`,
    username,
    password_hash,
    created_at: Date.now(),
    preferences: {
      active_themes: ['motivation'],
      delivery_time_target: '08:00'
    }
  };

  users.push(newUser);
  await writeJson(USERS_FILE, users);

  const token = generateToken(newUser.id);
  res.json({ token, user: { id: newUser.id, username: newUser.username, preferences: newUser.preferences } });
});

router.post('/login', async (req: Request, res: Response): Promise<void> => {
  const { username, password } = req.body;

  if (!username || !password) {
    res.status(400).json({ error: 'Username and password required' });
    return;
  }

  const users = await readJson<User[]>(USERS_FILE, []);
  const user = users.find(u => u.username === username);

  if (!user || !(await verifyPassword(password, user.password_hash))) {
    res.status(401).json({ error: 'Invalid credentials' });
    return;
  }

  const token = generateToken(user.id);
  res.json({ token, user: { id: user.id, username: user.username, preferences: user.preferences } });
});

router.get('/me', authenticateToken, (req: AuthRequest, res: Response) => {
  if (req.user) {
    res.json({ user: { id: req.user.id, username: req.user.username, preferences: req.user.preferences } });
  } else {
    res.status(401).json({ error: 'Unauthorized' });
  }
});

export default router;
