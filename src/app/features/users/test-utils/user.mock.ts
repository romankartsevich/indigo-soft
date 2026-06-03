import { User, UserRole } from '../types';
import { userRoleLabels } from '../constants';

export function createMockUser(overrides?: Partial<User>): User {
    return {
        id: '1',
        name: 'Test User',
        email: 'test@example.com',
        age: 25,
        role: UserRole.User,
        roleLabel: userRoleLabels[UserRole.User],
        ...overrides,
    };
}
