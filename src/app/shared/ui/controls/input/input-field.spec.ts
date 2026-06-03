import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputField } from './input-field';
import { inputEvent } from '../../../test-utils/input-event';

@Component({
    imports: [InputField, ReactiveFormsModule],
    template: `
        <form [formGroup]="form">
            <app-input-field
                id="user-name"
                formControlName="name"
                label="Name"
                [errorMessages]="errorMessages"
            />
        </form>
    `,
})
class InputFieldHost {
    readonly errorMessages = { required: 'Name is required' };
    readonly form = new FormGroup({
        name: new FormControl('', Validators.required),
    });
}

describe('InputField', () => {
    describe('CVA API', () => {
        let fixture: ComponentFixture<InputField>;
        let component: InputField;

        beforeEach(async () => {
            await TestBed.configureTestingModule({
                imports: [InputField],
            }).compileComponents();

            fixture = TestBed.createComponent(InputField);
            component = fixture.componentInstance;
            fixture.componentRef.setInput('id', 'test-id');
            fixture.detectChanges();
        });

        it('should create', () => {
            expect(component).toBeTruthy();
        });

        it('writeValue should update internal value signal', () => {
            component.writeValue('Roman');
            expect(component.value()).toBe('Roman');
        });

        it('onInput should call registered onChange', () => {
            const onChange = vi.fn();

            component.registerOnChange(onChange);
            component.onInput(inputEvent('test'));

            expect(component.value()).toBe('test');
            expect(onChange).toHaveBeenCalledWith('test');
        });

        it('onInput with type number should parse integer', () => {
            fixture.componentRef.setInput('type', 'number');
            fixture.detectChanges();

            const onChange = vi.fn();

            component.registerOnChange(onChange);
            component.onInput(inputEvent('42'));

            expect(component.value()).toBe(42);
            expect(onChange).toHaveBeenCalledWith(42);
        });

        it('blur should call registered onTouched', () => {
            const onTouched = vi.fn();

            component.registerOnTouched(onTouched);
            component.blur();

            expect(onTouched).toHaveBeenCalled();
        });

        it('setDisabledState should update disabled signal', () => {
            component.setDisabledState(true);
            expect(component.disabled()).toBe(true);
        });
    });

    describe('Reactive form', () => {
        let hostFixture: ComponentFixture<InputFieldHost>;

        beforeEach(async () => {
            await TestBed.configureTestingModule({
                imports: [InputFieldHost],
            }).compileComponents();

            hostFixture = TestBed.createComponent(InputFieldHost);
            hostFixture.detectChanges();
        });

        it('should sync value from FormControl to input', () => {
            hostFixture.componentInstance.form.patchValue({ name: 'Roman' });
            hostFixture.detectChanges();

            const input = hostFixture.nativeElement.querySelector('input') as HTMLInputElement;

            expect(input.value).toBe('Roman');
        });

        it('should update FormControl when user types', () => {
            const input = hostFixture.nativeElement.querySelector('input') as HTMLInputElement;

            input.value = 'Roman';
            input.dispatchEvent(new Event('input'));
            hostFixture.detectChanges();

            expect(hostFixture.componentInstance.form.get('name')?.value).toBe('Roman');
        });

        it('should show validation error when invalid and touched', () => {
            const control = hostFixture.componentInstance.form.get('name')!;

            control.markAsTouched();
            control.updateValueAndValidity();

            const input = hostFixture.nativeElement.querySelector('input') as HTMLInputElement;

            input.dispatchEvent(new Event('blur'));
            hostFixture.detectChanges();

            const errorEl = hostFixture.nativeElement.querySelector('.error-message');

            expect(errorEl).toBeTruthy();
            expect(errorEl!.textContent).toContain('Name is required');
        });
    });
});
