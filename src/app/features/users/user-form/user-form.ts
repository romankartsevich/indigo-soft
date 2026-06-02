import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
    selector: 'app-user-form',
    imports: [],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './user-form.html',
    styleUrl: './user-form.scss',
})
export class UserForm {}
