import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LandService } from '../../services/land.service';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  user: any;
  userLands: any[] = [];
  contactRequestsCount = 0;
  loading = false;

  constructor(
    private authService: AuthService,
    private landService: LandService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.user = this.authService.getCurrentUser();
    if (!this.user) {
      this.router.navigate(['/login']);
      return;
    }

    if (this.user.role === 'landowner') {
      this.loadUserLands();
      this.loadContactRequests();
    }
  }

  loadUserLands(): void {
    this.loading = true;
    this.landService.getUserLands().subscribe({
      next: (data) => {
        this.userLands = data;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  loadContactRequests(): void {
    this.landService.getReceivedContactRequests().subscribe({
      next: (data) => {
        this.contactRequestsCount = data.length;
      },
      error: (err) => {
        console.error('Error loading contact requests', err);
      }
    });
  }

  deleteLand(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette terre ?')) {
      this.landService.deleteLand(id).subscribe({
        next: () => {
          this.userLands = this.userLands.filter(land => land.id !== id);
          alert('Terre supprimée avec succès');
        },
        error: (err) => {
          console.error(err);
          alert('Erreur lors de la suppression');
        }
      });
    }
  }
  getLandImage(land: any): string {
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



  getRoleLabel(role: string): string {
    const roleLabels: { [key: string]: string } = {
      'landowner': 'Propriétaire de terre',
      'farmer': 'Agriculteur / Investisseur',
      'technician': 'Technicien Agricole',
      'admin': 'Administrateur'
    };
    return roleLabels[role] || role;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
