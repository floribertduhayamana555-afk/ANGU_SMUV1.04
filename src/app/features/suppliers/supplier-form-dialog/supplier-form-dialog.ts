import { Component, inject, signal, OnInit } from '@angular/core';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ReactiveFormsModule, NonNullableFormBuilder, Validators } from '@angular/forms';
import { SupplierService } from '../supplier.service';
import { CreateSupplier, UpdateSupplier, Supplier } from '../../../core/models/supplier';
import { AuthService } from '../../auth/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

interface DialogData {
  supplier?: Supplier;
}

@Component({
  selector: 'app-supplier-form-dialog',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    ReactiveFormsModule
  ],
  templateUrl: './supplier-form-dialog.html',
  styleUrl: './supplier-form-dialog.scss'
})
export class SupplierFormDialog implements OnInit {
  private fb = inject(NonNullableFormBuilder);
  private supplierService = inject(SupplierService);
  private dialogRef = inject(MatDialogRef<SupplierFormDialog>);
  private authService = inject(AuthService);
  private snackBar = inject(MatSnackBar);
  private data = inject<DialogData>(MAT_DIALOG_DATA, { optional: true });

  isSubmitting = signal(false);
  isEditMode = signal(false);

  supplierForm = this.fb.group({
    code: [''],
    supplierName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    nickname: [''],
    phoneNo: [''],
    nif: [''],
    rc: [''],
    address: [''],
    routeNo: [''],
    houseNo: ['']
  });

  ngOnInit(): void {
    if (this.data?.supplier) {
      this.isEditMode.set(true);
      this.supplierForm.patchValue({
        code: this.data.supplier.supplierCode,
        supplierName: this.data.supplier.supplierName,
        nickname: this.data.supplier.nickname,
        phoneNo: this.data.supplier.phoneNo,
        nif: this.data.supplier.nif,
        rc: this.data.supplier.rc,
        address: this.data.supplier.address,
        routeNo: this.data.supplier.routeNo,
        houseNo: this.data.supplier.houseNo
      });
    }
  }

  onSubmit(): void {
    if (this.supplierForm.invalid) {
      this.supplierForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    const userAuth = this.authService.getUserAuth();
    const user = userAuth?.username || 'Unknown';

    if (this.isEditMode()) {
      const supplierData: UpdateSupplier = {
        ...this.supplierForm.getRawValue(),
        user
      };

      this.supplierService.updateSupplier(supplierData).subscribe({
        next: (response) => {
          this.isSubmitting.set(false);
          this.snackBar.open(response.message || 'Fournisseur mis à jour avec succès', 'Fermer', {
            duration: 3000
          });
          this.dialogRef.close(true);
        },
        error: (error) => {
          this.isSubmitting.set(false);
          this.snackBar.open('Erreur lors de la mise à jour', 'Fermer', {
            duration: 3000
          });
          console.error('Error updating supplier:', error);
        }
      });
    } else {
      const supplierData: CreateSupplier = this.supplierForm.getRawValue();

      this.supplierService.createSupplier(supplierData).subscribe({
        next: (response) => {
          this.isSubmitting.set(false);
          this.snackBar.open(response.message || 'Fournisseur ajouté avec succès', 'Fermer', {
            duration: 3000
          });
          this.dialogRef.close(true);
        },
        error: (error) => {
          this.isSubmitting.set(false);
          this.snackBar.open('Erreur lors de la création', 'Fermer', {
            duration: 3000
          });
          console.error('Error creating supplier:', error);
        }
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}
