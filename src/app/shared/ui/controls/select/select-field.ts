import { ChangeDetectionStrategy, Component, forwardRef, input } from '@angular/core';
import { FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { BaseValueAccessor } from '../base-value-accessor';
import { SelectOption } from '../../../types/control.type';

@Component({
    selector: 'app-select-field',
    imports: [FormsModule],
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => SelectField),
            multi: true,
        },
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './select-field.html',
    styleUrl: './select-field.scss',
})
export class SelectField extends BaseValueAccessor<string | number> {
    public options = input<Array<SelectOption<number | string | null>>>([]);
}
