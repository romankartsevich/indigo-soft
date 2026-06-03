import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserForm } from './user-form';
import { UserFormFactoryService } from '../../forms/user-form-factory.service';

describe('UserForm', () => {
    let fixture: ComponentFixture<UserForm>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [UserForm],
            providers: [UserFormFactoryService],
        }).compileComponents();

        const formFactory = TestBed.inject(UserFormFactoryService);

        fixture = TestBed.createComponent(UserForm);
        fixture.componentRef.setInput('form', formFactory.createUserForm());
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(fixture.componentInstance).toBeTruthy();
    });
});
