import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LandService } from '../../services/land.service';

@Component({
  selector: 'app-add-land',
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './add-land.component.html',
  styleUrl: './add-land.component.css'
})
export class AddLandComponent implements OnInit {
  landForm: FormGroup;
  loading = false;
  isEditMode = false;
  landId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private landService: LandService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.landForm = this.fb.group({
      // Informations générales
      title: ['', Validators.required],
      description: ['', Validators.required],
      surface_area: ['', [Validators.required, Validators.min(0)]],
      price: ['', [Validators.required, Validators.min(0)]],
      type: ['', Validators.required],
      region: ['', Validators.required],
      city: ['', Validators.required],
      coordinates: [''],
      
      // Analyse du sol
      ph: [null, [Validators.min(0), Validators.max(14)]],
      organic_matter: [null, [Validators.min(0), Validators.max(100)]],
      moisture: [null, [Validators.min(0), Validators.max(100)]],
      nitrogen: [null, Validators.min(0)],
      phosphorus: [null, Validators.min(0)],
      potassium: [null, Validators.min(0)],
      recommendations: ['']
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.landId = +params['id'];
        this.loadLandData(this.landId);
      }
    });
  }

  loadLandData(id: number): void {
    this.loading = true;
    this.landService.getLandById(id).subscribe({
      next: (land) => {
        // Préparer les données pour le formulaire
        const formData = {
          ...land,
          coordinates: land.latitude && land.longitude ? `${land.latitude}, ${land.longitude}` : '',
          // Soil analysis data
          ph: land.soil_analysis?.ph,
          organic_matter: land.soil_analysis?.organic_matter,
          moisture: land.soil_analysis?.moisture,
          nitrogen: land.soil_analysis?.nitrogen,
          phosphorus: land.soil_analysis?.phosphorus,
          potassium: land.soil_analysis?.potassium,
          recommendations: land.soil_analysis?.recommendations
        };
        
        this.landForm.patchValue(formData);
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
        alert('Impossible de charger les données de la terre');
        this.router.navigate(['/dashboard']);
      }
    });
  }

  onSubmit() {
    if (this.landForm.valid) {
      this.loading = true;

      // Structurer les données pour l'API
      const formData = { ...this.landForm.value };
      
      // Parse coordinates if provided
      if (formData.coordinates) {
        const parts = formData.coordinates.split(',').map((s: string) => s.trim());
        if (parts.length === 2) {
          formData.latitude = parts[0];
          formData.longitude = parts[1];
        }
      }
      delete formData.coordinates;

      const request = this.isEditMode && this.landId
        ? this.landService.updateLand(this.landId, formData)
        : this.landService.createLand(formData);

      request.subscribe({
        next: () => {
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          console.error(err);
          this.loading = false;
          alert('Erreur lors de l\'enregistrement : ' + (err.error?.message || 'Une erreur est survenue'));
        }
      });
    }
  }
}
