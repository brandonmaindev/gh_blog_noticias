import { Component, signal } from '@angular/core';
import { NOTICIAS } from '../../db/noticias.db';
import { INew } from '../../interfaces/inew.interface';

@Component({
  selector: 'app-blog',
  imports: [],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css',
})
export class BlogComponent {

  misNoticias = signal<INew[]>(NOTICIAS)
}
