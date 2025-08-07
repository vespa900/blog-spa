import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Noticia {
  id: number;
  titulo: string;
  imagen: string;
  cuerpo: string;
  fecha: string;
}

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './blog.html',
  styleUrl: './blog.css'
})
export class Blog {
  titulo = 'Mi Blog';
  noticias: Noticia[] = [];
  nuevaNoticia: Noticia = {
    id: 0,
    titulo: '',
    imagen: '',
    cuerpo: '',
    fecha: ''
  };
  mensajeError: string = '';


  constructor() {
    // Agregar algunas noticias de ejemplo
    this.agregarNoticiaEjemplo();
  }

  agregarNoticia(form?: any) {
    if (!this.nuevaNoticia.titulo || !this.nuevaNoticia.imagen || !this.nuevaNoticia.cuerpo || !this.nuevaNoticia.fecha) {
      this.mensajeError = 'Todos los campos son obligatorios.';
      setTimeout(() => {
        this.mensajeError = '';
      }, 2000);
      return;
    }
    const noticia: Noticia = {
      id: this.noticias.length + 1,
      titulo: this.nuevaNoticia.titulo,
      imagen: this.nuevaNoticia.imagen,
      cuerpo: this.nuevaNoticia.cuerpo,
      fecha: this.nuevaNoticia.fecha || new Date().toISOString().split('T')[0]
    };
    this.noticias.unshift(noticia);
    this.mensajeError = '';
    this.nuevaNoticia = {
      id: 0,
      titulo: '',
      imagen: '',
      cuerpo: '',
      fecha: ''
    };
  }

  eliminarNoticia(id: number) {
    this.noticias = this.noticias.filter(noticia => noticia.id !== id);
  }

  private agregarNoticiaEjemplo() {
    const noticiasEjemplo: Noticia[] = [
      {
        id: 1,
        titulo: 'Bienvenido a mi Blog',
        imagen: 'https://picsum.photos/400/200?random=1',
        cuerpo: 'Este es mi primer artículo en el blog. Aquí puedes compartir tus pensamientos, experiencias y conocimientos con el mundo.',
        fecha: '2024-01-15'
      },
      {
        id: 2,
        titulo: 'Desarrollo Web con Angular',
        imagen: 'https://picsum.photos/400/200?random=2',
        cuerpo: 'Angular es un framework potente para crear aplicaciones web modernas. En este artículo exploraremos sus características principales.',
        fecha: '2024-01-10'
      }
    ];

    this.noticias = noticiasEjemplo;
  }
} 