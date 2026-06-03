import { ControlValueAccessor, NgControl, Validators } from '@angular/forms';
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

    public ngControl: NgControl | null = null;
    private readonly injector = inject(Injector);

    get required(): boolean {
        return !!this.control?.hasValidator?.(Validators.required);
    }

    get showError(): boolean {
        return !!(this.control?.invalid && (this.control?.touched || this.control?.dirty));
    }

    get errorMessage(): string | null {
        const errors = this.control?.errors;
        const errorMessages = this.errorMessages();

        if (errors && errorMessages) {
            return getErrorMessage(errorMessages, errors);
        }

        return null;
    }

    private get control() {
        return this.ngControl?.control;
    }

    ngOnInit(): void {
        this.ngControl = this.injector.get(NgControl, null, { self: true });
    }

    blur(): void {
        this.onTouched();
    }

    onInput(value: T): void {
        this.value.set(value);
        this.onChange(value);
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
