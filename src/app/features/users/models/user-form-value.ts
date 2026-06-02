import { FormGroup } from '@angular/forms';
import { UserRole } from './user-roles';
import { ControlsOf } from '../../../shared';

export interface UserFormValue {
    name: string;
    email: string;
    age: number;
    role: UserRole;
}

export type UserFormGroup = FormGroup<ControlsOf<UserFormValue>>;
