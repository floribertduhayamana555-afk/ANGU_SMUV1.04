import { Component, inject, signal, OnInit } from '@angular/core';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ReactiveFormsModule, NonNullableFormBuilder, Validators } from '@angular/forms';
import { UnitService } from '../unit.service';
import { CreateUnit, UpdateUnit, Unit } from '../../../core/models/unit';
import { AuthService } from '../../auth/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

interface DialogData {
  unit?: Unit;
}

@Component({
  selector: 'app-unit-form-dialog',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    ReactiveFormsModule
  ],
  templateUrl: './unit-form-dialog.html',
  styleUrl: './unit-form-dialog.scss'
})
export class UnitFormDialog implements OnInit {
  private fb = inject(NonNullableFormBuilder);
  private unitService = inject(UnitService);
  private dialogRef = inject(MatDialogRef<UnitFormDialog>);
  private authService = inject(AuthService);
  private snackBar = inject(MatSnackBar);
  private data = inject<DialogData>(MAT_DIALOG_DATA, { optional: true });

  isSubmitting = signal(false);
  isEditMode = signal(false);

  unitForm = this.fb.group({
    code: [''],
    unitName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]]
  });

  ngOnInit(): void {
    if (this.data?.unit) {
      this.isEditMode.set(true);
      this.unitForm.patchValue({
        code: this.data.unit.unitCode,
        unitName: this.data.unit.unitName
      });
    }
  }

  onSubmit(): void {
    if (this.unitForm.invalid) {
      this.unitForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    const userAuth = this.authService.getUserAuth();
    const user = userAuth?.username || 'Unknown';

    if (this.isEditMode()) {
      const unitData: UpdateUnit = {
        ...this.unitForm.getRawValue(),
        user
      };

      this.unitService.updateUnit(unitData).subscribe({
        next: (response) => {
          this.isSubmitting.set(false);
          this.snackBar.open(response.message || 'Unité mise à jour avec succès', 'Fermer', {
            duration: 3000
          });
          this.dialogRef.close(true);
        },
        error: (error) => {
          this.isSubmitting.set(false);
          this.snackBar.open('Erreur lors de la mise à jour', 'Fermer', {
            duration: 3000
          });
          console.error('Error updating unit:', error);
        }
      });
    } else {
      const unitData: CreateUnit = this.unitForm.getRawValue();

      this.unitService.createUnit(unitData).subscribe({
        next: (response) => {
          this.isSubmitting.set(false);
          this.snackBar.open(response.message || 'Unité ajoutée avec succès', 'Fermer', {
            duration: 3000
          });
          this.dialogRef.close(true);
        },
        error: (error) => {
          this.isSubmitting.set(false);
          this.snackBar.open('Erreur lors de la création', 'Fermer', {
            duration: 3000
          });
          console.error('Error creating unit:', error);
        }
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}
