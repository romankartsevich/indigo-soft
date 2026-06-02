import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { User, Users } from '../models';
import { UserCard } from '../user-card/user-card';

@Component({
    selector: 'app-user-list',
    imports: [UserCard],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './user-list.html',
    styleUrl: './user-list.scss',
})
export class UserList {
    readonly users = input.required<Users>();
    readonly edit = output<User>();

    protected editUser(user: User): void {
        this.edit.emit(user);
    }
}
