/**
 * User extensions - Additional fields without touching auth logic
 * Import this alongside User from auth-store
 */

import type { Booking, FamilyMember, KYC, Voucher } from './types';

/**
 * Extended User type with additional fields
 * Use this for features beyond auth
 */
export interface ExtendedUser {
  id: string;
  username: string;
  email: string;
  pin: string;
  avatar?: string;
  verified?: boolean;
  bookings?: Booking[];
  fullName?: string;
  phone?: string;
  // New fields
  familyMembers?: FamilyMember[];
  kyc?: KYC;
  vouchers?: Voucher[];
  spentTotal?: number;
  interactionPoints?: number;
  birthDate?: string;
}

/**
 * Helper to convert User to ExtendedUser
 */
export function toExtendedUser(user: any): ExtendedUser {
  return {
    ...user,
    familyMembers: user.familyMembers || [],
    kyc: user.kyc || undefined,
    vouchers: user.vouchers || [],
    spentTotal: user.spentTotal || 0,
    interactionPoints: user.interactionPoints || 0,
    birthDate: user.birthDate || undefined,
  };
}

/**
 * Update extended user fields in localStorage
 */
export function updateExtendedUserFields(userId: string, updates: Partial<ExtendedUser>): void {
  if (typeof window === 'undefined') return;
  
  const usersData = localStorage.getItem('vst_users');
  if (!usersData) return;
  
  try {
    const users = JSON.parse(usersData);
    const userIndex = users.findIndex((u: any) => u.id === userId);
    
    if (userIndex !== -1) {
      users[userIndex] = { ...users[userIndex], ...updates };
      localStorage.setItem('vst_users', JSON.stringify(users));
      
      // Update current user if it's the same
      const currentUserData = localStorage.getItem('vst_current_user');
      if (currentUserData) {
        const currentUser = JSON.parse(currentUserData);
        if (currentUser.id === userId) {
          localStorage.setItem('vst_current_user', JSON.stringify({ ...currentUser, ...updates }));
        }
      }
    }
  } catch (e) {
    console.error('Failed to update extended user fields', e);
  }
}

/**
 * Get extended user by ID
 */
export function getExtendedUser(userId: string): ExtendedUser | null {
  if (typeof window === 'undefined') return null;
  
  const usersData = localStorage.getItem('vst_users');
  if (!usersData) return null;
  
  try {
    const users = JSON.parse(usersData);
    const user = users.find((u: any) => u.id === userId);
    return user ? toExtendedUser(user) : null;
  } catch (e) {
    console.error('Failed to get extended user', e);
    return null;
  }
}

