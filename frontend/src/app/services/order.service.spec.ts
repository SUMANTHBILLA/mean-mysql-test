import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { OrderService } from './order.service';

describe('OrderService', () => {
    let service: OrderService;
    let httpMock: HttpTestingController;

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [HttpClientTestingModule],
            providers: [OrderService]
        });
        service = TestBed.inject(OrderService);
        httpMock = TestBed.inject(HttpTestingController);
    });

    afterEach(() => {
        httpMock.verify();
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should create an order', () => {
        const orderData = { productIds: ['1'], totalAmount: 100 };
        const mockResponse = { _id: 'o1', ...orderData };

        service.createOrder(orderData).subscribe((order: any) => {
            expect(order).toEqual(mockResponse);
        });

        const req = httpMock.expectOne('http://localhost:4000/api/orders');
        expect(req.request.method).toBe('POST');
        expect(req.request.body).toEqual(orderData);
        req.flush(mockResponse);
    });

    it('should get my orders', () => {
        const mockOrders = [{ _id: 'o1', productIds: ['1'], totalAmount: 100 }];

        service.getMyOrders().subscribe((orders: any[]) => {
            expect(orders.length).toBe(1);
            expect(orders).toEqual(mockOrders);
        });

        const req = httpMock.expectOne('http://localhost:4000/api/orders/my');
        expect(req.request.method).toBe('GET');
        req.flush(mockOrders);
    });
});
