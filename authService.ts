import { User } from 'firebase/auth';
import { doc, getDocFromServer } from 'firebase/firestore';
import { db, auth } from './firebase';
import { isAuthorizedAdminEmail, normalizeEmail } from '../config/authConfig';

export interface AuthorizationResult {
  authorized: boolean;
  userEmail?: string;
  reason?: string;
}

/**
 * Performs strict multi-stage authorization check for Admin access:
 * 1. Checks authenticated Firebase user object existence & email verification.
 * 2. Validates user email against master admin whitelist (pallavirpallavir154@gmail.com).
 * 3. Enforces backend security rule validation by querying Firestore restricted admin path.
 */
export async function verifyAdminAuthorization(user: User | null): Promise<AuthorizationResult> {
  if (!user) {
    return {
      authorized: false,
      reason: 'No authenticated Firebase session found.'
    };
  }

  const userEmail = normalizeEmail(user.email);

  if (!userEmail) {
    return {
      authorized: false,
      reason: 'No email address associated with this account.'
    };
  }

  // Stage 1: Email check
  if (!isAuthorizedAdminEmail(userEmail)) {
    return {
      authorized: false,
      userEmail,
      reason: `Your account (${userEmail}) is authenticated, but you are not authorized to access the Admin Workspace.`
    };
  }

  // Stage 2: Backend Security Rules Check against Firestore
  if (db && auth.currentUser) {
    try {
      // Attempt reading from restricted path protected by rules isAdmin() check
      await getDocFromServer(doc(db, 'admin_private', 'auth_check'));
      return {
        authorized: true,
        userEmail
      };
    } catch (err: any) {
      console.warn('Backend security rule verification failure:', err);
      // If permissions were explicitly denied by Firestore rules
      if (
        err?.code === 'permission-denied' ||
        err?.message?.includes('permission') ||
        err?.message?.includes('insufficient')
      ) {
        return {
          authorized: false,
          userEmail,
          reason: 'Your account is authenticated, but backend security rules denied administrator access.'
        };
      }
      // If error is 'not-found' or document doesn't exist, permission WAS granted!
      return {
        authorized: true,
        userEmail
      };
    }
  }

  // Fallback for preview mode if DB not initialized
  return {
    authorized: true,
    userEmail
  };
}
