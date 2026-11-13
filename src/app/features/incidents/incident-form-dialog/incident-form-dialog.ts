import { Component, inject, signal, OnInit } from '@angular/core';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ReactiveFormsModule, NonNullableFormBuilder, Validators } from '@angular/forms';
import { IncidentService } from '../incident.service';
import { CreateIncident, UpdateIncident, Incident } from '../../../core/models/incident';
import { AuthService } from '../../auth/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

interface DialogData {
  incident?: Incident;
}

@Component({
  selector: 'app-incident-form-dialog',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    ReactiveFormsModule
  ],
  templateUrl: './incident-form-dialog.html',
  styleUrl: './incident-form-dialog.scss'
})
export class IncidentFormDialog implements OnInit {
  private fb = inject(NonNullableFormBuilder);
  private incidentService = inject(IncidentService);
  private dialogRef = inject(MatDialogRef<IncidentFormDialog>);
  private authService = inject(AuthService);
  private snackBar = inject(MatSnackBar);
  private data = inject<DialogData>(MAT_DIALOG_DATA, { optional: true });

  isSubmitting = signal(false);
  isEditMode = signal(false);

  incidentForm = this.fb.group({
    incidentCode: [''],
    incidentName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    productCode: ['', Validators.required],
    productName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    qty: [0, [Validators.required, Validators.min(0)]],
    price: [0, [Validators.required, Validators.min(0)]],
    amount: [0, [Validators.required, Validators.min(0)]],
    purchaseCode: [''],
    recordDate: ['', Validators.required],
    pharmaCode: ['', Validators.required],
    pharmaName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]]
  });

  ngOnInit(): void {
    if (this.data?.incident) {
      this.isEditMode.set(true);
      this.incidentForm.patchValue({
        incidentCode: this.data.incident.incidentCode,
        incidentName: this.data.incident.incidentName,
        productCode: this.data.incident.productCode,
        productName: this.data.incident.productName,
        qty: this.data.incident.qty,
        price: this.data.incident.price,
        amount: this.data.incident.amount,
        purchaseCode: this.data.incident.purchaseCode,
        recordDate: this.data.incident.recordDate,
        pharmaCode: this.data.incident.pharmaCode,
        pharmaName: this.data.incident.pharmaName
      });
    }
  }

  onSubmit(): void {
    if (this.incidentForm.invalid) {
      this.incidentForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    const userAuth = this.authService.getUserAuth();
    const user = userAuth?.username || 'Unknown';

    if (this.isEditMode()) {
      const incidentData: UpdateIncident = {
        incidentCode: this.incidentForm.getRawValue().incidentCode || this.data?.incident?.incidentCode || '',
        incidentName: this.incidentForm.getRawValue().incidentName,
        productCode: this.incidentForm.getRawValue().productCode,
        productName: this.incidentForm.getRawValue().productName,
        amount: this.incidentForm.getRawValue().amount,
        purchaseCode: this.incidentForm.getRawValue().purchaseCode,
        recordDate: this.incidentForm.getRawValue().recordDate,
        pharmaCode: this.incidentForm.getRawValue().pharmaCode,
        pharmaName: this.incidentForm.getRawValue().pharmaName,
        userCode: user,
        userFullname: user
      };

      this.incidentService.updateIncident(incidentData).subscribe({
        next: (response) => {
          this.isSubmitting.set(false);
          this.snackBar.open(response.message || 'Incident mis à jour avec succès', 'Fermer', {
            duration: 3000
          });
          this.dialogRef.close(true);
        },
        error: (error) => {
          this.isSubmitting.set(false);
          this.snackBar.open('Erreur lors de la mise à jour', 'Fermer', {
            duration: 3000
          });
          console.error('Error updating incident:', error);
        }
      });
    } else {
      const incidentData: CreateIncident = this.incidentForm.getRawValue();

      this.incidentService.createIncident(incidentData).subscribe({
        next: (response) => {
          this.isSubmitting.set(false);
          this.snackBar.open(response.message || 'Incident ajouté avec succès', 'Fermer', {
            duration: 3000
          });
          this.dialogRef.close(true);
        },
        error: (error) => {
          this.isSubmitting.set(false);
          this.snackBar.open('Erreur lors de la création', 'Fermer', {
            duration: 3000
          });
          console.error('Error creating incident:', error);
        }
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}
