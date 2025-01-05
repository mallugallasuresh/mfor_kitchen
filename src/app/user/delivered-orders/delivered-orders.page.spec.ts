import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DeliveredOrdersPage } from './delivered-orders.page';

describe('DeliveredOrdersPage', () => {
  let component: DeliveredOrdersPage;
  let fixture: ComponentFixture<DeliveredOrdersPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DeliveredOrdersPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
