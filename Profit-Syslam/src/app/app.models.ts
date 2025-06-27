export interface Plan {
    id: number;
    name: string;
    categoryId: number;
    price: number;
    description: string;
    duration: number; // en días
}
  
export interface Category {
    id: number;
    name: string;
    description: string;
} 