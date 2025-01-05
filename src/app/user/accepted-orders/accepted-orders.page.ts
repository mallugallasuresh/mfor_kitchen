import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { OrderService } from 'src/app/services/order.service';
import { AuthService } from 'src/app/services/auth.service';
import { LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-accepted-orders',
  templateUrl: './accepted-orders.page.html',
  styleUrls: ['./accepted-orders.page.scss'],
  standalone: false,
})
export class AcceptedOrdersPage implements OnInit {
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
    this.orderService.getOrders('accepted').subscribe((data) => {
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
