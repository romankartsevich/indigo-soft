import {
    ChangeDetectionStrategy,
    Component,
    contentChild,
    input,
    output,
    TemplateRef,
} from '@angular/core';
import { User, Users } from '../../models';
import { NgTemplateOutlet } from '@angular/common';

export interface UserCardTemplate {
    $implicit: User;
    editUser: (user: User) => void;
}

@Component({
    selector: 'app-user-list',
    imports: [NgTemplateOutlet],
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
