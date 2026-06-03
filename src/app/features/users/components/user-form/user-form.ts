import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { UserFormGroup } from '../../types';
import { InputField, SelectField } from '../../../../shared';
import { ReactiveFormsModule } from '@angular/forms';
import { USER_VALIDATION_MESSAGES } from '../../forms/user-validation-messages';
import { userRoleOptions } from '../../constants';

@Component({
    selector: 'app-user-form',
    imports: [SelectField, InputField, ReactiveFormsModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './user-form.html',
    styleUrl: './user-form.scss',
})
export class UserForm {
    readonly form = input.required<UserFormGroup>();
    readonly submit = output<void>();

    protected userErrorMessages = USER_VALIDATION_MESSAGES;

    protected readonly userRoleOptions = userRoleOptions;
}
