import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API = 'http://localhost:4000/api';

export interface Product {
    _id?: string;
    name: string;
    price: number;
    description?: string;
    createdAt?: string;
}

@Injectable({
    providedIn: 'root'
})
export class ProductService {
    constructor(private http: HttpClient) { }

    create(product: Partial<Product>): Observable<Product> {
        return this.http.post<Product>(`${API}/products`, product);
    }

    getAll(): Observable<Product[]> {
        return this.http.get<Product[]>(`${API}/products`);
    }

    getById(id: string): Observable<Product> {
        return this.http.get<Product>(`${API}/products/${id}`);
    }

    update(id: string, data: Partial<Product>): Observable<Product> {
        return this.http.put<Product>(`${API}/products/${id}`, data);
    }

    delete(id: string): Observable<any> {
        return this.http.delete(`${API}/products/${id}`);
    }
}
