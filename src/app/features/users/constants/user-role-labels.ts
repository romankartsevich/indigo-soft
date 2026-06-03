import { UserRole } from '../types';

export type UserRoleLabel = (typeof userRoleLabels)[keyof typeof userRoleLabels];

export const userRoleLabels = {
    [UserRole.Admin]: 'Admin',
    [UserRole.Moderator]: 'Moderator',
    [UserRole.User]: 'User',
} as const;
