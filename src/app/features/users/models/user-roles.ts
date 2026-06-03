export enum UserRole {
    Admin,
    Moderator,
    Customer,
    Worker
}

export const userRoleLabels = {
    [UserRole.Admin]: "Admin",
    [UserRole.Moderator]: "Moderator",
    [UserRole.Customer]: "Customer",
    [UserRole.Worker]: "Worker"
} as const;

export const userRoleOptions: { value: UserRole, label: string }[] = [
    { value: UserRole.Worker, label: userRoleLabels[UserRole.Worker] },
    { value: UserRole.Customer, label: userRoleLabels[UserRole.Customer] },
    { value: UserRole.Moderator, label: userRoleLabels[UserRole.Moderator] },
    { value: UserRole.Admin, label: userRoleLabels[UserRole.Admin] },
] as const;