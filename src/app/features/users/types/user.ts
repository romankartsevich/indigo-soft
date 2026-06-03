import { UserRole } from './user-roles';
import { type UserRoleLabel } from '../constants';

// took model from DummyJSON
export interface UserDTO {
    id: number;
    firstName: string;
    lastName: string;
    age: number;
    email: string;
    role: string;
}

export type UserDTOUpdate = Partial<UserDTO>;

export interface User {
    id: string;
    name: string;
    email: string;
    age: number;
    role: UserRole;
    roleLabel: UserRoleLabel;
}

export type Users = Array<User>;
export type UsersDTO = Array<UserDTO>;
