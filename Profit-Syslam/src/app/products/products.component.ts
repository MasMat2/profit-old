import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {

  activeTab: string = 'categories'; // Pestaña activa por defecto

  // Datos de ejemplo
  products: any[] = [];
  categories: any[] = [];

  constructor() { }

  ngOnInit(): void {
    this.categories = [
      { id: 1, name: 'Bebidas' },
      { id: 2, name: 'Barras Energéticas' },
      { id: 3, name: 'Suplementos' }
    ];

    this.products = [
      { id: 101, name: 'Agua Embotellada 500ml', categoryId: 1, price: 1.00, stock: 150 },
      { id: 102, name: 'Bebida Isotónica', categoryId: 1, price: 2.50, stock: 80 },
      { id: 201, name: 'Barra de Proteína Chocolate', categoryId: 2, price: 3.00, stock: 60 },
      { id: 301, name: 'Creatina Monohidratada 300g', categoryId: 3, price: 25.00, stock: 30 }
    ];
  }

  getCategoryName(categoryId: number): string {
    const category = this.categories.find(c => c.id === categoryId);
    return category ? category.name : 'Sin categoría';
  }
} 