import { EntidadBase } from './entidad-base';

export interface IMascota {
  id: number;
  nombre: string;
  especie: 'Perro' | 'Gato' | 'Otro';
  edad: number;
  unidadEdad: 'años' | 'meses';
  dueno: string;
  telefono: string;
  fechaCreacion: string;
}

export class Mascota extends EntidadBase implements IMascota {
  nombre: string;
  especie: 'Perro' | 'Gato' | 'Otro';
  edad: number;
  unidadEdad: 'años' | 'meses';
  dueno: string;
  telefono: string;

  constructor(
    nombre: string,
    especie: 'Perro' | 'Gato' | 'Otro',
    edad: number,
    unidadEdad: 'años' | 'meses',
    dueno: string,
    telefono: string,
    id?: number
  ) {
    super(id);
    this.nombre = nombre;
    this.especie = especie;
    this.edad = edad;
    this.unidadEdad = unidadEdad || 'años';
    this.dueno = dueno;
    this.telefono = telefono;
  }

  obtenerResumen(): string {
    return `${this.nombre} (${this.especie}, ${this.edad} ${this.unidadEdad}) - Dueño: ${this.dueno}`;
  }
}