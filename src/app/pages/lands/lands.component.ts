import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LandService } from '../../services/land.service';

@Component({
  selector: 'app-lands',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './lands.component.html',
  styleUrl: './lands.component.css'
})
export class LandsComponent implements OnInit {
  lands: any[] = [];
  filteredLands: any[] = [];
  loading = true;
  searchTerm = '';
  filters = {
    region: '',
    type: ''
  };

  constructor(private landService: LandService) {}

  ngOnInit(): void {
    this.fetchLands();
  }

  fetchLands(): void {
    this.loading = true;
    this.landService.getLands(this.filters).subscribe({
      next: (data: any) => {
        this.lands = data;
        this.applySearch();
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  onFilterChange(): void {
    this.fetchLands();
  }

  applySearch(): void {
    if (!this.searchTerm) {
      this.filteredLands = this.lands;
    } else {
      const term = this.searchTerm.toLowerCase();
      this.filteredLands = this.lands.filter(land => 
        land.title.toLowerCase().includes(term) || 
        land.description.toLowerCase().includes(term) ||
        land.city.toLowerCase().includes(term)
      );
    }
  }

  getLandTypeLabel(type: string): string {
    return type === 'sale' ? 'Vente' : 'Location';
  }

  getLandImage(land: any): string {
    // Utiliser une image basée sur l'ID pour avoir toujours la même image pour une même terre
    const images = [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1589923188900-85dae523342b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1625246333195-bf4045f8f533?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1472141521881-95d0e87e2e39?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    ];
    return images[land.id % images.length];
  }
}
