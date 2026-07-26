import { Router, Request, Response } from 'express';
import { AuthRequest } from '@middleware/auth';
import { UserService } from '@services/user';

const router = Router();
const userService = new UserService();

// Get profile
router.get('/me', async (req: AuthRequest, res: Response) => {
  const user = await userService.getUserProfile(req.user!.id);

  res.json({
    success: true,
    data: user,
  });
});

// Update profile
router.put('/me', async (req: AuthRequest, res: Response) => {
  const user = await userService.updateProfile(req.user!.id, req.body);

  res.json({
    success: true,
    data: user,
    message: 'Profile updated',
  });
});

// Get user by ID
router.get('/:userId', async (req: Request, res: Response) => {
  const user = await userService.getUserById(req.params.userId);

  res.json({
    success: true,
    data: user,
  });
});

export default router;
