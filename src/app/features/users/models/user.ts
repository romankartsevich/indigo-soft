import { UserRole, userRoleLabels } from "./user-roles";

// get model from DummyJSON
export interface UserDTO {
    id: string;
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
    roleLabel: typeof userRoleLabels[keyof typeof userRoleLabels];
}

export type Users = Array<User>;
export type UsersDTO = Array<UserDTO>;
