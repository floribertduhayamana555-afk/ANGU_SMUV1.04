import { Component, inject, signal, OnInit } from '@angular/core';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ReactiveFormsModule, NonNullableFormBuilder, Validators } from '@angular/forms';
import { ShelfService } from '../shelf.service';
import { CreateShelf, UpdateShelf, Shelf } from '../../../core/models/shelf';
import { AuthService } from '../../auth/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

interface DialogData {
  shelf?: Shelf;
}

@Component({
  selector: 'app-shelf-form-dialog',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    ReactiveFormsModule
  ],
  templateUrl: './shelf-form-dialog.html',
  styleUrl: './shelf-form-dialog.scss'
})
export class ShelfFormDialog implements OnInit {
  private fb = inject(NonNullableFormBuilder);
  private shelfService = inject(ShelfService);
  private dialogRef = inject(MatDialogRef<ShelfFormDialog>);
  private authService = inject(AuthService);
  private snackBar = inject(MatSnackBar);
  private data = inject<DialogData>(MAT_DIALOG_DATA, { optional: true });

  isSubmitting = signal(false);
  isEditMode = signal(false);

  shelfForm = this.fb.group({
    code: [''],
    shelfName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]]
  });

  ngOnInit(): void {
    if (this.data?.shelf) {
      this.isEditMode.set(true);
      this.shelfForm.patchValue({
        code: this.data.shelf.shelfCode,
        shelfName: this.data.shelf.shelfName
      });
    }
  }

  onSubmit(): void {
    if (this.shelfForm.invalid) {
      this.shelfForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    const userAuth = this.authService.getUserAuth();
    const user = userAuth?.username || 'Unknown';

    if (this.isEditMode()) {
      const shelfData: UpdateShelf = {
        ...this.shelfForm.getRawValue(),
        user
      };

      this.shelfService.updateShelf(shelfData).subscribe({
        next: (response) => {
          this.isSubmitting.set(false);
          this.snackBar.open(response.message || 'Étagère mise à jour avec succès', 'Fermer', {
            duration: 3000
          });
          this.dialogRef.close(true);
        },
        error: (error) => {
          this.isSubmitting.set(false);
          this.snackBar.open('Erreur lors de la mise à jour', 'Fermer', {
            duration: 3000
          });
          console.error('Error updating shelf:', error);
        }
      });
    } else {
      const shelfData: CreateShelf = this.shelfForm.getRawValue();

      this.shelfService.createShelf(shelfData).subscribe({
        next: (response) => {
          this.isSubmitting.set(false);
          this.snackBar.open(response.message || 'Étagère ajoutée avec succès', 'Fermer', {
            duration: 3000
          });
          this.dialogRef.close(true);
        },
        error: (error) => {
          this.isSubmitting.set(false);
          this.snackBar.open('Erreur lors de la création', 'Fermer', {
            duration: 3000
          });
          console.error('Error creating shelf:', error);
        }
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}
