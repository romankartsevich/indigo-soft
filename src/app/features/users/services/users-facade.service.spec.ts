import { TestBed } from '@angular/core/testing';
import { firstValueFrom, of, throwError } from 'rxjs';
import { UsersFacadeService } from './users-facade.service';
import { UsersApiService } from './users-api.service';
import { UsersStoreService } from './users-store.service';
import { UserDTO, UserRole } from '../types';
import { userRoleLabels } from '../constants';

describe('UsersFacadeService', () => {
    let facade: UsersFacadeService;
    let api: {
        getUsers: ReturnType<typeof vi.fn>;
        updateUser: ReturnType<typeof vi.fn>;
    };
    let store: {
        setLoading: ReturnType<typeof vi.fn>;
        setUpdating: ReturnType<typeof vi.fn>;
        setUsers: ReturnType<typeof vi.fn>;
        updateUser: ReturnType<typeof vi.fn>;
        users: ReturnType<typeof vi.fn>;
        loading: ReturnType<typeof vi.fn>;
        updating: ReturnType<typeof vi.fn>;
    };

    const dtoFromApi: UserDTO = {
        id: 1,
        firstName: 'Indigo',
        lastName: 'Soft',
        age: 29,
        email: 'indigo@example.com',
        role: 'admin',
    };

    beforeEach(() => {
        api = {
            getUsers: vi.fn(() => of([dtoFromApi])),
            updateUser: vi.fn(() =>
                of({
                    ...dtoFromApi,
                    firstName: 'Indigo',
                    lastName: 'Updated',
                    age: 30,
                }),
            ),
        };

        store = {
            setLoading: vi.fn(),
            setUpdating: vi.fn(),
            setUsers: vi.fn(),
            updateUser: vi.fn(),
            users: vi.fn(() => []),
            loading: vi.fn(() => false),
            updating: vi.fn(() => false),
        };

        TestBed.configureTestingModule({
            providers: [
                UsersFacadeService,
                { provide: UsersApiService, useValue: api },
                { provide: UsersStoreService, useValue: store },
            ],
        });

        facade = TestBed.inject(UsersFacadeService);
    });

    it('should be created', () => {
        expect(facade).toBeTruthy();
    });

    describe('fetchUsers', () => {
        it('should map DTO to domain User and save to store', async () => {
            const users = await firstValueFrom(facade.fetchUsers());

            expect(api.getUsers).toHaveBeenCalled();
            expect(store.setLoading).toHaveBeenCalledWith(true);
            expect(store.setLoading).toHaveBeenCalledWith(false);
            expect(store.setUsers).toHaveBeenCalledWith(users);

            expect(users).toHaveLength(1);
            expect(users[0]).toEqual({
                id: '1',
                name: 'Indigo Soft',
                age: 29,
                email: 'indigo@example.com',
                role: UserRole.Admin,
                roleLabel: userRoleLabels[UserRole.Admin],
            });
        });

        it('should map unknown API role to UserRole.User', async () => {
            api.getUsers.mockReturnValue(of([{ ...dtoFromApi, role: 'something-unknown' }]));

            const [user] = await firstValueFrom(facade.fetchUsers());

            expect(user.role).toBe(UserRole.User);
            expect(user.roleLabel).toBe(userRoleLabels[UserRole.User]);
        });

        it('should reset loading on API error', async () => {
            api.getUsers.mockReturnValue(throwError(() => new Error('Network')));

            await expect(firstValueFrom(facade.fetchUsers())).rejects.toThrow();

            expect(store.setLoading).toHaveBeenCalledWith(true);
            expect(store.setLoading).toHaveBeenCalledWith(false);
            expect(store.setUsers).not.toHaveBeenCalled();
        });
    });

    describe('updateUser', () => {
        it('should map form value to DTO and update store', async () => {
            const updated = await firstValueFrom(
                facade.updateUser('1', {
                    name: 'Indigo Soft',
                    email: 'indigosoft@gmail.com',
                    age: 30,
                    role: UserRole.Moderator,
                }),
            );

            expect(api.updateUser).toHaveBeenCalledWith('1', {
                firstName: 'Indigo',
                lastName: 'Soft',
                email: 'indigosoft@gmail.com',
                age: 30,
                role: 'moderator',
            });

            expect(store.setUpdating).toHaveBeenCalledWith(true);
            expect(store.setUpdating).toHaveBeenCalledWith(false);
            expect(store.updateUser).toHaveBeenCalledWith(updated);

            expect(updated.role).toBe(UserRole.Admin);
            expect(updated.name).toBe('Indigo Updated');
            expect(updated.id).toBe('1');
        });

        it('should map UserRole.Admin to "admin" in API payload', async () => {
            await firstValueFrom(
                facade.updateUser('5', {
                    name: 'Roman K',
                    email: 'r@gmail.com',
                    age: 25,
                    role: UserRole.Admin,
                }),
            );

            expect(api.updateUser).toHaveBeenCalledWith(
                '5',
                expect.objectContaining({ role: 'admin' }),
            );
        });

        it('should reset updating flag on API error', async () => {
            api.updateUser.mockReturnValue(throwError(() => new Error('Fail')));

            await expect(
                firstValueFrom(
                    facade.updateUser('1', {
                        name: 'fName lName',
                        email: 'flName@b.com',
                        age: 20,
                        role: UserRole.User,
                    }),
                ),
            ).rejects.toThrow();

            expect(store.setUpdating).toHaveBeenCalledWith(true);
            expect(store.setUpdating).toHaveBeenCalledWith(false);
            expect(store.updateUser).not.toHaveBeenCalled();
        });
    });
});
