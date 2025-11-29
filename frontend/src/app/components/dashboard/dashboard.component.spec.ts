import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardComponent } from './dashboard.component';
import { WeatherService } from '../../services/weather.service';
import { ProductService } from '../../services/product.service';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';
import { of, throwError } from 'rxjs';

describe('DashboardComponent', () => {
    let component: DashboardComponent;
    let fixture: ComponentFixture<DashboardComponent>;
    let weatherSpy: jasmine.SpyObj<WeatherService>;
    let productSpy: jasmine.SpyObj<ProductService>;
    let orderSpy: jasmine.SpyObj<OrderService>;
    let authSpy: jasmine.SpyObj<AuthService>;

    beforeEach(async () => {
        const wSpy = jasmine.createSpyObj('WeatherService', ['getCurrentWeather']);
        const pSpy = jasmine.createSpyObj('ProductService', ['getAll']);
        const oSpy = jasmine.createSpyObj('OrderService', ['createOrder', 'getMyOrders']);
        const aSpy = jasmine.createSpyObj('AuthService', ['logout']);

        await TestBed.configureTestingModule({
            imports: [DashboardComponent],
            providers: [
                { provide: WeatherService, useValue: wSpy },
                { provide: ProductService, useValue: pSpy },
                { provide: OrderService, useValue: oSpy },
                { provide: AuthService, useValue: aSpy }
            ]
        }).compileComponents();

        weatherSpy = TestBed.inject(WeatherService) as jasmine.SpyObj<WeatherService>;
        productSpy = TestBed.inject(ProductService) as jasmine.SpyObj<ProductService>;
        orderSpy = TestBed.inject(OrderService) as jasmine.SpyObj<OrderService>;
        authSpy = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;

        // Default mock returns
        weatherSpy.getCurrentWeather.and.returnValue(of({ current_weather: { temperature: 25 } }));
        productSpy.getAll.and.returnValue(of([]));
        orderSpy.getMyOrders.and.returnValue(of([]));

        fixture = TestBed.createComponent(DashboardComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should load weather on init', () => {
        expect(weatherSpy.getCurrentWeather).toHaveBeenCalled();
        expect(component.weather).toBeDefined();
    });

    it('should load products on init', () => {
        expect(productSpy.getAll).toHaveBeenCalled();
    });

    it('should call logout', () => {
        component.logout();
        expect(authSpy.logout).toHaveBeenCalled();
    });

    it('should open and close modal', () => {
        const product = { _id: '1', name: 'P1', price: 100 } as any;
        component.openBuyModal(product);
        expect(component.showConfirmModal).toBeTrue();
        expect(component.selectedProduct).toEqual(product);

        component.closeModal();
        expect(component.showConfirmModal).toBeFalse();
        expect(component.selectedProduct).toBeNull();
    });

    it('should confirm purchase successfully', () => {
        const product = { _id: '1', name: 'P1', price: 100 } as any;
        component.selectedProduct = product;
        orderSpy.createOrder.and.returnValue(of({}));
        spyOn(component, 'loadOrders');

        component.confirmPurchase();

        expect(orderSpy.createOrder).toHaveBeenCalled();
        expect(component.successMessage).toContain('Order placed');
        expect(component.loadOrders).toHaveBeenCalled();
    });

    it('should handle purchase error', () => {
        const product = { _id: '1', name: 'P1', price: 100 } as any;
        component.selectedProduct = product;
        orderSpy.createOrder.and.returnValue(throwError(() => ({ error: { message: 'Failed' } })));
        spyOn(window, 'alert');

        component.confirmPurchase();

        expect(window.alert).toHaveBeenCalledWith('Failed');
        expect(component.creatingOrder).toBeFalse();
    });

    it('should get order status', () => {
        const recentOrder = { createdAt: new Date().toISOString(), status: 'pending' };
        expect(component.getOrderStatus(recentOrder)).toBe('pending');

        const oldDate = new Date();
        oldDate.setDate(oldDate.getDate() - 3);
        const oldOrder = { createdAt: oldDate.toISOString(), status: 'pending' };
        expect(component.getOrderStatus(oldOrder)).toBe('completed');
    });
});
