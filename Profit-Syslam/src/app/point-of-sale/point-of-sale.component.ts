import { Component, OnInit } from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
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

  products: Product[] = [];
  cart: CartItem[] = [];
  
  constructor() { }

  ngOnInit(): void {
    // Datos de ejemplo para productos
    this.products = [
      { id: 1, name: 'Agua Embotellada', price: 1.00, imageUrl: 'assets/water.png' },
      { id: 2, name: 'Barra de Proteína', price: 2.50, imageUrl: 'assets/protein-bar.png' },
      { id: 3, name: 'Bebida Energética', price: 3.00, imageUrl: 'assets/energy-drink.png' },
      { id: 4, name: 'Toalla Pequeña', price: 5.00, imageUrl: 'assets/towel.png' },
    ];
  }

  addToCart(product: Product): void {
    const existingItem = this.cart.find(item => item.id === product.id);
    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.cart.push({ ...product, quantity: 1 });
    }
  }

  getCartTotal(): number {
    return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  finalizeSale(): void {
    // Lógica para finalizar la venta
    alert(`Venta finalizada por un total de: ${this.getCartTotal().toFixed(2)}€`);
    this.cart = []; // Vaciar carrito
  }
} 