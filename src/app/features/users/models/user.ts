import { UserRole, userRoleLabels } from "./user-roles";

export interface UserDTO {
    id: string;
    name: string;
    email: string;
    age: number;
    role: UserRole;
}

export interface User extends UserDTO {
    roleLabel: typeof userRoleLabels[keyof typeof userRoleLabels]
}

export type Users = Array<User>;
export type UsersDTO = Array<UserDTO>;
