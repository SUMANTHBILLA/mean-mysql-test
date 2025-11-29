import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
describe('AuthService', () => {
  let service: AuthService; let httpMock: HttpTestingController;

  beforeEach(() => { TestBed.configureTestingModule({ imports: [HttpClientTestingModule], providers: [AuthService] }); service = TestBed.inject(AuthService); httpMock = TestBed.inject(HttpTestingController); });

  afterEach(() => { httpMock.verify(); });

  it('should be created', () => { expect(service).toBeTruthy(); });

  it('should store token in localStorage upon login', () => {
    const dummyResponse = { token: 'fake-jwt-token' }; spyOn(localStorage, 'setItem');

    service.login('user', 'pass').subscribe(res => {
      expect(res.token).toEqual('fake-jwt-token');
    });
    const req = httpMock.expectOne('http://localhost:4000/api/auth/login');
    expect(req.request.method).toBe('POST');
    req.flush(dummyResponse);
    expect(localStorage.setItem).toHaveBeenCalledWith('token', 'fake-jwt-token');
  });
});
