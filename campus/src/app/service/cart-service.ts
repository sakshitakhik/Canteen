import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: any[] = [];
  private orders: any[] = [];
  private nextOrderId = 1;
  navigate: any;

getCartLength(){
  return this.cartItems.length;
}
  checkUser() {
    return sessionStorage.getItem('userName');
  }
  getItems() {
    return this.cartItems;
  }

  addItem(item: any) {
    const existing = this.cartItems.find(i => i.name === item.name);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.cartItems.push({ ...item, quantity: 1 });
    }
  }

  removeItem(index: number) {
    this.cartItems.splice(index, 1);
  }

  clearCart() {
    this.cartItems = [];
  }

  getTotal(): number {
    return this.cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity, 0
    );
  }

  placeOrder() {
    const newOrder = {
      id: this.nextOrderId++,
      items: this.cartItems.map(i => `${i.name}(x${i.quantity})`),
      total: this.getTotal(),
      status: 'Pending',
      date: new Date()
    };
    this.orders.push(newOrder);
    this.clearCart();
    return newOrder;

  }

  getOrders() {
    return this.orders;
  }
}
