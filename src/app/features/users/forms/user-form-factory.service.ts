import { FormBuilder } from '@angular/forms';
import { UserValidators } from './validators/user-validators';
import { UserFormGroup, UserFormValue, UserRole } from '../types';
import { inject, Injectable } from '@angular/core';
import { isSameObjectsValue } from '../../../shared';

@Injectable()
export class UserFormFactoryService {
    private readonly fb = inject(FormBuilder);
    private readonly formKeys: Array<keyof UserFormValue> = ['name', 'email', 'age', 'role'];

    createUserForm(initial?: UserFormValue): UserFormGroup {
        const value = initial ?? this.createEmptyUser();

        return this.fb.nonNullable.group({
            name: this.fb.nonNullable.control(value.name, { validators: UserValidators.name }),
            email: this.fb.nonNullable.control(value.email, { validators: UserValidators.email }),
            age: this.fb.nonNullable.control(value.age, { validators: UserValidators.age }),
            role: this.fb.nonNullable.control(value.role, { validators: UserValidators.role }),
        });
    }

    createEmptyUser(): UserFormValue {
        return {
            name: '',
            email: '',
            age: UserValidators.MIN_AGE,
            role: UserRole.User,
        };
    }

    hasChanges(before: UserFormValue, after: UserFormValue): boolean {
        return !isSameObjectsValue(this.formKeys, before, after);
    }
}
