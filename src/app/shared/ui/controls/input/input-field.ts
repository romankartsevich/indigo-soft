import { ChangeDetectionStrategy, Component, forwardRef, input } from '@angular/core';
import { BaseValueAccessor } from '../base-value-accessor';
import { NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
    selector: 'app-input-field',
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => InputField),
            multi: true,
        },
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './input-field.html',
    styleUrl: './input-field.scss',
})
export class InputField extends BaseValueAccessor<string | number> {
    public placeholder = input<string | number>('');
}
