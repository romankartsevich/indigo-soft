import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DialogWarning } from './dialog-warning';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

describe('DialogWarning', () => {
    let fixture: ComponentFixture<DialogWarning>;
    let dialogRefClose: ReturnType<typeof vi.fn>;
    const dialogData = {
        text: 'Are you sure you want to cancel?',
        title: 'Warning!',
    };
    beforeEach(async () => {
        dialogRefClose = vi.fn();
        await TestBed.configureTestingModule({
            imports: [DialogWarning],
            providers: [
                { provide: MAT_DIALOG_DATA, useValue: dialogData },
                {
                    provide: MatDialogRef,
                    useValue: { close: dialogRefClose },
                },
            ],
        }).compileComponents();
        fixture = TestBed.createComponent(DialogWarning);
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(fixture.componentInstance).toBeTruthy();
    });
});
