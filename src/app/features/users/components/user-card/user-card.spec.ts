import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserCard } from './user-card';
import { createMockUser } from '../../test-utils/user.mock';

describe('UserCard', () => {
    let fixture: ComponentFixture<UserCard>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [UserCard],
        }).compileComponents();

        fixture = TestBed.createComponent(UserCard);
        fixture.componentRef.setInput('user', createMockUser());
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(fixture.componentInstance).toBeTruthy();
    });
});
