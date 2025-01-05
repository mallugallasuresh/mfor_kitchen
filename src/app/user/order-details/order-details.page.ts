import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { OrderService } from 'src/app/services/order.service';
import { ToastService } from "src/app/services/toast.service";

@Component({
  selector: 'app-order-details',
  templateUrl: './order-details.page.html',
  styleUrls: ['./order-details.page.scss'],
  standalone: false,
})
export class OrderDetailsPage implements OnInit {
  orderData: any;
  order:any;
  constructor(
    private route: ActivatedRoute,
    private orderService: OrderService,
    private router: Router,
    private toastService: ToastService
  ) {}

  ngOnInit() {
    const orderId = this.route.snapshot.paramMap.get('orderId');
    this.loadOrder(orderId);
  }

  loadOrder(id: string | null) {
    if (id) {
      this.orderService.getOrderDetails(+id).subscribe((data) => {
        console.log(data)
        this.orderData = data;
        this.order = this.orderData.order;
      });
    }
  }

  acceptOrder(orderId: number) {
    this.orderService.updateOrderStatus(orderId, 'accepted').subscribe(() => {
      this.loadOrder(this.order.id.toString());
      this.toastService.showToast("Status updated successfully");
    });
  }

  cancelOrder(orderId: number) {
    this.orderService.updateOrderStatus(orderId, 'cancelled').subscribe(() => {
      this.loadOrder(this.order.id.toString());
      this.toastService.showToast("Status updated successfully");
    });
  }

  goBack() {
    this.router.navigate(['/orders']);
  }
}