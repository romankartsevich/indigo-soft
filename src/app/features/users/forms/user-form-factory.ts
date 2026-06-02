import { FormBuilder } from '@angular/forms';
import { UserValidators } from './validators/user-validators';
import { UserFormGroup, UserFormValue, UserRole } from '../models';
import { inject, Injectable } from '@angular/core';

@Injectable()
export class UserFormFactory {
    readonly fb = inject(FormBuilder);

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
            role: UserRole.Worker,
        };
    }
}
