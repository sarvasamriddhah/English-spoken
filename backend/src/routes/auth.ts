import { Router, Request, Response } from 'express';
import { AuthService } from '@services/auth';
import { AppError } from '@middleware/errorHandler';

const router = Router();
const authService = new AuthService();

// Register
router.post('/register', async (req: Request, res: Response) => {
  const { email, password, name, proficiencyLevel } = req.body;

  const user = await authService.register({
    email,
    password,
    name,
    proficiencyLevel,
  });

  res.status(201).json({
    success: true,
    data: user,
    message: 'User registered successfully',
  });
});

// Login
router.post('/login', async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const result = await authService.login(email, password);

  res.json({
    success: true,
    data: result,
    message: 'Login successful',
  });
});

// Refresh token
router.post('/refresh', async (req: Request, res: Response) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    throw new AppError('Refresh token required', 400, 'VALIDATION_ERROR');
  }

  const result = await authService.refreshToken(refreshToken);

  res.json({
    success: true,
    data: result,
    message: 'Token refreshed',
  });
});

export default router;
