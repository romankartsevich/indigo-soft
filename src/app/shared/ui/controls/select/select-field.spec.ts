import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SelectField } from './select-field';

describe('SelectField', () => {
    let fixture: ComponentFixture<SelectField>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [SelectField],
        }).compileComponents();

        fixture = TestBed.createComponent(SelectField);
        fixture.componentRef.setInput('id', 'test-id');
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(fixture.componentInstance).toBeTruthy();
    });
});