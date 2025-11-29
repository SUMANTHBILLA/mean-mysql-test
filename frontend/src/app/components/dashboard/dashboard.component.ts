import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherService } from '../../services/weather.service';
import { ProductService, Product } from '../../services/product.service';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';
import { finalize } from 'rxjs/operators';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './dashboard.component.html',
    styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
    weather: any = null;
    products: Product[] = [];
    orders: any[] = [];
    successMessage = '';


    loadingWeather = false;
    loadingProducts = false;
    creatingOrder = false;


    showConfirmModal = false;
    selectedProduct: Product | null = null;

    constructor(
        private weatherSvc: WeatherService,
        private productSvc: ProductService,
        private orderSvc: OrderService,
        private auth: AuthService
    ) { }

    ngOnInit() {
        this.loadWeather();
        this.loadProducts();
        this.loadOrders();
    }

    loadWeather() {
        this.loadingWeather = true;
        this.weatherSvc.getCurrentWeather()
            .pipe(finalize(() => setTimeout(() => { this.loadingWeather = false; }, 500)))
            .subscribe({
                next: (data) => { this.weather = data; },
                error: (err) => { console.error(err); }
            });
    }

    loadProducts() {
        this.loadingProducts = true;
        this.productSvc.getAll()
            .pipe(finalize(() => setTimeout(() => { this.loadingProducts = false; }, 500)))
            .subscribe({
                next: (res) => { this.products = res; },
                error: (err) => { console.error(err); }
            });
    }

    loadOrders() {
        this.orderSvc.getMyOrders().subscribe({
            next: (res) => { this.orders = res; },
            error: (err) => { console.error(err); }
        });
    }

    openBuyModal(product: Product) {
        this.selectedProduct = product;
        this.showConfirmModal = true;
    }

    closeModal() {
        this.showConfirmModal = false;
        this.selectedProduct = null;
    }


    confirmPurchase() {
        if (!this.selectedProduct) return;

        this.creatingOrder = true;
        const dto = { productIds: [this.selectedProduct._id!], totalAmount: this.selectedProduct.price };

        this.orderSvc.createOrder(dto).subscribe({
            next: () => {
                this.creatingOrder = false;
                this.closeModal();




                this.successMessage = 'Order placed successfully! 🚀';
                this.loadOrders();


                setTimeout(() => {
                    this.successMessage = '';
                }, 3000);
            },
            error: (err) => {
                this.creatingOrder = false;
                alert(err?.error?.message || 'Failed to create order');
            }
        });
    }
    getOrderStatus(order: any): string {
        const diff = new Date().getTime() - new Date(order.createdAt).getTime();
        return (diff / 36e5) > 48 ? 'completed' : order.status;
    }

    logout() {
        this.auth.logout();
    }
}