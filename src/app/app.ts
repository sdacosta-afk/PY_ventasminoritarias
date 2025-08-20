import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  // estado inicial
  titulo = signal('Bienvenido al Sistema POS');
  descripcion = signal('Aquí podrá gestionar clientes, productos, inventario, ventas y mucho más para todas las sucursales.');
  
  // opción activa
  opcionActiva = signal('Inicio');

  cambiarContenido(titulo: string, descripcion: string) {
    this.titulo.set(titulo);
    this.descripcion.set(descripcion);
    this.opcionActiva.set(titulo);
  }
  
}

