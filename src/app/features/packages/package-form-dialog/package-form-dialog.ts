import { Component, inject, signal, OnInit } from '@angular/core';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ReactiveFormsModule, NonNullableFormBuilder, Validators } from '@angular/forms';
import { PackageService } from '../package.service';
import { CreatePackge, UpdatePackge, Packge } from '../../../core/models/packge';
import { AuthService } from '../../auth/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

interface DialogData {
  packge?: Packge;
}

@Component({
  selector: 'app-package-form-dialog',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    ReactiveFormsModule
  ],
  templateUrl: './package-form-dialog.html',
  styleUrl: './package-form-dialog.scss'
})
export class PackageFormDialog implements OnInit {
  private fb = inject(NonNullableFormBuilder);
  private packageService = inject(PackageService);
  private dialogRef = inject(MatDialogRef<PackageFormDialog>);
  private authService = inject(AuthService);
  private snackBar = inject(MatSnackBar);
  private data = inject<DialogData>(MAT_DIALOG_DATA, { optional: true });

  isSubmitting = signal(false);
  isEditMode = signal(false);

  packageForm = this.fb.group({
    code: [''],
    packageName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]]
  });

  ngOnInit(): void {
    if (this.data?.packge) {
      this.isEditMode.set(true);
      this.packageForm.patchValue({
        code: this.data.packge.packageCode,
        packageName: this.data.packge.packageName
      });
    }
  }

  onSubmit(): void {
    if (this.packageForm.invalid) {
      this.packageForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    const userAuth = this.authService.getUserAuth();
    const user = userAuth?.username || 'Unknown';

    if (this.isEditMode()) {
      const packageData: UpdatePackge = {
        ...this.packageForm.getRawValue(),
        user
      };

      this.packageService.updatePackage(packageData).subscribe({
        next: (response) => {
          this.isSubmitting.set(false);
          this.snackBar.open(response.message || 'Package mis à jour avec succès', 'Fermer', {
            duration: 3000
          });
          this.dialogRef.close(true);
        },
        error: (error) => {
          this.isSubmitting.set(false);
          this.snackBar.open('Erreur lors de la mise à jour', 'Fermer', {
            duration: 3000
          });
          console.error('Error updating package:', error);
        }
      });
    } else {
      const packageData: CreatePackge = this.packageForm.getRawValue();

      this.packageService.createPackage(packageData).subscribe({
        next: (response) => {
          this.isSubmitting.set(false);
          this.snackBar.open(response.message || 'Package ajouté avec succès', 'Fermer', {
            duration: 3000
          });
          this.dialogRef.close(true);
        },
        error: (error) => {
          this.isSubmitting.set(false);
          this.snackBar.open('Erreur lors de la création', 'Fermer', {
            duration: 3000
          });
          console.error('Error creating package:', error);
        }
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}
