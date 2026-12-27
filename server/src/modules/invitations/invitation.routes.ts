/**
 * Invitation routes.
 */

import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate.js';
import * as invitationController from './invitation.controller.js';

const router = Router();

// Project-specific invitation routes
router.post('/projects/:projectId/invitations', authenticate, invitationController.createInvitation);
router.get('/projects/:projectId/invitations', authenticate, invitationController.listInvitations);

// User-specific invitation routes
router.get('/invitations/pending', authenticate, invitationController.listPendingInvitations);
router.post('/invitations/:invitationId/accept', authenticate, invitationController.acceptInvitation);
router.post('/invitations/:invitationId/decline', authenticate, invitationController.declineInvitation);
router.post('/invitations/:invitationId/revoke', authenticate, invitationController.revokeInvitation);

export default router;
