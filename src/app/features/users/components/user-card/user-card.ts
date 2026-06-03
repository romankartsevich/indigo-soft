import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { User } from '../../models';

@Component({
    selector: 'app-user-card',
    imports: [],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './user-card.html',
    styleUrl: './user-card.scss',
})
export class UserCard {
    readonly edit = output<void>();
    readonly user = input.required<User>();

    protected handleEditClick() {
        this.edit.emit();
    }
}
