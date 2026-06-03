import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { UserFormGroup, userRoleOptions } from '../../models';
import { SelectField, InputField } from '../../../../shared';
import { ReactiveFormsModule } from '@angular/forms';
import { USER_VALIDATION_MESSAGES } from '../../forms/user-validation-messages';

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
