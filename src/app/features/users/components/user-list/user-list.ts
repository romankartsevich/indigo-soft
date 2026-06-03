import {
    ChangeDetectionStrategy,
    Component,
    contentChild,
    input,
    output,
    TemplateRef,
} from '@angular/core';
import { User, Users } from '../../types';
import { NgTemplateOutlet } from '@angular/common';
import { UserCard } from '../user-card/user-card';

export interface UserCardTemplate {
    $implicit: User;
    editUser: (user: User) => void;
}

@Component({
    selector: 'app-user-list',
    imports: [NgTemplateOutlet, UserCard],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './user-list.html',
    styleUrl: './user-list.scss',
})
export class UserList {
    readonly users = input.required<Users>();
    readonly edit = output<User>();

    readonly cardTemplate = contentChild<TemplateRef<UserCardTemplate>>('userCard');
    readonly editUser = (user: User) => this.edit.emit(user);
}
