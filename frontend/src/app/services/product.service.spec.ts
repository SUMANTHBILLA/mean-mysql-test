import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ProductService } from './product.service';

describe('ProductService', () => {
    let service: ProductService;
    let httpMock: HttpTestingController;

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [HttpClientTestingModule],
            providers: [ProductService]
        });
        service = TestBed.inject(ProductService);
        httpMock = TestBed.inject(HttpTestingController);
    });

    afterEach(() => {
        httpMock.verify();
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should get products', () => {
        const mockProducts = [{ _id: '1', name: 'P1', price: 100 }];

        service.getAll().subscribe((products: any[]) => {
            expect(products.length).toBe(1);
            expect(products).toEqual(mockProducts);
        });

        const req = httpMock.expectOne('http://localhost:4000/api/products');
        expect(req.request.method).toBe('GET');
        req.flush(mockProducts);
    });

    it('should create a product', () => {
        const newProduct = { name: 'P2', price: 200 };
        const mockResponse = { _id: '2', ...newProduct };

        service.create(newProduct).subscribe((product: any) => {
            expect(product).toEqual(mockResponse);
        });

        const req = httpMock.expectOne('http://localhost:4000/api/products');
        expect(req.request.method).toBe('POST');
        expect(req.request.body).toEqual(newProduct);
        req.flush(mockResponse);
    });
});
