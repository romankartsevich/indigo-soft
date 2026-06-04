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
import { ControlsOf, SelectField, SelectOption, UrlSyncService } from '../../../../shared';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { UserCard } from '../user-card/user-card';
import { userRoleOptions } from '../../constants';

interface UserFilter {
    role: UserRole | null;
}

@Component({
    selector: 'app-users-page',
    imports: [UserList, SelectField, ReactiveFormsModule, UserCard],
    providers: [UrlSyncService],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './users-page.html',
    styleUrl: './users-page.scss',
})
export class UsersPage implements OnInit {
    protected readonly filterGroup: FormGroup<ControlsOf<UserFilter>>;
    protected readonly filterUserRoles: Array<SelectOption<UserRole | null>> = [
        { value: null, label: 'All' },
        ...userRoleOptions,
    ];
    protected readonly error = signal<string | null>(null);
    protected readonly loading: Signal<boolean>;

    private readonly usersFacadeService = inject(UsersFacadeService);
    private readonly urlSyncService = inject(UrlSyncService);
    private readonly matDialog = inject(MatDialog);
    private readonly destroyRef = inject(DestroyRef);
    private readonly fb = inject(FormBuilder);
    private readonly userFilter: Signal<Partial<UserFilter>>;
    protected readonly filteredUsers = computed(() => {
        const users = this.usersFacadeService.users();
        const { role } = this.userFilter();

        return users.filter((user) => role === null || user.role === role);
    });

    constructor() {
        this.filterGroup = this.fb.group<UserFilter>({ role: null });

        this.loading = this.usersFacadeService.loading;
        this.userFilter = toSignal(this.filterGroup.valueChanges, {
            initialValue: this.filterGroup.getRawValue() as UserFilter,
        });
    }

    get filterControl(): FormControl {
        return this.filterGroup.controls.role;
    }

    ngOnInit(): void {
        this.loadUsers();
        this.syncFilterWithQueryParams();
    }

    protected editUser(user: User): void {
        this.matDialog.open(UserDialog, { data: user, disableClose: true });
    }

    protected loadUsers(): void {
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
                if (value === 'null') {
                    return null;
                }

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
