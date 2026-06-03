import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { UserDialog } from './user-dialog';
import { UserFormFactoryService } from '../../forms/user-form-factory.service';
import { UsersFacadeService } from '../../services';
import { createMockUser } from '../../test-utils/user.mock';

describe('UserDialog', () => {
    let fixture: ComponentFixture<UserDialog>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [UserDialog],
            providers: [
                UserFormFactoryService,
                { provide: MAT_DIALOG_DATA, useValue: createMockUser() },
                { provide: MatDialogRef, useValue: { close: vi.fn() } },
                {
                    provide: UsersFacadeService,
                    useValue: {
                        updating: () => false,
                        updateUser: () => ({ subscribe: () => ({}) }),
                    },
                },
            ],
        }).compileComponents();

        fixture = TestBed.createComponent(UserDialog);
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(fixture.componentInstance).toBeTruthy();
    });
});
