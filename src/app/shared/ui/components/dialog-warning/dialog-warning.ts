import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
    MAT_DIALOG_DATA,
    MatDialogActions,
    MatDialogClose,
    MatDialogContent,
    MatDialogRef,
    MatDialogTitle,
} from '@angular/material/dialog';

@Component({
    selector: 'app-dialog-warning',
    imports: [MatDialogActions, MatDialogClose, MatDialogContent, MatDialogTitle],
    templateUrl: './dialog-warning.html',
    styleUrl: './dialog-warning.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogWarning {
    protected readonly defaultConfirmLabel = 'Confirm';
    protected readonly defaultCancelLabel = 'Cancel';
    protected readonly defaultTitle = 'Warning!';
    protected readonly data: {
        title?: string;
        text: string;
        cancelLabel?: string;
        confirmLabel?: string;
    } = inject(MAT_DIALOG_DATA);
    private readonly dialogRef: MatDialogRef<DialogWarning> = inject(MatDialogRef);

    protected confirm() {
        this.dialogRef.close(true);
    }
}
