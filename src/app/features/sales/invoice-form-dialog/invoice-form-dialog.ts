import { Component, inject, signal, OnInit } from '@angular/core';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { ReactiveFormsModule, NonNullableFormBuilder, Validators, FormArray } from '@angular/forms';
import { InvoiceService } from '../invoice.service';
import { CreateInvoiceCommand, CreateInvoiceDetCommand } from '../../../core/models/invoice';
import { AuthService } from '../../auth/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DrugService } from '../../drugs/drug.service';
import { Drug } from '../../../core/models/drug';

@Component({
  selector: 'app-invoice-form-dialog',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatInputModule,
    MatSelectModule,
    MatFormFieldModule,
    MatIconModule,
    ReactiveFormsModule
  ],
  templateUrl: './invoice-form-dialog.html',
  styleUrl: './invoice-form-dialog.scss'
})
export class InvoiceFormDialog implements OnInit {
  private fb = inject(NonNullableFormBuilder);
  private invoiceService = inject(InvoiceService);
  private dialogRef = inject(MatDialogRef<InvoiceFormDialog>);
  private authService = inject(AuthService);
  private snackBar = inject(MatSnackBar);
  private drugService = inject(DrugService);

  isSubmitting = signal(false);
  drugs = signal<Drug[]>([]);
  pharmacies = signal<any[]>([]);

  invoiceForm = this.fb.group({
    pharmaCode: ['', Validators.required],
    pharmaName: ['', Validators.required],
    amount: [0, Validators.required],
    qty: [0, Validators.required],
    username: [''],
    recordDate: ['', Validators.required],
    invoiceDetails: this.fb.array([])
  });

  ngOnInit(): void {
    const userAuth = this.authService.getUserAuth();
    this.invoiceForm.patchValue({
      username: userAuth?.username || 'admin',
      recordDate: new Date().toISOString().split('T')[0]
    });
    this.loadDrugs();
    this.loadPharmacies();
  }

  loadDrugs(): void {
    this.drugService.getDrugs().subscribe({
      next: (response) => {
        if (response.success && response.drugResponses) {
          this.drugs.set(response.drugResponses.filter(d => d.status === '01'));
        }
      },
      error: (error) => {
        console.error('Error loading drugs:', error);
      }
    });
  }

  loadPharmacies(): void {
    this.drugService.getShelves().subscribe({
      next: (response) => {
        if (response.success && response.shelfResponses) {
          this.pharmacies.set(response.shelfResponses);
        }
      },
      error: (error) => {
        console.error('Error loading pharmacies:', error);
      }
    });
  }

  get invoiceDetails(): FormArray {
    return this.invoiceForm.get('invoiceDetails') as FormArray;
  }

  addInvoiceDetail(): void {
    const detailGroup = this.fb.group({
      drugCode: ['', Validators.required],
      drugName: ['', Validators.required],
      qty: [1, [Validators.required, Validators.min(1)]],
      price: [0, [Validators.required, Validators.min(0)]]
    });
    this.invoiceDetails.push(detailGroup);
  }

  removeInvoiceDetail(index: number): void {
    this.invoiceDetails.removeAt(index);
    this.calculateTotals();
  }

  onDrugChange(index: number, drugCode: string): void {
    const drug = this.drugs().find(d => d.drugCode === drugCode);
    if (drug) {
      const detailGroup = this.invoiceDetails.at(index);
      detailGroup.patchValue({
        drugName: drug.drugName,
        price: 0
      });
    }
  }

  onDetailChange(): void {
    this.calculateTotals();
  }

  calculateTotals(): void {
    let totalQty = 0;
    let totalAmount = 0;

    this.invoiceDetails.controls.forEach(control => {
      const qty = control.get('qty')?.value || 0;
      const price = control.get('price')?.value || 0;
      totalQty += qty;
      totalAmount += qty * price;
    });

    this.invoiceForm.patchValue({
      qty: totalQty,
      amount: totalAmount
    });
  }

  onSubmit(): void {
    if (this.invoiceForm.invalid || this.invoiceDetails.length === 0) {
      this.invoiceForm.markAllAsTouched();
      this.snackBar.open('Veuillez remplir tous les champs et ajouter au moins un médicament', 'Fermer', {
        duration: 3000
      });
      return;
    }

    this.isSubmitting.set(true);
    const formValue = this.invoiceForm.getRawValue();

    const createInvoiceDetCommandList: CreateInvoiceDetCommand[] = formValue.invoiceDetails.map(
      (detail: any) => ({
        drugCode: detail.drugCode,
        drugName: detail.drugName,
        qty: detail.qty,
        price: detail.price
      })
    );

    const command: CreateInvoiceCommand = {
      pharmaCode: formValue.pharmaCode,
      pharmaName: formValue.pharmaName,
      amount: formValue.amount,
      qty: formValue.qty,
      username: formValue.username,
      recordDate: formValue.recordDate,
      createInvoiceDetCommandList
    };

    this.invoiceService.createInvoice(command).subscribe({
      next: (response) => {
        this.isSubmitting.set(false);
        this.snackBar.open(response.message || 'Vente créée avec succès', 'Fermer', {
          duration: 3000
        });
        this.dialogRef.close(true);
      },
      error: (error) => {
        this.isSubmitting.set(false);
        this.snackBar.open('Erreur lors de la création', 'Fermer', {
          duration: 3000
        });
        console.error('Error creating invoice:', error);
      }
    });
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}
