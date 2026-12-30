import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../../models/conference';
import { Card } from '../../../core/card/card';
import { Favorite } from '../../../core/favorite/favorite';
import { ConfServices } from '../../../services/conf-services';

@Component({
  selector: 'app-conference-list',
  imports: [CommonModule, FormsModule, Card, Favorite],
  templateUrl: './conferencelist.html',
  styleUrl: './conferencelist.css',
})
export class Conferencelist implements OnInit {

  x = signal(1);

  title: string = 'Liste des conférences';

  searchItem: string = '';

  favoritesListe = signal<Conference[]>([]);

  confList = signal<Conference[]>([]);

  private confService = inject(ConfServices);

  constructor() {
    this.x.set(2);
    console.log(this.x());
  }

  ngOnInit(): void {

    this.confService.getList().subscribe({

      next: (data) => {
        console.log('Conférences récupérées :', data);
        this.confList.set(data);
      },

      error: (err) => {
        console.error('Erreur lors du chargement des conférences :', err);
      }

    });

  }

  // Ajouter une conférence aux favoris
  addToFavorites(conf: Conference): void {

    if (this.favoritesListe().some(c => c.id === conf.id)) {

      alert('Cette conférence est déjà dans votre liste de favoris.');

    } else {

      this.favoritesListe.update(list => [...list, conf]);

    }

  }

  // Ajouter un like et sauvegarder dans JSON Server
  liker(idconf: number): void {

    const conf = this.confList().find(c => c.id === idconf);

    if (!conf) {
      console.error('Conférence introuvable :', idconf);
      return;
    }

    const newLikes = Number(conf.nbLikes) + 1;

    this.confService.updateLikes(idconf, newLikes).subscribe({

      next: (updatedConf) => {

        this.confList.update(confs =>
          confs.map(c =>
            c.id === idconf ? updatedConf : c
          )
        );

      },

      error: (err) => {
        console.error('Erreur lors de la mise à jour des likes :', err);
      }

    });

  }

  // Rechercher une conférence par titre
  search(): Conference[] {

    return this.confList().filter(conf =>
      conf.titre.toLowerCase().includes(this.searchItem.toLowerCase())
    );

  }

}