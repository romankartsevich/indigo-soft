import { ValidatorFn, Validators } from '@angular/forms';

export class UserValidators {
    static readonly MIN_NAME_LENGTH = 2;
    static readonly MAX_NAME_LENGTH = 120;
    static readonly name: ValidatorFn[] = [
        Validators.required,
        Validators.minLength(UserValidators.MIN_NAME_LENGTH),
        Validators.maxLength(UserValidators.MAX_NAME_LENGTH),
    ];

    static readonly MIN_AGE = 18;
    static readonly MAX_AGE = 120;
    static readonly age: ValidatorFn[] = [
        Validators.required,
        Validators.min(UserValidators.MIN_AGE),
        Validators.max(UserValidators.MAX_AGE),
    ];

    static readonly email: ValidatorFn[] = [Validators.required, Validators.email];

    static readonly role: ValidatorFn[] = [Validators.required];
}
