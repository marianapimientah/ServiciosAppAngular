import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './servicios.html',
  styleUrl: './servicios.css',
})
export class Servicios implements OnInit {

  servicios: any[] = [];
  nuevoServicio: string = '';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any[]>('servicios.json')
      .subscribe(data => {
        this.servicios = data;
      });
  }

  agregarServicio() {
    if (!this.nuevoServicio) return;

    const nuevo = {
      nombre: this.nuevoServicio,
      descripcion: 'Servicio agregado manualmente',
      imagen: 'https://via.placeholder.com/150'
    };

    this.servicios.push(nuevo);

    this.nuevoServicio = ''; // limpiar input
  }
}