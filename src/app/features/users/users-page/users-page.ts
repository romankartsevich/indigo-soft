import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { UsersApiService, UsersFacadeService, UsersStoreService } from '../services';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { UserList } from '../user-list/user-list';
import { User } from '../models';

@Component({
    selector: 'app-users-page',
    imports: [UserList],
    providers: [
        UsersFacadeService,
        UsersApiService,
        UsersStoreService
    ],
    templateUrl: './users-page.html',
    styleUrl: './users-page.scss',
})
export class UsersPage implements OnInit {
    protected readonly usersFacade = inject(UsersFacadeService);

    private readonly destroyRef = inject(DestroyRef);

    ngOnInit() {
        this.initUserList();
    }

    protected editUser(user: User): void {
    }

    private initUserList(): void {
        this.usersFacade.fetchUsers().pipe(takeUntilDestroyed(this.destroyRef)).subscribe();
    }
}
