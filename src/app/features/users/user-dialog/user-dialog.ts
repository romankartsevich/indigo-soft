import { ChangeDetectionStrategy, Component, DestroyRef, inject, OnInit } from '@angular/core';
import {
    MAT_DIALOG_DATA,
    MatDialogActions,
    MatDialogClose,
    MatDialogContent,
    MatDialogRef,
    MatDialogTitle,
} from '@angular/material/dialog';
import { UserForm } from '../user-form/user-form';
import { User, UserFormGroup, UserFormValue } from '../models';
import { UserFormFactory } from '../forms/user-form-factory';
import { UsersFacadeService } from '../services';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
    selector: 'app-user-dialog',
    imports: [MatDialogContent, MatDialogActions, MatDialogClose, UserForm, MatDialogTitle],
    providers: [UserFormFactory],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './user-dialog.html',
    styleUrl: './user-dialog.scss',
})
export class UserDialog implements OnInit {
    protected form!: UserFormGroup;

    protected readonly user = inject<User>(MAT_DIALOG_DATA);

    protected readonly usersFacadeService = inject(UsersFacadeService);

    private readonly destroyRef = inject(DestroyRef);
    private readonly matDialogRef = inject(MatDialogRef);
    private readonly userFormFactory = inject(UserFormFactory);

    ngOnInit() {
        this.createForm(this.user);
    }

    protected submit(): void {
        this.form.markAllAsTouched();

        if (this.form.valid) {
            this.updateUser(this.form.getRawValue());
        }
    }

    protected reset(): void {
        this.form.reset();
    }

    private updateUser(userFormValue: UserFormValue): void {
        this.usersFacadeService
            .updateUser(this.user.id, userFormValue)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe(() => this.closeDialog());
    }

    private createForm(user: User): void {
        this.form = this.userFormFactory.createUserForm(user);
    }

    private closeDialog(): void {
        this.matDialogRef.close();
    }
}
