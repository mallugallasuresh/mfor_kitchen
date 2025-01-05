import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { OrderService } from 'src/app/services/order.service';
import { AuthService } from 'src/app/services/auth.service';
import { LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-delivered-orders',
  templateUrl: './delivered-orders.page.html',
  styleUrls: ['./delivered-orders.page.scss'],
  standalone: false,
})
export class DeliveredOrdersPage implements OnInit {
  orders: any[] = [];
  ordersLoading = false;
  constructor(
    private orderService: OrderService,
    private router: Router,
    private loadingController: LoadingController,
    private authService: AuthService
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
    this.orderService.getOrders('delivered').subscribe((data) => {
      this.orders = data;
      this.ordersLoading = false; // Set loading flag to false once data is loaded
      loading.dismiss(); // Dismiss the loading spinner
    });
  }

  goToOrderDetails(order: any) {
    this.router.navigate(['/order-details', order.id]);
  }

  logout() {
    this.authService.logout();
  }
}
