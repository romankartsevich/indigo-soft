import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserList } from './user-list';
import { createMockUser } from '../../test-utils/user.mock';

describe('UserList', () => {
    let fixture: ComponentFixture<UserList>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [UserList],
        }).compileComponents();

        fixture = TestBed.createComponent(UserList);
        fixture.componentRef.setInput('users', [createMockUser()]);
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(fixture.componentInstance).toBeTruthy();
    });
});
