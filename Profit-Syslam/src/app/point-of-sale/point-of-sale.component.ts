import { Component, OnInit } from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

interface CartItem extends Product {
  quantity: number;
}

@Component({
  selector: 'app-point-of-sale',
  templateUrl: './point-of-sale.component.html',
  styleUrls: ['./point-of-sale.component.css']
})
export class PointOfSaleComponent implements OnInit {

  products: Product[] = [
    { id: 1, name: 'Agua Mineral 600ml', price: 15.00, stock: 100 },
    { id: 2, name: 'Barra de Proteína', price: 35.00, stock: 50 },
    { id: 3, name: 'Bebida Energética', price: 45.00, stock: 40 },
    { id: 4, name: 'Toalla Mediana', price: 150.00, stock: 20 },
    { id: 5, name: 'Guantes de Entrenamiento', price: 250.00, stock: 15 },
  ];
  cart: CartItem[] = [];
  
  saleCompleted = false;
  showTicketModal = false;
  ticketData: any = null;

  constructor() { }

  ngOnInit(): void {
  }

  increaseQuantity(productId: number): void {
    const item = this.cart.find(p => p.id === productId);
    if (item) {
      item.quantity++;
    }
  }

  decreaseQuantity(productId: number): void {
    const item = this.cart.find(p => p.id === productId);
    if (item && item.quantity > 1) {
      item.quantity--;
    } else if (item && item.quantity === 1) {
      this.removeItem(productId);
    }
  }

  removeItem(productId: number): void {
    this.cart = this.cart.filter(p => p.id !== productId);
  }

  addToCart(product: Product): void {
    const existingItem = this.cart.find(item => item.id === product.id);
    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.cart.push({ ...product, quantity: 1 });
    }
  }

  get subtotal(): number {
    return this.cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  }

  get tax(): number {
    return this.subtotal * 0.16; // 16% de impuesto
  }

  get total(): number {
    return this.subtotal + this.tax;
  }
  
  finalizeSale(): void {
    if (this.cart.length === 0) return;

    this.ticketData = {
      items: this.cart.map(item => ({
        quantity: item.quantity,
        description: item.name,
        price: item.price
      })),
      subtotal: this.subtotal,
      tax: this.tax,
      total: this.total,
      paymentMethod: 'Efectivo'
    };
    
    this.cart = [];
    this.saleCompleted = true;
  }

  viewReceipt(): void {
    this.showTicketModal = true;
  }

  startNewSale(): void {
    this.cart = [];
    this.saleCompleted = false;
    this.showTicketModal = false;
    this.ticketData = null;
  }
} 