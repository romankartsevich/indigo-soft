import { inject, Injectable } from "@angular/core";
import { UsersApiService } from "./users-api.service";
import { UsersStoreService } from "./users-store.service";
import { catchError, EMPTY, finalize, map, Observable, tap } from "rxjs";
import { User, UserDTO, UserFormValue, userRoleLabels, Users } from '../models';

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
            map((usersDto) => usersDto.map(this.convertUserDTOtoUser)),
            finalize(() => this.usersStore.setLoading(false)),
            catchError((error: string) => {
                this.usersStore.setError(error);

                return EMPTY;
            }),
            tap(users => this.usersStore.setUsers(users))
        );
    }

    updateUser(userId: User['id'], userFormValue: UserFormValue): Observable<UserDTO> {
        this.usersStore.setUpdating(true);

        return this.usersApi.updateUser(userId, userFormValue).pipe(
            map(this.convertUserDTOtoUser),
            tap(updatedUser => this.usersStore.updateUser(updatedUser)),
            catchError((error: string) => {
                this.usersStore.setError(error);

                return EMPTY;
            }),
            finalize(() => this.usersStore.setUpdating(false)),
        );
    }

    private convertUserDTOtoUser(user: UserDTO): User {
        return { ...user, roleLabel: userRoleLabels[user.role] };
    }
}
