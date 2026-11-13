import { Component, inject, signal, OnInit } from '@angular/core';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ReactiveFormsModule, NonNullableFormBuilder, Validators } from '@angular/forms';
import { DrugService } from '../drug.service';
import { CreateDrug, UpdateDrug, Drug } from '../../../core/models/drug';
import { AuthService } from '../../auth/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

interface DialogData {
  drug?: Drug;
}

@Component({
  selector: 'app-drug-form-dialog',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatInputModule,
    MatSelectModule,
    MatFormFieldModule,
    ReactiveFormsModule
  ],
  templateUrl: './drug-form-dialog.html',
  styleUrl: './drug-form-dialog.scss'
})
export class DrugFormDialog implements OnInit {
  private fb = inject(NonNullableFormBuilder);
  private drugService = inject(DrugService);
  private dialogRef = inject(MatDialogRef<DrugFormDialog>);
  private authService = inject(AuthService);
  private snackBar = inject(MatSnackBar);
  private data = inject<DialogData>(MAT_DIALOG_DATA, { optional: true });

  isSubmitting = signal(false);
  isEditMode = signal(false);
  shelves = signal<any[]>([]);

  drugForm = this.fb.group({
    code: [''],
    drugName: ['', Validators.required],
    shelfCode: ['', Validators.required],
    shelfName: ['', Validators.required],
    shelfId: [''],
    dosage: ['', Validators.required],
    genericName: ['', Validators.required],
    grpMedicine: ['', Validators.required]
  });

  ngOnInit(): void {
    this.loadShelves();
    if (this.data?.drug) {
      this.isEditMode.set(true);
      this.drugForm.patchValue({
        code: this.data.drug.drugCode,
        drugName: this.data.drug.drugName,
        shelfCode: this.data.drug.shelfCode,
        shelfName: this.data.drug.shelfName,
        dosage: this.data.drug.dosage,
        genericName: this.data.drug.genericName,
        grpMedicine: this.data.drug.grpMedicine
      });
    }
  }

  loadShelves(): void {
    this.drugService.getShelves().subscribe({
      next: (response) => {
        if (response.success && response.shelfResponses) {
          this.shelves.set(response.shelfResponses);
        }
      },
      error: (error) => {
        console.error('Error loading shelves:', error);
      }
    });
  }

  onShelfChange(shelfCode: string): void {
    this.drugService.getShelfByCode(shelfCode).subscribe({
      next: (response) => {
        if (response.success && response.shelfResponse) {
          this.drugForm.patchValue({
            shelfName: response.shelfResponse.shelfName,
            shelfId: response.shelfResponse.shelfId
          });
        }
      },
      error: (error) => {
        console.error('Error fetching shelf by code:', error);
      }
    });
  }

  onSubmit(): void {
    if (this.drugForm.invalid) {
      this.drugForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    const userAuth = this.authService.getUserAuth();
    const user = userAuth?.username || 'Unknown';

    if (this.isEditMode()) {
      const drugData: UpdateDrug = {
        ...this.drugForm.getRawValue(),
        user
      };

      this.drugService.updateDrug(drugData).subscribe({
        next: (response) => {
          this.isSubmitting.set(false);
          this.snackBar.open(response.message || 'Médicament mis à jour avec succès', 'Fermer', {
            duration: 3000
          });
          this.dialogRef.close(true);
        },
        error: (error) => {
          this.isSubmitting.set(false);
          this.snackBar.open('Erreur lors de la mise à jour', 'Fermer', {
            duration: 3000
          });
          console.error('Error updating drug:', error);
        }
      });
    } else {
      const drugData: CreateDrug = this.drugForm.getRawValue();

      this.drugService.createDrug(drugData).subscribe({
        next: (response) => {
          this.isSubmitting.set(false);
          this.snackBar.open(response.message || 'Médicament ajouté avec succès', 'Fermer', {
            duration: 3000
          });
          this.dialogRef.close(true);
        },
        error: (error) => {
          this.isSubmitting.set(false);
          this.snackBar.open('Erreur lors de la création', 'Fermer', {
            duration: 3000
          });
          console.error('Error creating drug:', error);
        }
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}
