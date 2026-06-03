import {
    ChangeDetectionStrategy,
    Component,
    computed,
    DestroyRef,
    inject,
    OnInit,
    signal,
    Signal,
} from '@angular/core';
import { UsersFacadeService } from '../../services';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { UserList } from '../user-list/user-list';
import { User, UserRole } from '../../types';
import { MatDialog } from '@angular/material/dialog';
import { UserDialog } from '../user-dialog/user-dialog';
import { SelectField, SelectOption, UrlSyncService } from '../../../../shared';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { UserCard } from '../user-card/user-card';
import { userRoleOptions } from '../../constants';

@Component({
    selector: 'app-users-page',
    imports: [UserList, SelectField, ReactiveFormsModule, UserCard],
    providers: [UrlSyncService],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './users-page.html',
    styleUrl: './users-page.scss',
})
export class UsersPage implements OnInit {
    protected readonly filterGroup: FormGroup;
    protected readonly filterUserRoles: Array<SelectOption<UserRole | null>> = [
        { value: null, label: 'All' },
        ...userRoleOptions,
    ];
    protected readonly usersFacadeService = inject(UsersFacadeService);
    protected error = signal<string | null>(null);
    private readonly urlSyncService = inject(UrlSyncService);
    private readonly matDialog = inject(MatDialog);
    private readonly destroyRef = inject(DestroyRef);
    private readonly fb = inject(FormBuilder);
    private readonly userFilter: Signal<{ role: UserRole | null }>;
    protected readonly filteredUsers = computed(() => {
        const users = this.usersFacadeService.users();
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
        this.matDialog.open(UserDialog, { data: user });
    }

    private initUserList(): void {
        this.error.set(null);
        this.usersFacadeService
            .fetchUsers()
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
                error: () => this.error.set(`Can't fetch user list`),
            });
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
