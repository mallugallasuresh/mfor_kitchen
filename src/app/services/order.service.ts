import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private apiUrl = environment.baseUrl + 'api/orders';
  constructor(private http: HttpClient) {}

  // Get all orders
  getOrders(status: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/list/${status}`);
  }

  // Get order details by ID
  getOrderDetails(orderId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${orderId}`);
  }

  // Update order status
  updateOrderStatus(orderId: number, status: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/${orderId}/status`, { status });
  }
}
