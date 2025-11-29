import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginComponent } from './login.component';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { FormsModule } from '@angular/forms';

describe('LoginComponent', () => {
    let component: LoginComponent;
    let fixture: ComponentFixture<LoginComponent>;
    let authServiceSpy: jasmine.SpyObj<AuthService>;
    let routerSpy: jasmine.SpyObj<Router>;

    beforeEach(async () => {
        const authSpy = jasmine.createSpyObj('AuthService', ['login', 'register']);
        const routerSpyObj = jasmine.createSpyObj('Router', ['navigate']);

        await TestBed.configureTestingModule({
            imports: [LoginComponent, FormsModule],
            providers: [
                { provide: AuthService, useValue: authSpy },
                { provide: Router, useValue: routerSpyObj }
            ]
        }).compileComponents();

        authServiceSpy = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
        routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
        fixture = TestBed.createComponent(LoginComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should call login on submit when not registering', () => {
        component.isRegistering = false;
        component.username = 'testuser';
        component.password = 'password';
        authServiceSpy.login.and.returnValue(of({ token: 'fake-token' }));

        component.onSubmit();

        expect(authServiceSpy.login).toHaveBeenCalledWith('testuser', 'password');
        expect(routerSpy.navigate).toHaveBeenCalledWith(['/dashboard']);
    });

    it('should call register on submit when registering', () => {
        component.isRegistering = true;
        component.username = 'testuser';
        component.email = 'test@example.com';
        component.password = 'Password123!';
        component.confirmPassword = 'Password123!';
        authServiceSpy.register.and.returnValue(of({}));

        component.onSubmit();

        expect(authServiceSpy.register).toHaveBeenCalledWith('testuser', 'test@example.com', 'Password123!');
    });

    it('should validate password matching', () => {
        component.isRegistering = true;
        component.password = 'Password123!';
        component.confirmPassword = 'Mismatch';

        expect(component.validatePassword()).toBeFalse();
        expect(component.passwordError).toContain('match');
    });

    it('should toggle mode', () => {
        component.isRegistering = false;
        component.toggleMode();
        expect(component.isRegistering).toBeTrue();
        component.toggleMode();
        expect(component.isRegistering).toBeFalse();
    });

    it('should validate weak password', () => {
        component.isRegistering = true;
        component.password = 'weak';
        expect(component.validatePassword()).toBeFalse();
        expect(component.passwordError).toContain('Password must be 8+ chars');
    });

    it('should handle login error', () => {
        component.isRegistering = false;
        authServiceSpy.login.and.returnValue(throwError(() => ({ error: { message: 'Login failed' } })));
        spyOn(window, 'alert');

        component.onSubmit();

        expect(window.alert).toHaveBeenCalledWith('Login failed');
        expect(component.loading).toBeFalse();
    });

    it('should handle register error', () => {
        component.isRegistering = true;
        component.username = 'testuser';
        component.email = 'test@example.com';
        component.password = 'Password123!';
        component.confirmPassword = 'Password123!';
        authServiceSpy.register.and.returnValue(throwError(() => ({ error: { message: 'Register failed' } })));
        spyOn(window, 'alert');

        component.onSubmit();

        expect(window.alert).toHaveBeenCalledWith('Register failed');
        expect(component.loading).toBeFalse();
    });
});
