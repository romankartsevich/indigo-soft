import { UserValidators } from './validators/user-validators';
import { UserFormValue } from '../models';

export const USER_VALIDATION_MESSAGES: Record<keyof UserFormValue, Record<string, string>> = {
    name: {
        required: 'Name field is required',
        minlength: `Name length should be greater than ${UserValidators.MIN_NAME_LENGTH}`,
        maxlength: `Name length should be less than ${UserValidators.MAX_NAME_LENGTH}`,
    },
    age: {
        required: 'Age field is required',
        min: `Age should be greater than ${UserValidators.MIN_AGE}`,
        max: `Age should be less than ${UserValidators.MAX_AGE}`,
    },
    email: {
        required: 'Email field is required',
        email: `Incorrect email format`,
    },
    role: {
        required: 'Role field is required',
    },
};
