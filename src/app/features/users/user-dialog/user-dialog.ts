import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
    MAT_DIALOG_DATA,
    MatDialogActions,
    MatDialogClose,
    MatDialogContent,
    MatDialogTitle,
} from '@angular/material/dialog';

@Component({
    selector: 'app-user-dialog',
    imports: [MatDialogContent, MatDialogActions, MatDialogClose, MatDialogTitle],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './user-dialog.html',
    styleUrl: './user-dialog.scss',
})
export class UserDialog {
    protected readonly data = inject(MAT_DIALOG_DATA);

    protected cancel() {}
    protected update() {}
}
