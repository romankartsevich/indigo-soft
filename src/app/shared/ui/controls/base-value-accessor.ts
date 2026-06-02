import { ControlValueAccessor, NgControl } from '@angular/forms';
import { Directive, inject, Injector, input, OnInit, signal } from '@angular/core';
import { getErrorMessage } from '../../utils/error-messages';

@Directive()
export abstract class BaseValueAccessor<T> implements ControlValueAccessor, OnInit {
    readonly id = input.required<string>();
    readonly value = signal<T | null>(null);
    readonly label = input<string>('Label');
    readonly type = input<string>('text');
    readonly disabled = signal<boolean>(false);
    readonly errorMessages = input<Record<string, string> | null>(null);

    public touched = signal<boolean>(false);

    public ngControl: NgControl | null = null;
    private readonly injector = inject(Injector);

    get showError(): boolean {
        const control = this.ngControl?.control;

        return !!(control && control.invalid && (control.touched || control.dirty));
    }

    get errorMessage(): string | null {
        const errors = this.ngControl?.control?.errors;
        const errorMessages = this.errorMessages();

        if (errors && errorMessages) {
            return getErrorMessage(errorMessages, errors);
        }

        return null;
    }

    ngOnInit(): void {
        this.ngControl = this.injector.get(NgControl, null, { self: true });
    }

    blur(): void {
        this.onTouched();
    }

    onInput(event: Event): void {
        const newValue = (event.target as HTMLInputElement).value as T;

        this.value.set(newValue);
        this.onChange(newValue);
    }

    registerOnChange(fn: (value: T | null) => void): void {
        this.onChange = fn;
    }

    registerOnTouched(fn: () => void): void {
        this.onTouched = fn;
    }

    writeValue(value: T | null): void {
        this.value.set(value);
    }

    setDisabledState(isDisabled: boolean): void {
        this.disabled.set(isDisabled);
    }

    protected onChange: (value: T | null) => void = () => {};

    protected onTouched: () => void = () => {};
}
