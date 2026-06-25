import { Component, signal } from '@angular/core';
import { NOTICIAS } from '../../db/noticias.db';
import { INew } from '../../interfaces/inew.interface';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-blog',
  imports: [DatePipe, FormsModule],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css',
})
export class BlogComponent {

  misNoticias = signal<INew[]>(NOTICIAS)

  nuevaNoticia: INew = {titulo:"", imagen: "", texto: "", fecha: "" }


  getDataNew(){
    console.log(this.nuevaNoticia)

    
    if (this.nuevaNoticia.titulo != "" && this.nuevaNoticia.imagen != "" && this.nuevaNoticia.texto != "" && this.nuevaNoticia.fecha != "") {
      this.misNoticias.update(noticia => [...noticia, this.nuevaNoticia] )

      this.nuevaNoticia = {titulo:"", imagen: "", texto: "", fecha: "" }

    }else{
      alert("Todos los campos son obligatorios")
    }


  }

}
