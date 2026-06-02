import { ChangeDetectionStrategy, Component, forwardRef, input, OnInit } from '@angular/core';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { BaseValueAccessor } from '../base-value-accessor';

@Component({
    selector: 'app-dropdown',
    imports: [FormsModule],
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => Dropdown),
            multi: true,
        },
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './dropdown.html',
    styleUrl: './dropdown.scss',
})
export class Dropdown
    extends BaseValueAccessor<string | number>
    implements ControlValueAccessor, OnInit
{
    public options = input<Array<{ value: string | number; label: string }>>([]);
}
