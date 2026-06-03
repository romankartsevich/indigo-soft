import {
    ChangeDetectionStrategy,
    Component,
    computed,
    DestroyRef,
    inject,
    OnInit,
    Signal,
} from '@angular/core';
import { UsersFacadeService } from '../services';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { UserList } from '../user-list/user-list';
import { User, UserRole, userRoleOptions } from '../models';
import { MatDialog } from '@angular/material/dialog';
import { UserDialog } from '../user-dialog/user-dialog';
import { Dropdown, UrlSyncService } from '../../../shared';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
    selector: 'app-users-page',
    imports: [UserList, Dropdown, ReactiveFormsModule],
    providers: [UrlSyncService],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './users-page.html',
    styleUrl: './users-page.scss',
})
export class UsersPage implements OnInit {
    protected readonly filterGroup: FormGroup;
    protected readonly filterUserRoles = [{ value: null, label: 'All' }, ...userRoleOptions];
    protected readonly usersFacade = inject(UsersFacadeService);
    private readonly urlSyncService = inject(UrlSyncService);
    private readonly matDialog = inject(MatDialog);
    private readonly destroyRef = inject(DestroyRef);
    private readonly fb = inject(FormBuilder);
    private readonly userFilter: Signal<{ role: UserRole | null }>;
    protected readonly filteredUsers = computed(() => {
        const users = this.usersFacade.users();
        const userRoleFilter = this.userFilter().role;

        return users.filter(({ role }) => userRoleFilter === null || role === userRoleFilter);
    });

    constructor() {
        this.filterGroup = this.fb.group({ role: null });
        this.userFilter = toSignal(this.filterGroup.valueChanges);
    }

    get filterControl(): FormControl {
        return this.filterGroup.get('role') as FormControl;
    }

    ngOnInit(): void {
        this.initUserList();
        this.syncFilterWithQueryParams();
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

    private syncFilterWithQueryParams(): void {
        const parsers = {
            role: (value: string) => {
                const convertedValue = Number(value);

                return isNaN(convertedValue) ? null : convertedValue;
            },
        };

        this.urlSyncService
            .sync(this.filterGroup, parsers)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe();
    }
}
