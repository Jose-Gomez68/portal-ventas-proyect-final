import { Component } from '@angular/core';

// Estructura de los productos
interface Productos {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
}

// Componente
@Component({
  selector: 'app-productos',
  standalone: true,
  templateUrl: './Productos.html',
  styleUrl: './Productos.css'
})

export class ProductosComponent {

  // Lista de productos
  productos: Productos[] = [
    { id: 1, nombre: "Leche", precio: 30, stock: 20 },
    { id: 2, nombre: "Cocacola", precio: 50, stock: 20 },
    { id: 3, nombre: "Fanta 3Lts", precio: 45, stock: 10 },
    { id: 4, nombre: "Pepsi 3Lts", precio: 45, stock: 14 },
    { id: 5, nombre: "Nutrileche 1Lts", precio: 25, stock: 20 },
    { id: 6, nombre: "Pepsi 600ml", precio: 20, stock: 20 },
    { id: 7, nombre: "Coca Cola 600ml", precio: 24, stock: 20 },
    { id: 8, nombre: "Sprite 600ml", precio: 22, stock: 15 },
    { id: 9, nombre: "Galleta Maria", precio: 25, stock: 15 },
    { id: 10, nombre: "Sabritas Original", precio: 25, stock: 20 },
    { id: 11, nombre: "Takis Fuego", precio: 20, stock: 15 },
    { id: 12, nombre: "Chips Fuego", precio: 20, stock: 10 },
    { id: 13, nombre: "Saladitas", precio: 25, stock: 20 },
    { id: 14, nombre: "Gansito", precio: 25, stock: 20 }
  ];

}