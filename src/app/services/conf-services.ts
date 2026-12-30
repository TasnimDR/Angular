
import { inject, Injectable, signal } from '@angular/core';
import { Conference } from '../models/conference';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ConfServices {

  http = inject(HttpClient);
  URL = 'http://localhost:3000/conferences';

  // Liste des conférences stockée dans un Signal
  confList = signal<Conference[]>([]);

  // Récupérer la liste des conférences
  getList() {
    return this.http.get<Conference[]>(this.URL);
  }

  // Récupérer une conférence par ID
  getById(id: number) {
    return this.http.get<Conference>(`${this.URL}/${id}`);
  }

  // Modifier le nombre de likes
  updateLikes(id: number, nbLikes: number) {
    return this.http.patch<Conference>(
      `${this.URL}/${id}`,
      { nbLikes }
    );
  }
}
