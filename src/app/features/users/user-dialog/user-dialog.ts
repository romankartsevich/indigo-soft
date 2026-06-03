import {
    ChangeDetectionStrategy,
    Component,
    DestroyRef,
    inject,
    Injector,
    OnInit,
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
import { User, UserFormGroup, UserFormValue } from '../models';
import { UserFormFactory } from '../forms/user-form-factory';
import { UsersFacadeService } from '../services';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { filter, map, Observable } from 'rxjs';
import { DialogWarning } from '../../../shared/ui/components/dialog-warning/dialog-warning';

@Component({
    selector: 'app-user-dialog',
    imports: [MatDialogContent, MatDialogActions, UserForm, MatDialogTitle],
    providers: [UserFormFactory],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './user-dialog.html',
    styleUrl: './user-dialog.scss',
})
export class UserDialog implements OnInit {
    protected form!: UserFormGroup;

    protected readonly user = inject<User>(MAT_DIALOG_DATA);
    protected readonly usersFacadeService = inject(UsersFacadeService);

    protected isDirtyForm!: Signal<boolean>;

    private readonly injector = inject(Injector);
    private readonly destroyRef = inject(DestroyRef);
    private readonly matDialog = inject(MatDialog);
    private readonly matDialogRef = inject(MatDialogRef);
    private readonly userFormFactory = inject(UserFormFactory);

    ngOnInit(): void {
        this.createForm(this.user);
        this.initDirtyFormSignal();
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

    protected reset(): void {
        this.form.reset();
    }

    private initDirtyFormSignal(): void {
        const initFormValue = this.form.getRawValue();

        this.isDirtyForm = toSignal(
            this.form!.valueChanges.pipe(
                map(() => this.userFormFactory.hasChanges(initFormValue, this.form.getRawValue())),
            ),
            {
                initialValue: false,
                injector: this.injector,
            },
        );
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
