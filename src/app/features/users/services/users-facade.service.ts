import { inject, Injectable } from '@angular/core';
import { UsersApiService } from './users-api.service';
import { UsersStoreService } from './users-store.service';
import { catchError, EMPTY, finalize, map, Observable, tap } from 'rxjs';
import { User, UserDTO, UserDTOUpdate, UserFormValue, UserRole, Users } from '../types';
import { userRoleLabels } from '../constants';

@Injectable({
    providedIn: 'root',
})
export class UsersFacadeService {
    private readonly usersApi = inject(UsersApiService);
    private readonly usersStore = inject(UsersStoreService);

    readonly users = this.usersStore.users;
    readonly error = this.usersStore.error;
    readonly loading = this.usersStore.loading;
    readonly updating = this.usersStore.updating;

    fetchUsers(): Observable<Users> {
        this.usersStore.setLoading(true);

        return this.usersApi.getUsers().pipe(
            map((usersDto) => usersDto.map((user) => this.mapFromDTO(user))),
            finalize(() => this.usersStore.setLoading(false)),
            catchError((error: string) => {
                this.usersStore.setError(error);

                return EMPTY;
            }),
            tap((users) => this.usersStore.setUsers(users)),
        );
    }

    updateUser(userId: User['id'], userFormValue: UserFormValue): Observable<User> {
        const userFormDTO = this.mapFormValueToDTO(userFormValue);

        this.usersStore.setUpdating(true);

        return this.usersApi.updateUser(userId, userFormDTO).pipe(
            map((user) => this.mapFromDTO(user)),
            tap((updatedUser) => this.usersStore.updateUser(updatedUser)),
            catchError((error: string) => {
                this.usersStore.setError(error);

                return EMPTY;
            }),
            finalize(() => this.usersStore.setUpdating(false)),
        );
    }

    private mapFormValueToDTO({ name, role, ...rest }: UserFormValue): UserDTOUpdate {
        const [firstName, lastName] = name.trim().split(/\s+/);

        return {
            firstName,
            lastName,
            role: this.mapToRoleDTO(role),
            ...rest,
        };
    }

    private mapFromDTO({ firstName, lastName, role, id, ...rest }: UserDTO): User {
        const mappedRole = this.mapFromRoleDTO(role);

        return {
            id: String(id),
            name: `${firstName} ${lastName}`,
            role: mappedRole,
            roleLabel: userRoleLabels[mappedRole],
            ...rest,
        };
    }

    private mapFromRoleDTO(role: string): UserRole {
        switch (role) {
            case 'admin':
                return UserRole.Admin;
            case 'moderator':
                return UserRole.Moderator;
            default:
                return UserRole.User;
        }
    }

    private mapToRoleDTO(role: UserRole): string {
        switch (role) {
            case UserRole.Admin:
                return 'admin';
            case UserRole.Moderator:
                return 'moderator';
            default:
                return 'user';
        }
    }
}
