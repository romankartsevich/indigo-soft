import { Injectable, signal } from '@angular/core';
import { User, Users } from '../models';

@Injectable({
    providedIn: 'root',
})
export class UsersStoreService {
    private readonly _users = signal<Users>([]);
    readonly users = this._users.asReadonly();

    private readonly _error = signal<string | null>(null);
    readonly error = this._error.asReadonly();

    private readonly _loading = signal<boolean>(false);
    readonly loading = this._loading.asReadonly();

    private readonly _updating = signal<boolean>(false);
    readonly updating = this._updating.asReadonly();

    setLoading(loading: boolean): void {
        this._loading.set(loading);
    }

    setUpdating(loading: boolean): void {
        this._updating.set(loading);
    }

    setError(error: string): void {
        this._error.set(error);
    }

    setUsers(users: Users): void {
        this._users.set(users);
    }

    updateUser(user: User): void {
        this._users.update((users) => users.map((item) => (item.id === user.id ? user : item)));
    }
}
