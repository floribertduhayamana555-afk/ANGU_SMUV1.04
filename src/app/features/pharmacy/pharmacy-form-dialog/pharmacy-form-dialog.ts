import { Component, inject, signal, OnInit } from '@angular/core';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ReactiveFormsModule, NonNullableFormBuilder, Validators } from '@angular/forms';
import { PharmacyService } from '../pharmacy.service';
import { CreatePharmacy, UpdatePharmacy, Pharmacy } from '../../../core/models/pharmacy';
import { AuthService } from '../../auth/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

interface DialogData {
  pharmacy?: Pharmacy;
}

@Component({
  selector: 'app-pharmacy-form-dialog',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    ReactiveFormsModule
  ],
  templateUrl: './pharmacy-form-dialog.html',
  styleUrl: './pharmacy-form-dialog.scss'
})
export class PharmacyFormDialog implements OnInit {
  private fb = inject(NonNullableFormBuilder);
  private pharmacyService = inject(PharmacyService);
  private dialogRef = inject(MatDialogRef<PharmacyFormDialog>);
  private authService = inject(AuthService);
  private snackBar = inject(MatSnackBar);
  private data = inject<DialogData>(MAT_DIALOG_DATA, { optional: true });

  isSubmitting = signal(false);
  isEditMode = signal(false);

  pharmacyForm = this.fb.group({
    code: [''],
    pharmacyName: ['', Validators.required],
    nickname: [''],
    ownerCode: [''],
    ownerFullname: [''],
    address: [''],
    routeNo: [''],
    houseNo: [''],
    phoneNo: [''],
    nif: [''],
    rc: ['']
  });

  ngOnInit(): void {
    if (this.data?.pharmacy) {
      this.isEditMode.set(true);
      this.pharmacyForm.patchValue({
        code: this.data.pharmacy.pharmacyCode,
        pharmacyName: this.data.pharmacy.pharmacyName,
        nickname: this.data.pharmacy.nickname,
        ownerCode: this.data.pharmacy.ownerCode,
        ownerFullname: this.data.pharmacy.ownerFullname,
        address: this.data.pharmacy.address,
        routeNo: this.data.pharmacy.routeNo,
        houseNo: this.data.pharmacy.houseNo,
        phoneNo: this.data.pharmacy.phoneNo,
        nif: this.data.pharmacy.nif,
        rc: this.data.pharmacy.rc
      });
    }
  }

  onSubmit(): void {
    if (this.pharmacyForm.invalid) {
      this.pharmacyForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    const userAuth = this.authService.getUserAuth();
    const user = userAuth?.username || 'Unknown';

    if (this.isEditMode()) {
      const pharmacyData: UpdatePharmacy = {
        ...this.pharmacyForm.getRawValue(),
        user
      };

      this.pharmacyService.updatePharmacy(pharmacyData).subscribe({
        next: (response) => {
          this.isSubmitting.set(false);
          this.snackBar.open(response.message || 'Pharmacie mise à jour avec succès', 'Fermer', {
            duration: 3000
          });
          this.dialogRef.close(true);
        },
        error: (error) => {
          this.isSubmitting.set(false);
          this.snackBar.open('Erreur lors de la mise à jour', 'Fermer', {
            duration: 3000
          });
          console.error('Error updating pharmacy:', error);
        }
      });
    } else {
      const pharmacyData: CreatePharmacy = this.pharmacyForm.getRawValue();

      this.pharmacyService.createPharmacy(pharmacyData).subscribe({
        next: (response) => {
          this.isSubmitting.set(false);
          this.snackBar.open(response.message || 'Pharmacie ajoutée avec succès', 'Fermer', {
            duration: 3000
          });
          this.dialogRef.close(true);
        },
        error: (error) => {
          this.isSubmitting.set(false);
          this.snackBar.open('Erreur lors de la création', 'Fermer', {
            duration: 3000
          });
          console.error('Error creating pharmacy:', error);
        }
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}
