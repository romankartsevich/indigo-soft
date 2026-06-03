import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InputField } from './input-field';

describe('Input', () => {
    let fixture: ComponentFixture<InputField>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [InputField],
        }).compileComponents();

        fixture = TestBed.createComponent(InputField);
        fixture.componentRef.setInput('id', 'test-id');
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(fixture.componentInstance).toBeTruthy();
    });
});