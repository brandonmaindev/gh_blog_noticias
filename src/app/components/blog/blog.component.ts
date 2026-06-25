import { Component, signal } from '@angular/core';
import { NOTICIAS } from '../../db/noticias.db';
import { INew } from '../../interfaces/inew.interface';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-blog',
  imports: [DatePipe],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css',
})
export class BlogComponent {

  misNoticias = signal<INew[]>(NOTICIAS)
}
