import {
    ChangeDetectionStrategy,
    Component,
    computed,
    DestroyRef,
    inject,
    OnInit,
    signal,
} from '@angular/core';
import { UsersFacadeService } from '../services';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { UserList } from '../user-list/user-list';
import { User } from '../models';
import { MatDialog } from '@angular/material/dialog';
import { UserDialog } from '../user-dialog/user-dialog';
import { UserRoleFilter } from '../user-filter/user-role-filter.component';

@Component({
    selector: 'app-users-page',
    imports: [UserList, UserRoleFilter],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './users-page.html',
    styleUrl: './users-page.scss',
})
export class UsersPage implements OnInit {
    protected readonly userRoleFilter = signal<User['role'] | null>(null);
    protected readonly filteredUsers = computed(() => {
        const users = this.usersFacade.users();
        const userRoleFilter = this.userRoleFilter();

        return users.filter(({ role }) => userRoleFilter === null || role === userRoleFilter);
    });

    protected readonly usersFacade = inject(UsersFacadeService);
    private readonly matDialog = inject(MatDialog);
    private readonly destroyRef = inject(DestroyRef);

    ngOnInit(): void {
        this.initUserList();
    }

    protected editUser(user: User): void {
        this.openUserDialog(user);
    }

    private initUserList(): void {
        this.usersFacade.fetchUsers().pipe(takeUntilDestroyed(this.destroyRef)).subscribe();
    }

    private openUserDialog(user: User): void {
        this.matDialog.open(UserDialog, { data: user });
    }
}
