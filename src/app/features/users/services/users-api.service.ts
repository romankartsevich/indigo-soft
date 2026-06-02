import { inject, Injectable } from "@angular/core";
import { UserDTO, UserRole, UsersDTO } from "../models";
import { delay, Observable, of } from "rxjs";

@Injectable()
export class UsersApiService {

    getUsers(): Observable<UsersDTO> {
        return this.delayEmulator(of([
            { id: crypto.randomUUID(), name: "Name1", email: "test1@mail.com", age: 18, role: UserRole.Customer },
            { id: crypto.randomUUID(), name: "Name2", email: "test2@mail.com", age: 19, role: UserRole.Admin },
            { id: crypto.randomUUID(), name: "Name3", email: "test3@mail.com", age: 20, role: UserRole.Worker },
            { id: crypto.randomUUID(), name: "Name4", email: "test4@mail.com", age: 21, role: UserRole.Moderator }
        ]))
    }

    // mock
    updateUser(user: UserDTO): Observable<UserDTO> {
        return this.delayEmulator<UserDTO>(of(user));
    }

    private delayEmulator<T>(observable: Observable<T>): Observable<T> {
        return observable.pipe(
            delay(1500)
        )
    }
}
