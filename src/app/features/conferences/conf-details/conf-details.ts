import { Component, inject, input, numberAttribute, signal, OnInit } from '@angular/core';
import { ConfServices } from '../../../services/conf-services';
import { Conference } from '../../../models/conference';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-conf-details',
  imports: [CommonModule],
  templateUrl: './conf-details.html',
  styleUrl: './conf-details.css',
})
export class ConfDetails implements OnInit {

  id = input.required({ transform: numberAttribute });

  confService = inject(ConfServices);

  confD = signal<Conference | undefined>(undefined);

  ngOnInit(): void {
    console.log(this.id());

    this.confService.getById(this.id()).subscribe({
      next: (conf) => {
        this.confD.set(conf);
      },
      error: (err) => {
        console.error('Erreur lors du chargement de la conférence :', err);
      }
    });
  }
}