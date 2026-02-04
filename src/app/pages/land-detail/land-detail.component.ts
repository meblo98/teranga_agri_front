import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { LandService } from '../../services/land.service';
import * as L from 'leaflet';

@Component({
  selector: 'app-land-detail',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './land-detail.component.html',
  styleUrl: './land-detail.component.css'
})
export class LandDetailComponent implements OnInit {
  land: any;
  loading = true;
  private map: any;

  // Contact Modal State
  showContactModal = false;
  contactMessage = '';
  sendingRequest = false;

  constructor(
    private route: ActivatedRoute,
    private landService: LandService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.fetchLand(Number(id));
    }
  }

  fetchLand(id: number): void {
    this.loading = true;
    this.landService.getLandById(id).subscribe({
      next: (data: any) => {
        this.land = data;
        this.loading = false;
        // Initialiser la carte après que la vue soit mise à jour avec les données
        if (this.land && this.land.latitude && this.land.longitude) {
          setTimeout(() => this.initMap(), 100);
        }
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  private initMap(): void {
    if (!this.land.latitude || !this.land.longitude) return;

    const lat = parseFloat(this.land.latitude);
    const lng = parseFloat(this.land.longitude);

    this.map = L.map('map').setView([lat, lng], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(this.map);

    L.marker([lat, lng]).addTo(this.map)
      .bindPopup(this.land.title)
      .openPopup();
  }

  getLandTypeLabel(type: string): string {
    return type === 'sale' ? 'Vente' : 'Location';
  }

  getLandImage(land: any): string {
    const images = [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1589923188900-85dae523342b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1625246333195-bf4045f8f533?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1472141521881-95d0e87e2e39?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80'
    ];
    return images[land.id % images.length];
  }

  openContactModal(): void {
    this.contactMessage = `Bonjour, je suis intéressé par votre terre "${this.land.title}" située à ${this.land.city}. Pouvons-nous en discuter ?`;
    this.showContactModal = true;
  }

  closeContactModal(): void {
    this.showContactModal = false;
  }

  sendContactRequest(): void {
    if (!this.contactMessage.trim()) return;

    this.sendingRequest = true;
    this.landService.sendContactRequest({
      land_id: this.land.id,
      message: this.contactMessage
    }).subscribe({
      next: () => {
        this.sendingRequest = false;
        this.closeContactModal();
        alert('Votre demande de contact a été envoyée avec succès !');
      },
      error: (err) => {
        console.error(err);
        this.sendingRequest = false;
        alert('Erreur lors de l\'envoi : ' + (err.error?.message || 'Une erreur est survenue'));
      }
    });
  }
}
