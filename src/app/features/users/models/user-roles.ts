export enum UserRole {
    Admin,
    Moderator,
    User,
}

export const userRoleLabels = {
    [UserRole.Admin]: 'Admin',
    [UserRole.Moderator]: 'Moderator',
    [UserRole.User]: 'User',
} as const;

export const userRoleOptions: { value: UserRole; label: string }[] = [
    { value: UserRole.Moderator, label: userRoleLabels[UserRole.Moderator] },
    { value: UserRole.Admin, label: userRoleLabels[UserRole.Admin] },
    { value: UserRole.User, label: userRoleLabels[UserRole.User] },
] as const;
