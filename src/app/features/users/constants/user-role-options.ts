import { SelectOption } from '../../../shared';
import { UserRole } from '../types';
import { userRoleLabels } from './user-role-labels';

export const userRoleOptions: SelectOption<UserRole>[] = [
    { value: UserRole.Moderator, label: userRoleLabels[UserRole.Moderator] },
    { value: UserRole.Admin, label: userRoleLabels[UserRole.Admin] },
    { value: UserRole.User, label: userRoleLabels[UserRole.User] },
] as const;
