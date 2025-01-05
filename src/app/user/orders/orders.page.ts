import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { OrderService } from 'src/app/services/order.service';
import { AuthService } from 'src/app/services/auth.service';
import { LoadingController } from '@ionic/angular';
import { ToastService } from "src/app/services/toast.service";
@Component({
  selector: 'app-orders',
  templateUrl: './orders.page.html',
  styleUrls: ['./orders.page.scss'],
  standalone: false,
})
export class OrdersPage implements OnInit {
  orders: any[] = [];
  ordersLoading = false;
  constructor(
    private orderService: OrderService,
    private router: Router,
    private loadingController: LoadingController,
    private authService: AuthService,
    private toastService: ToastService
  ) {}

  ngOnInit() {
    this.loadOrders();
  }

  async loadOrders() {
    this.ordersLoading = true; // Set loading flag to true
    const loading = await this.loadingController.create({
      message: 'Loading Orders...',
    });
    await loading.present();
    this.orderService.getOrders('pending').subscribe((data) => {
      this.orders = data;
      this.ordersLoading = false; // Set loading flag to false once data is loaded
      loading.dismiss(); // Dismiss the loading spinner
    });
  }

  goToOrderDetails(order: any) {
    this.router.navigate(['/order-details', order.id]);
  }

  acceptOrder(event: { stopPropagation: () => void }, orderId: number) {
    event.stopPropagation();
    this.orderService.updateOrderStatus(orderId, 'accepted').subscribe(() => {
      this.loadOrders(); // Reload orders after updating status
      this.toastService.showToast("Status updated successfully");
    });
  }

  cancelOrder(event: { stopPropagation: () => void }, orderId: number) {
    event.stopPropagation();
    this.orderService.updateOrderStatus(orderId, 'cancelled').subscribe(() => {
      this.loadOrders(); // Reload orders after updating status
      this.toastService.showToast("Status updated successfully");
    });
  }

  logout() {
    this.authService.logout();
  }

}
