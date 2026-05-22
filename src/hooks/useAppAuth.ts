import { useUser, useAuth, useClerk } from '@clerk/clerk-react';
import { useState, useEffect, useCallback } from 'react';
import type { User } from '../types';
import { currentUser as defaultMockUser } from '../utils/mockData';

// Determine if Clerk publishable key is present
export const IS_CLERK_ACTIVE = !!import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

export interface AppAuthResult {
  isClerkActive: boolean;
  isSignedIn: boolean;
  isLoaded: boolean;
  user: User | null;
  signOut: () => Promise<void>;
  signInWithMock: (email: string) => void;
  signUpWithMock: (name: string, email: string) => void;
}

export function useAppAuth(): AppAuthResult {
  // ── Mock Auth State (used when Clerk is inactive) ──────────────────
  const [mockSignedIn, setMockSignedIn] = useState<boolean>(() => {
    if (IS_CLERK_ACTIVE) return false;
    return window.localStorage.getItem('interfie_mock_signed_in') === 'true';
  });

  const [mockUser, setMockUser] = useState<User | null>(() => {
    if (IS_CLERK_ACTIVE) return null;
    const stored = window.localStorage.getItem('interfie_mock_user');
    if (stored) {
      try {
        return JSON.parse(stored) as User;
      } catch {
        return defaultMockUser;
      }
    }
    return defaultMockUser;
  });

  // Keep localStorage in sync with mock signed in state
  useEffect(() => {
    if (!IS_CLERK_ACTIVE) {
      window.localStorage.setItem('interfie_mock_signed_in', mockSignedIn ? 'true' : 'false');
      if (mockUser) {
        window.localStorage.setItem('interfie_mock_user', JSON.stringify(mockUser));
      } else {
        window.localStorage.removeItem('interfie_mock_user');
      }
    }
  }, [mockSignedIn, mockUser]);

  const signInWithMock = useCallback((email: string) => {
    setMockUser({
      ...defaultMockUser,
      email,
      name: email.split('@')[0].split('.').map(n => n.charAt(0).toUpperCase() + n.slice(1)).join(' '),
      avatar: `https://api.dicebear.com/9.x/notionists/svg?seed=${email}`,
    });
    setMockSignedIn(true);
  }, []);

  const signUpWithMock = useCallback((name: string, email: string) => {
    setMockUser({
      ...defaultMockUser,
      id: `usr_${Math.random().toString(36).substr(2, 9)}`,
      name,
      email,
      avatar: `https://api.dicebear.com/9.x/notionists/svg?seed=${name}`,
      joinedAt: new Date().toISOString(),
    });
    setMockSignedIn(true);
  }, []);

  // ── Route to appropriate Flow ──────────────────────────────────────
  if (!IS_CLERK_ACTIVE) {
    return {
      isClerkActive: false,
      isSignedIn: mockSignedIn,
      isLoaded: true,
      user: mockSignedIn ? mockUser : null,
      signOut: async () => {
        setMockSignedIn(false);
        setMockUser(null);
        window.localStorage.removeItem('interfie_mock_signed_in');
        window.localStorage.removeItem('interfie_mock_user');
      },
      signInWithMock,
      signUpWithMock,
    };
  }

  // ── Clerk Flow (only run when Clerk is active) ─────────────────────
  // We execute these hooks conditionally, but because IS_CLERK_ACTIVE is a static
  // constant during runtime, the call order of hooks is guaranteed to be stable.
  const { isLoaded: clerkIsLoaded, userId } = useAuth();
  const { user: clerkUser } = useUser();
  const { signOut: clerkSignOut } = useClerk();

  let mappedUser: User | null = null;
  if (clerkUser) {
    const primaryEmail = clerkUser.primaryEmailAddress?.emailAddress || '';
    const name = clerkUser.fullName || clerkUser.username || primaryEmail.split('@')[0];
    
    // Extract metadata values if they exist, or supply premium defaults
    const metadata = clerkUser.publicMetadata || {};
    const role = (metadata.role as 'user' | 'admin') || 'user';
    const plan = (metadata.plan as 'free' | 'pro' | 'premium') || 'pro';

    mappedUser = {
      id: clerkUser.id,
      name,
      email: primaryEmail,
      avatar: clerkUser.imageUrl,
      role,
      plan,
      joinedAt: clerkUser.createdAt ? clerkUser.createdAt.toISOString() : new Date().toISOString(),
    };
  }

  return {
    isClerkActive: true,
    isSignedIn: !!userId,
    isLoaded: clerkIsLoaded,
    user: mappedUser,
    signOut: async () => {
      await clerkSignOut();
    },
    signInWithMock: () => {},
    signUpWithMock: () => {},
  };
}

export default useAppAuth;
