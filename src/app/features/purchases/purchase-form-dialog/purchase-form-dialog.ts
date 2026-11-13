import { Component, inject, signal, OnInit } from '@angular/core';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { ReactiveFormsModule, NonNullableFormBuilder, Validators, FormArray } from '@angular/forms';
import { PurchaseService } from '../purchase.service';
import { DrugService } from '../../drugs/drug.service';
import { CreatePurchase, UpdatePurchase, Purchase, CreatePurchaseDetCommand } from '../../../core/models/purchase';
import { AuthService } from '../../auth/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpClient } from '@angular/common/http';
import { provideNativeDateAdapter } from '@angular/material/core';

interface DialogData {
  purchase?: Purchase;
}

@Component({
  selector: 'app-purchase-form-dialog',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatInputModule,
    MatSelectModule,
    MatFormFieldModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule,
    ReactiveFormsModule
  ],
  templateUrl: './purchase-form-dialog.html',
  styleUrl: './purchase-form-dialog.scss'
})
export class PurchaseFormDialog implements OnInit {
  private fb = inject(NonNullableFormBuilder);
  private purchaseService = inject(PurchaseService);
  private drugService = inject(DrugService);
  private http = inject(HttpClient);
  private dialogRef = inject(MatDialogRef<PurchaseFormDialog>);
  private authService = inject(AuthService);
  private snackBar = inject(MatSnackBar);
  private data = inject<DialogData>(MAT_DIALOG_DATA, { optional: true });

  isSubmitting = signal(false);
  isEditMode = signal(false);
  suppliers = signal<any[]>([]);
  drugs = signal<any[]>([]);
  pharmacies = signal<any[]>([]);
  families = signal<any[]>([]);
  units = signal<any[]>([]);
  types = signal<any[]>([]);
  packages = signal<any[]>([]);

  purchaseForm = this.fb.group({
    code: [''],
    invoiceNumber: ['', Validators.required],
    invoiceDate: ['', Validators.required],
    supplierCode: ['', Validators.required],
    supplierName: [''],
    pharmaCode: ['', Validators.required],
    pharmaName: [''],
    qty: [0, Validators.required],
    amount: [0, Validators.required],
    issuedBy: [''],
    recordDate: ['', Validators.required],
    username: [''],
    createPurchaseDetCommands: this.fb.array<CreatePurchaseDetCommand[]>([])
  });

  ngOnInit(): void {
    this.loadSuppliers();
    this.loadDrugs();
    this.loadPharmacies();
    this.loadFamilies();
    this.loadUnits();
    this.loadTypes();
    this.loadPackages();
    if (this.data?.purchase) {
      this.isEditMode.set(true);
      this.purchaseForm.patchValue({
        code: this.data.purchase.purchaseCode,
        invoiceNumber: this.data.purchase.invoiceNumber,
        invoiceDate: this.data.purchase.invoiceDate,
        supplierCode: this.data.purchase.supplierCode,
        supplierName: this.data.purchase.supplierName,
        pharmaCode: this.data.purchase.pharmaCode,
        pharmaName: this.data.purchase.pharmaName,
        qty: this.data.purchase.qty,
        amount: this.data.purchase.amount,
        issuedBy: this.data.purchase.issuedBy,
        recordDate: this.data.purchase.recordDate
      });
    } else {
      this.addPurchaseDet();
    }
  }

  get purchaseDetCommands(): FormArray {
    return this.purchaseForm.get('createPurchaseDetCommands') as FormArray;
  }

  loadSuppliers(): void {
    this.purchaseService.getSuppliers().subscribe({
      next: (response) => {
        if (response.success && response.supplierResponses) {
          this.suppliers.set(response.supplierResponses);
        }
      },
      error: (error) => {
        console.error('Error loading suppliers:', error);
      }
    });
  }

  loadDrugs(): void {
    this.drugService.getDrugs().subscribe({
      next: (response) => {
        if (response.success && response.drugResponses) {
          this.drugs.set(response.drugResponses);
        }
      },
      error: (error) => {
        console.error('Error loading drugs:', error);
      }
    });
  }

  loadPharmacies(): void {
    this.http.get<any>('/api/v1/smu/league/settings/pharmacy/lookup-pharmacy/get-pharmacies').subscribe({
      next: (response) => {
        if (response.success && response.pharmacyResponses) {
          this.pharmacies.set(response.pharmacyResponses);
        }
      },
      error: (error) => {
        console.error('Error loading pharmacies:', error);
      }
    });
  }

  loadFamilies(): void {
    this.http.get<any>('/api/v1/smu/league/settings/family/lookup-family/get-families').subscribe({
      next: (response) => {
        if (response.success && response.familyResponses) {
          this.families.set(response.familyResponses);
        }
      },
      error: (error) => {
        console.error('Error loading families:', error);
      }
    });
  }

  loadUnits(): void {
    this.http.get<any>('/api/v1/smu/league/settings/unit/lookup-unit/get-units').subscribe({
      next: (response) => {
        if (response.success && response.unitResponses) {
          this.units.set(response.unitResponses);
        }
      },
      error: (error) => {
        console.error('Error loading units:', error);
      }
    });
  }

  loadTypes(): void {
    this.http.get<any>('/api/v1/smu/league/settings/type/lookup-type/get-types').subscribe({
      next: (response) => {
        if (response.success && response.typeResponses) {
          this.types.set(response.typeResponses);
        }
      },
      error: (error) => {
        console.error('Error loading types:', error);
      }
    });
  }

  loadPackages(): void {
    this.http.get<any>('/api/v1/smu/league/settings/package/lookup-package/get-packages').subscribe({
      next: (response) => {
        if (response.success && response.packageResponses) {
          this.packages.set(response.packageResponses);
        }
      },
      error: (error) => {
        console.error('Error loading packages:', error);
      }
    });
  }

  onSupplierChange(supplierCode: string): void {
    this.purchaseService.getSupplierByCode(supplierCode).subscribe({
      next: (response) => {
        if (response.success && response.supplierResponse) {
          this.purchaseForm.patchValue({
            supplierName: response.supplierResponse.supplierName
          });
        }
      },
      error: (error) => {
        console.error('Error fetching supplier by code:', error);
      }
    });
  }

  onPharmacyChange(pharmaCode: string): void {
    this.http.put<any>('/api/v1/smu/league/settings/pharmacy/lookup-pharmacy/get-pharmacy-by-code', { code: pharmaCode }).subscribe({
      next: (response) => {
        if (response.success && response.pharmacyResponse) {
          this.purchaseForm.patchValue({
            pharmaName: response.pharmacyResponse.pharmacyName
          });
        }
      },
      error: (error) => {
        console.error('Error fetching pharmacy by code:', error);
      }
    });
  }

  onDrugChange(drugCode: string, index: number): void {
    const selectedDrug = this.drugs().find(drug => drug.drugCode === drugCode);
    if (selectedDrug) {
      const detArray = this.purchaseDetCommands;
      detArray.at(index).patchValue({
        productName: selectedDrug.drugName
      });
    }
  }

  onFamilyChange(familyCode: string, index: number): void {
    const selectedFamily = this.families().find(family => family.familyCode === familyCode);
    if (selectedFamily) {
      const detArray = this.purchaseDetCommands;
      detArray.at(index).patchValue({
        familyName: selectedFamily.familyName
      });
    }
  }

  onUnitChange(unitCode: string, index: number): void {
    const selectedUnit = this.units().find(unit => unit.unitCode === unitCode);
    if (selectedUnit) {
      const detArray = this.purchaseDetCommands;
      detArray.at(index).patchValue({
        unitName: selectedUnit.unitName
      });
    }
  }

  onTypeChange(typeCode: string, index: number): void {
    const selectedType = this.types().find(type => type.typeCode === typeCode);
    if (selectedType) {
      const detArray = this.purchaseDetCommands;
      detArray.at(index).patchValue({
        typeName: selectedType.typeName
      });
    }
  }

  onPackageChange(packageCode: string, index: number): void {
    const selectedPackage = this.packages().find(pkg => pkg.packageCode === packageCode);
    if (selectedPackage) {
      const detArray = this.purchaseDetCommands;
      detArray.at(index).patchValue({
        packageName: selectedPackage.packageName
      });
    }
  }

  addPurchaseDet(): void {
    const purchaseDetGroup = this.fb.group({
      productCode: ['', Validators.required],
      productName: ['', Validators.required],
      price: [0, Validators.required],
      qty: [0, Validators.required],
      expiration: ['', Validators.required],
      lot: ['', Validators.required],
      familyCode: [''],
      familyName: [''],
      unitCode: [''],
      unitName: [''],
      typeCode: [''],
      typeName: [''],
      packageCode: [''],
      packageName: [''],
      dosage: ['']
    });
    this.purchaseDetCommands.push(purchaseDetGroup);
  }

  removePurchaseDet(index: number): void {
    this.purchaseDetCommands.removeAt(index);
  }

  onSubmit(): void {
    if (this.purchaseForm.invalid) {
      this.purchaseForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    const userAuth = this.authService.getUserAuth();
    const user = userAuth?.username || 'Unknown';

    this.purchaseForm.patchValue({ username: user });

    if (this.isEditMode()) {
      const purchaseData: UpdatePurchase = {
        ...this.purchaseForm.getRawValue(),
        user
      };

      this.purchaseService.updatePurchase(purchaseData).subscribe({
        next: (response) => {
          this.isSubmitting.set(false);
          this.snackBar.open(response.message || 'Achat mis à jour avec succès', 'Fermer', {
            duration: 3000
          });
          this.dialogRef.close(true);
        },
        error: (error) => {
          this.isSubmitting.set(false);
          this.snackBar.open('Erreur lors de la mise à jour', 'Fermer', {
            duration: 3000
          });
          console.error('Error updating purchase:', error);
        }
      });
    } else {
      const purchaseData: CreatePurchase = this.purchaseForm.getRawValue();

      this.purchaseService.createPurchase(purchaseData).subscribe({
        next: (response) => {
          this.isSubmitting.set(false);
          this.snackBar.open(response.message || 'Achat ajouté avec succès', 'Fermer', {
            duration: 3000
          });
          this.dialogRef.close(true);
        },
        error: (error) => {
          this.isSubmitting.set(false);
          this.snackBar.open('Erreur lors de la création', 'Fermer', {
            duration: 3000
          });
          console.error('Error creating purchase:', error);
        }
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }

  setLastDayOfMonth(index: number): void {
    const detArray = this.purchaseDetCommands;
    const detGroup = detArray.at(index);
    const currentExpiration = detGroup.get('expiration')?.value;

    let year: number;
    let month: number;

    if (currentExpiration) {
      const date = new Date(currentExpiration);
      year = date.getFullYear();
      month = date.getMonth() + 1;
    } else {
      const now = new Date();
      year = now.getFullYear();
      month = now.getMonth() + 1;
    }

    const lastDay = new Date(year, month, 0);
    detGroup.patchValue({
      expiration: lastDay.toISOString().split('T')[0]
    });
  }

  onExpirationDateChange(event: any, index: number): void {
    if (event.value) {
      const date = new Date(event.value);
      const year = date.getFullYear();
      const month = date.getMonth() + 1;
      const lastDay = new Date(year, month, 0);
      const detArray = this.purchaseDetCommands;
      detArray.at(index).patchValue({
        expiration: lastDay.toISOString().split('T')[0]
      });
    }
  }
}
