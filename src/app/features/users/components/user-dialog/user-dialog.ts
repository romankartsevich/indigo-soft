import {
    ChangeDetectionStrategy,
    Component,
    DestroyRef,
    inject,
    signal,
    Signal,
} from '@angular/core';
import {
    MAT_DIALOG_DATA,
    MatDialog,
    MatDialogActions,
    MatDialogContent,
    MatDialogRef,
    MatDialogTitle,
} from '@angular/material/dialog';
import { UserForm } from '../user-form/user-form';
import { User, UserFormGroup, UserFormValue } from '../../types';
import { UserFormFactoryService } from '../../forms/user-form-factory.service';
import { UsersFacadeService } from '../../services';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { filter, map, Observable } from 'rxjs';
import { DialogWarning } from '../../../../shared';

@Component({
    selector: 'app-user-dialog',
    imports: [MatDialogContent, MatDialogActions, UserForm, MatDialogTitle],
    providers: [UserFormFactoryService],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './user-dialog.html',
    styleUrl: './user-dialog.scss',
})
export class UserDialog {
    protected form!: UserFormGroup;

    protected readonly user = inject<User>(MAT_DIALOG_DATA);
    protected readonly updating: Signal<boolean>;

    protected isDirtyForm!: Signal<boolean>;
    protected readonly error = signal<string | null>(null);

    private readonly usersFacadeService = inject(UsersFacadeService);
    private readonly destroyRef = inject(DestroyRef);
    private readonly matDialog = inject(MatDialog);
    private readonly matDialogRef = inject(MatDialogRef);
    private readonly userFormFactory = inject(UserFormFactoryService);

    constructor() {
        this.createForm(this.user);
        this.initDirtyFormSignal();
        this.updating = this.usersFacadeService.updating;
    }

    protected submit(): void {
        this.form.markAllAsTouched();

        if (this.form.valid) {
            this.updateUser(this.form.getRawValue());
        }
    }

    protected close(): void {
        if (this.isDirtyForm()) {
            this.showWarning().subscribe(() => this.closeDialog());
        } else {
            this.closeDialog();
        }
    }

    private initDirtyFormSignal(): void {
        const initFormValue = this.form.getRawValue();

        this.isDirtyForm = toSignal(
            this.form!.valueChanges.pipe(
                map(() => this.userFormFactory.hasChanges(initFormValue, this.form.getRawValue())),
            ),
            {
                initialValue: false,
            },
        );
    }

    private updateUser(userFormValue: UserFormValue): void {
        this.error.set(null);

        this.usersFacadeService
            .updateUser(this.user.id, userFormValue)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
                next: () => this.closeDialog(),
                error: () => this.error.set(`Can't update user`),
            });
    }

    private createForm(user: User): void {
        this.form = this.userFormFactory.createUserForm(user);
    }

    private showWarning(): Observable<boolean> {
        return this.matDialog
            .open(DialogWarning, {
                data: {
                    text: 'Are you sure you want to cancel user editing? All progress will be lost.',
                },
            })
            .afterClosed()
            .pipe(filter(Boolean), takeUntilDestroyed(this.destroyRef));
    }

    private closeDialog(): void {
        this.matDialogRef.close();
    }
}
