import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import { UsersPage } from './users-page';
import { UsersFacadeService } from '../../services';
import { UrlSyncService } from '../../../../shared';

describe('UsersPage', () => {
    let fixture: ComponentFixture<UsersPage>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [UsersPage],
            providers: [
                UrlSyncService,
                {
                    provide: ActivatedRoute,
                    useValue: {
                        queryParams: of({}),
                    },
                },
                {
                    provide: Router,
                    useValue: {
                        navigate: vi.fn().mockResolvedValue(true),
                    },
                },
                {
                    provide: UsersFacadeService,
                    useValue: {
                        loading: () => false,
                        users: () => [],
                        fetchUsers: () => of([]),
                    },
                },
            ],
        }).compileComponents();

        fixture = TestBed.createComponent(UsersPage);
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(fixture.componentInstance).toBeTruthy();
    });
});
