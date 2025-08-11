import express from 'express';
import authRouter from './auth';
import usersRouter from './users';
import projectsRouter from './projects';
import resourcesRouter from './resources';
import messagesRouter from './messages';
import notificationsRouter from './notifications';

const router = express.Router();

router.use('/auth', authRouter);
router.use('/users', usersRouter);
router.use('/projects', projectsRouter);
router.use('/resources', resourcesRouter);
router.use('/messages', messagesRouter);
router.use('/notifications', notificationsRouter);

export default router;