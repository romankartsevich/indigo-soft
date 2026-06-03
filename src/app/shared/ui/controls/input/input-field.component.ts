import { ChangeDetectionStrategy, Component, forwardRef, input } from '@angular/core';
import { BaseValueAccessor } from '../base-value-accessor';
import { FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
    selector: 'app-input-field',
    imports: [FormsModule],
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => InputField),
            multi: true,
        },
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './input-field.component.html',
    styleUrl: './input-field.component.scss',
})
export class InputField extends BaseValueAccessor<string | number> {
    public placeholder = input<string | number>('');

    override onInput(value: string): void {
        const convertedValue = this.type() === 'number' ? parseInt(value, 10) : value;

        this.value.set(convertedValue);
        this.onChange(convertedValue);
    }
}
