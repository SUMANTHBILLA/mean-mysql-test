import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API = 'http://localhost:4000/api';

export interface CreateOrderDto {
    productIds: string[];
    totalAmount: number;
    status?: string;
}

@Injectable({
    providedIn: 'root'
})
export class OrderService {
    constructor(private http: HttpClient) { }

    createOrder(dto: CreateOrderDto): Observable<any> {
        return this.http.post(`${API}/orders`, dto);
    }

    getMyOrders(): Observable<any[]> {
        return this.http.get<any[]>(`${API}/orders/my`);
    }
}
