import { ChangeDetectionStrategy, Component, model } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { distinctUntilChanged } from 'rxjs';
import { Dropdown } from '../../../shared';
import { User, userRoleOptions } from '../models';

@Component({
    selector: 'app-user-role-filter',
    imports: [FormsModule, ReactiveFormsModule, Dropdown],
    templateUrl: './user-role-filter.component.html',
    styleUrl: './user-role-filter.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserRoleFilter {
    role = model.required<User['role'] | null>();

    protected readonly userRoleOptions = [...userRoleOptions];
    protected readonly control = new FormControl<User['role'] | null>(null);

    constructor() {
        this.control.valueChanges
            .pipe(distinctUntilChanged())
            .subscribe((filterValue) => this.role.set(filterValue));
    }
}
