import { ChangeDetectionStrategy, Component, DestroyRef, inject, OnInit } from '@angular/core';
import { UsersApiService, UsersFacadeService, UsersStoreService } from '../services';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { UserList } from '../user-list/user-list';
import { User } from '../models';
import { MatDialog } from '@angular/material/dialog';
import { UserDialog } from '../user-dialog/user-dialog';

@Component({
    selector: 'app-users-page',
    imports: [UserList],
    providers: [UsersFacadeService, UsersApiService, UsersStoreService],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './users-page.html',
    styleUrl: './users-page.scss',
})
export class UsersPage implements OnInit {
    protected readonly usersFacade = inject(UsersFacadeService);

    private readonly matDialog = inject(MatDialog);
    private readonly destroyRef = inject(DestroyRef);

    ngOnInit() {
        this.initUserList();
    }

    protected editUser(user: User): void {
        this.openUserDialog();
    }

    private initUserList(): void {
        this.usersFacade.fetchUsers().pipe(takeUntilDestroyed(this.destroyRef)).subscribe();
    }

    private openUserDialog(): void {
        this.matDialog.open(UserDialog);
    }
}
