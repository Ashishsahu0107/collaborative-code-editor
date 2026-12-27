/**
 * Membership routes.
 */

import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate.js';
import * as membershipController from './membership.controller.js';

const router = Router();

// Project member management routes
router.get('/projects/:projectId/members', authenticate, membershipController.listMembers);
router.patch('/projects/:projectId/members/:memberId', authenticate, membershipController.updateMemberRole);
router.delete('/projects/:projectId/members/:memberId', authenticate, membershipController.removeMember);

export default router;
