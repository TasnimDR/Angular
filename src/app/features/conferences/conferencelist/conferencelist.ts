import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Card } from '../../../core/card/card';
import { Favorite } from '../../../core/favorite/favorite';
import { Conference } from '../../../models/conference';
import { ConfServices } from '../../../services/conf-services';

@Component({
  selector: 'app-conferencelist',
  imports: [CommonModule, FormsModule, Card, Favorite],
  templateUrl: './conferencelist.html',
  styleUrl: './conferencelist.css',
})
export class Conferencelist implements OnInit {

  confService = inject(ConfServices);

  x = signal(1);

  title: string = 'Liste des conférences';

  searchItem: string = '';

  favoritesListe = signal<Conference[]>([]);

  constructor() {
    this.x.set(2);
    console.log(this.x());
  }

  ngOnInit(): void {
    this.confService.getList().subscribe({
      next: (confs) => {
        this.confService.confList.set(confs);
      },
      error: (err) => {
        console.error('Erreur lors du chargement des conférences :', err);
      }
    });
  }

  addToFavorites(conf: Conference): void {
    if (!this.favoritesListe().some(fav => fav.id === conf.id)) {
      this.favoritesListe.update(favs => [...favs, conf]);
    } else {
      alert('Cette conférence est déjà dans vos favoris !');
    }
  }

  liker(confId: number): void {

    const conf = this.confService.confList().find(c => c.id === confId);

    if (!conf) {
      return;
    }

    const newLikes = conf.nbLikes + 1;

    this.confService.updateLikes(confId, newLikes).subscribe({
      next: () => {
        this.confService.confList.update(confs =>
          confs.map(c =>
            c.id === confId ? { ...c, nbLikes: newLikes } : c
          )
        );
      },
      error: (err) => {
        console.error('Erreur lors de la mise à jour des likes :', err);
      }
    });
  }

  search(): Conference[] {
    return this.confService.confList().filter(conf =>
      conf.titre.toLowerCase().includes(this.searchItem.toLowerCase())
    );
  }
}