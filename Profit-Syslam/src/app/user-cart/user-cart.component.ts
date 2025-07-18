import { Component, OnInit } from '@angular/core';
import { ClientDataService } from '../services/client-data.service';

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

interface CartItem extends Product {
  quantity: number;
}

interface UserCart {
  userId: number;
  userName: string;
  items: CartItem[];
  total: number;
  lastUpdated: Date;
}

@Component({
  selector: 'app-user-cart',
  templateUrl: './user-cart.component.html',
  styleUrls: ['./user-cart.component.css']
})
export class UserCartComponent implements OnInit {

  activeTab: string = 'add-to-cart'; // 'view-carts' o 'add-to-cart'
  
  // Control de pasos para agregar a carrito
  currentStep: number = 1; // 1: Seleccionar Cliente, 2: Agregar Productos, 3: Confirmar

  // Datos de productos disponibles
  products: Product[] = [
    { id: 1, name: 'Agua Mineral 600ml', price: 15.00, stock: 100 },
    { id: 2, name: 'Barra de Proteína', price: 35.00, stock: 50 },
    { id: 3, name: 'Bebida Energética', price: 45.00, stock: 40 },
    { id: 4, name: 'Toalla Mediana', price: 150.00, stock: 20 },
    { id: 5, name: 'Guantes de Entrenamiento', price: 250.00, stock: 15 },
  ];

  // Carritos de usuarios
  userCarts: UserCart[] = [];
  
  // Para agregar productos a carrito
  selectedUserId: number | null = null;
  tempCart: CartItem[] = [];
  
  // Lista de clientes activos
  activeClients: any[] = [];
  filteredClients: any[] = [];
  clientSearchTerm: string = '';

  // Estados de UI
  showSuccessMessage = false;
  successMessage = '';
  
  // Estados para procesar venta
  showPaymentModal = false;
  showTicketModal = false;
  processingCart: UserCart | null = null;
  ticketData: any = null;
  selectedPaymentMethod: string = 'Efectivo';

  constructor(private clientDataService: ClientDataService) { }

  ngOnInit(): void {
    this.loadActiveClients();
    this.loadUserCarts();
  }

  loadActiveClients(): void {
    // Obtener clientes del servicio
    const clients = this.clientDataService.getClients();
    this.activeClients = clients.filter(client => client.status === 'Activo');
    this.filteredClients = [...this.activeClients];
  }

  filterClients(): void {
    if (!this.clientSearchTerm.trim()) {
      this.filteredClients = [...this.activeClients];
    } else {
      const searchTerm = this.clientSearchTerm.toLowerCase().trim();
      this.filteredClients = this.activeClients.filter(client =>
        client.name.toLowerCase().includes(searchTerm) ||
        client.id.toLowerCase().includes(searchTerm)
      );
    }
  }

  clearSearch(): void {
    this.clientSearchTerm = '';
    this.filteredClients = [...this.activeClients];
  }

  loadUserCarts(): void {
    // Por ahora simulamos datos, en producción vendría de un servicio
    this.userCarts = [
      {
        userId: 1,
        userName: 'Juan Pérez',
        items: [
          { id: 1, name: 'Agua Mineral 600ml', price: 15.00, stock: 100, quantity: 2 },
          { id: 2, name: 'Barra de Proteína', price: 35.00, stock: 50, quantity: 1 }
        ],
        total: 65.00,
        lastUpdated: new Date('2024-01-15')
      },
      {
        userId: 2,
        userName: 'María García',
        items: [
          { id: 3, name: 'Bebida Energética', price: 45.00, stock: 40, quantity: 1 }
        ],
        total: 45.00,
        lastUpdated: new Date('2024-01-14')
      }
    ];
  }

  selectUser(userId: number): void {
    this.selectedUserId = userId;
    this.tempCart = [];
    this.currentStep = 2; // Avanzar al paso 2: Agregar Productos
  }

  addProductToTempCart(product: Product): void {
    const existingItem = this.tempCart.find(item => item.id === product.id);
    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.tempCart.push({ ...product, quantity: 1 });
    }
    
    // Si es el primer producto, avanzar al paso 3
    if (this.tempCart.length === 1 && this.currentStep === 2) {
      this.currentStep = 3;
    }
  }

  removeFromTempCart(item: CartItem): void {
    const index = this.tempCart.findIndex(cartItem => cartItem.id === item.id);
    if (index > -1) {
      this.tempCart.splice(index, 1);
    }
    
    // Si no quedan productos, regresar al paso 2
    if (this.tempCart.length === 0) {
      this.currentStep = 2;
    }
  }

  increaseQuantity(item: CartItem): void {
    item.quantity++;
  }

  decreaseQuantity(item: CartItem): void {
    if (item.quantity > 1) {
      item.quantity--;
    } else {
      this.removeFromTempCart(item);
    }
  }

  get tempCartTotal(): number {
    return this.tempCart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  }

  addToUserCart(): void {
    if (!this.selectedUserId || this.tempCart.length === 0) return;

    const selectedClient = this.activeClients.find(c => c.id === this.selectedUserId);
    if (!selectedClient) return;

    // Buscar si ya existe un carrito para este usuario
    let userCart = this.userCarts.find(cart => cart.userId === this.selectedUserId);
    
    if (userCart) {
      // Agregar items al carrito existente
      this.tempCart.forEach(tempItem => {
        const existingItem = userCart!.items.find(item => item.id === tempItem.id);
        if (existingItem) {
          existingItem.quantity += tempItem.quantity;
        } else {
          userCart!.items.push({ ...tempItem });
        }
      });
      userCart.total = userCart.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
      userCart.lastUpdated = new Date();
    } else {
      // Crear nuevo carrito
      this.userCarts.push({
        userId: this.selectedUserId,
        userName: selectedClient.nombre,
        items: [...this.tempCart],
        total: this.tempCartTotal,
        lastUpdated: new Date()
      });
    }

    // Limpiar carrito temporal
    this.tempCart = [];
    this.selectedUserId = null;
    this.currentStep = 1; // Reiniciar al paso 1
    
    // Mostrar mensaje de éxito
    this.showSuccessMessage = true;
    this.successMessage = `Productos agregados al carrito de ${selectedClient.nombre}`;
    setTimeout(() => {
      this.showSuccessMessage = false;
    }, 3000);
  }

  removeItemFromUserCart(cartIndex: number, itemIndex: number): void {
    this.userCarts[cartIndex].items.splice(itemIndex, 1);
    
    // Recalcular total
    this.userCarts[cartIndex].total = this.userCarts[cartIndex].items.reduce(
      (acc, item) => acc + (item.price * item.quantity), 0
    );
    
    // Si no quedan items, eliminar el carrito completo
    if (this.userCarts[cartIndex].items.length === 0) {
      this.userCarts.splice(cartIndex, 1);
    }
  }

  processUserCart(cart: UserCart): void {
    // Mostrar modal de pago en lugar de procesar directamente
    this.processingCart = cart;
    this.showPaymentModal = true;
  }

  confirmPayment(): void {
    if (!this.processingCart) return;

    // Generar datos del ticket
    this.ticketData = {
      items: this.processingCart.items.map(item => ({
        quantity: item.quantity,
        description: item.name,
        price: item.price
      })),
      subtotal: this.processingCart.total / 1.16, // Calcular subtotal sin impuestos
      tax: this.processingCart.total * 0.16 / 1.16, // 16% de impuesto
      total: this.processingCart.total,
      paymentMethod: this.selectedPaymentMethod,
      clientName: this.processingCart.userName,
      saleType: 'Carrito Usuario'
    };
    
    // Remover el carrito después de procesarlo
    const index = this.userCarts.findIndex(c => c.userId === this.processingCart!.userId);
    if (index > -1) {
      this.userCarts.splice(index, 1);
    }
    
    // Cerrar modal de pago y mostrar éxito
    this.showPaymentModal = false;
    
    // Mostrar mensaje de éxito
    this.showSuccessMessage = true;
    this.successMessage = `Venta procesada para ${this.processingCart.userName} - ${this.selectedPaymentMethod}`;
    setTimeout(() => {
      this.showSuccessMessage = false;
    }, 3000);

    // Limpiar datos de procesamiento
    this.processingCart = null;
  }

  cancelPayment(): void {
    this.showPaymentModal = false;
    this.processingCart = null;
  }

  viewReceipt(): void {
    this.showTicketModal = true;
  }

  closeTicketModal(): void {
    this.showTicketModal = false;
    this.ticketData = null;
  }

  getSelectedUserName(): string {
    if (!this.selectedUserId) return '';
    const client = this.activeClients.find(c => c.id === this.selectedUserId);
    return client ? client.nombre : '';
  }

  // Método para navegar manualmente a un paso
  goToStep(step: number): void {
    if (step === 1) {
      this.currentStep = 1;
    } else if (step === 2 && this.selectedUserId) {
      this.currentStep = 2;
    } else if (step === 3 && this.selectedUserId && this.tempCart.length > 0) {
      this.currentStep = 3;
    }
  }

  // Reiniciar el flujo
  resetFlow(): void {
    this.selectedUserId = null;
    this.tempCart = [];
    this.currentStep = 1;
    this.clearSearch();
  }
} 