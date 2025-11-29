import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AuthGuard } from './auth.guard';
import { AuthService } from '../services/auth.service';

describe('AuthGuard', () => {
    let guard: AuthGuard;
    let authServiceSpy: jasmine.SpyObj<AuthService>;
    let routerSpy: jasmine.SpyObj<Router>;

    beforeEach(() => {
        const authSpy = jasmine.createSpyObj('AuthService', ['isLoggedIn']);
        const router = jasmine.createSpyObj('Router', ['navigate', 'parseUrl']);

        TestBed.configureTestingModule({
            providers: [
                AuthGuard,
                { provide: AuthService, useValue: authSpy },
                { provide: Router, useValue: router }
            ]
        });
        guard = TestBed.inject(AuthGuard);
        authServiceSpy = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
        routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    });

    it('should be created', () => {
        expect(guard).toBeTruthy();
    });

    it('should allow activation if user is logged in', () => {
        authServiceSpy.isLoggedIn.and.returnValue(true);
        expect(guard.canActivate()).toBe(true);
    });

    it('should redirect to login if user is not logged in', () => {
        authServiceSpy.isLoggedIn.and.returnValue(false);
        const urlTree = {} as any;
        routerSpy.parseUrl.and.returnValue(urlTree);

        expect(guard.canActivate()).toEqual(urlTree);
        // expect(routerSpy.navigate).toHaveBeenCalledWith(['/login']); // It seems it returns a UrlTree instead of navigating directly if using the new guard style or if implementation returns UrlTree
    });
});
