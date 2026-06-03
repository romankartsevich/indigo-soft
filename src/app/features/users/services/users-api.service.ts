import { inject, Injectable } from '@angular/core';
import { User, UserDTO, UserFormValue, UsersDTO } from '../models';
import { map, Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { UserDTOUpdate } from '../models';

@Injectable({
    providedIn: 'root',
})
export class UsersApiService {
    private readonly http = inject(HttpClient);

    private readonly API_URL = environment.api.users;

    getUsers(): Observable<UsersDTO> {
        return this.http
            .get<{
                users: UsersDTO;
            }>(`${this.API_URL}`, { params: { limit: 100, select: 'firstName,lastName,age,email,role' }})
            .pipe(map(({ users }) => users));
    }

    updateUser(userId: User['id'], user: UserDTOUpdate): Observable<UserDTO> {
        return this.http.put<UserDTO>(`${this.API_URL}/${userId}`, user);
    }
}
