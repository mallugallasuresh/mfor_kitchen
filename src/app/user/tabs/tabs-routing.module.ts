import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'orders',
        loadChildren: () => import('../orders/orders.module').then(m => m.OrdersPageModule)
      },
      {
        path: 'order-details/:orderId',
        loadChildren: () => import('../order-details/order-details.module').then( m => m.OrderDetailsPageModule)
      },
      {
        path: 'accepted-orders',
        loadChildren: () => import('../accepted-orders/accepted-orders.module').then( m => m.AcceptedOrdersPageModule)
      },
      {
        path: 'delivered-orders',
        loadChildren: () => import('../delivered-orders/delivered-orders.module').then( m => m.DeliveredOrdersPageModule)
      },
      {
        path: '',
        redirectTo: 'orders',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '',
    redirectTo: 'orders',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
})
export class TabsPageRoutingModule {}
