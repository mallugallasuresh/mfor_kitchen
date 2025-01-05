import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AcceptedOrdersPage } from './accepted-orders.page';

describe('AcceptedOrdersPage', () => {
  let component: AcceptedOrdersPage;
  let fixture: ComponentFixture<AcceptedOrdersPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AcceptedOrdersPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
