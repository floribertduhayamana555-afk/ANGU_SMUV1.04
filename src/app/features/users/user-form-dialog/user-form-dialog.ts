import { Component, inject, signal, OnInit } from '@angular/core';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ReactiveFormsModule, NonNullableFormBuilder, Validators } from '@angular/forms';
import { UserService, RolesListResponse, PharmaciesListResponse } from '../user.service';
import { CreateUserCommand, UpdateUserCommand, UserResponse } from '../../../core/models/user';
import { AuthService } from '../../auth/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

interface DialogData {
  user?: UserResponse;
}

@Component({
  selector: 'app-user-form-dialog',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatInputModule,
    MatSelectModule,
    MatFormFieldModule,
    ReactiveFormsModule
  ],
  templateUrl: './user-form-dialog.html',
  styleUrl: './user-form-dialog.scss'
})
export class UserFormDialog implements OnInit {
  private fb = inject(NonNullableFormBuilder);
  private userService = inject(UserService);
  private dialogRef = inject(MatDialogRef<UserFormDialog>);
  private authService = inject(AuthService);
  private snackBar = inject(MatSnackBar);
  private data = inject<DialogData>(MAT_DIALOG_DATA, { optional: true });

  isSubmitting = signal(false);
  isEditMode = signal(false);
  roles = signal<any[]>([]);
  pharmacies = signal<any[]>([]);
  selectedFile = signal<File | null>(null);

  userForm = this.fb.group({
    username: ['', Validators.required],
    fullname: ['', Validators.required],
    phoneNo: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    countryCode: ['', Validators.required],
    countryName: ['', Validators.required],
    pharmaName: ['', Validators.required],
    pharmaCode: ['', Validators.required],
    password: [''],
    password1: [''],
    roleCode: ['', Validators.required],
    roleName: ['', Validators.required]
  });

  ngOnInit(): void {
    this.loadRoles();
    this.loadPharmacies();
    if (this.data?.user) {
      this.isEditMode.set(true);
      this.userForm.patchValue({
        username: this.data.user.username,
        fullname: this.data.user.fullname,
        phoneNo: this.data.user.phoneNo,
        email: this.data.user.email,
        countryName: this.data.user.countryName,
        pharmaName: this.data.user.pharmaName,
        roleName: this.data.user.roleName
      });
    }
  }

  loadRoles(): void {
    this.userService.getRoles().subscribe({
      next: (response) => {
        console.log('Roles response:', response);
        if (response.success && response.roleResponses) {
          this.roles.set(response.roleResponses);
          console.log('Roles loaded:', response.roleResponses);
        } else {
          console.log('No roles found in response');
        }
      },
      error: (error) => {
        console.error('Error loading roles:', error);
      }
    });
  }

  loadPharmacies(): void {
    this.userService.getPharmacies().subscribe({
      next: (response) => {
        console.log('Pharmacies response:', response);
        if (response.success && response.pharmacyResponses) {
          this.pharmacies.set(response.pharmacyResponses);
          console.log('Pharmacies loaded:', response.pharmacyResponses);
        } else {
          console.log('No pharmacies found in response');
        }
      },
      error: (error) => {
        console.error('Error loading pharmacies:', error);
      }
    });
  }

  onRoleChange(roleCode: string): void {
    this.userService.getRoleByCode(roleCode).subscribe({
      next: (response) => {
        if (response.success && response.roleResponse) {
          this.userForm.patchValue({
            roleName: response.roleResponse.roleName
          });
        }
      },
      error: (error) => {
        console.error('Error fetching role by code:', error);
      }
    });
  }

  onPharmacyChange(pharmacyCode: string): void {
    this.userService.getPharmacyByCode(pharmacyCode).subscribe({
      next: (response) => {
        if (response.success && response.pharmacyResponse) {
          this.userForm.patchValue({
            pharmaName: response.pharmacyResponse.pharmacyName
          });
        }
      },
      error: (error) => {
        console.error('Error fetching pharmacy by code:', error);
      }
    });
  }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.selectedFile.set(input.files[0]);
    }
  }

  onSubmit(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    if (!this.isEditMode() && !this.selectedFile()) {
      this.snackBar.open('La photo de profil est requise', 'Fermer', {
        duration: 3000
      });
      return;
    }

    this.isSubmitting.set(true);
    const formValue = this.userForm.getRawValue();

    if (this.isEditMode()) {
      const userData: UpdateUserCommand = {
        userCode: this.data?.user?.username || '',
        username: formValue.username || '',
        fullname: formValue.fullname || '',
        phoneNo: formValue.phoneNo || '',
        email: formValue.email || '',
        countryCode: formValue.countryCode || '',
        countryName: formValue.countryName || '',
        pharmaName: formValue.pharmaName || '',
        pharmaCode: formValue.pharmaCode || '',
        roleCode: formValue.roleCode || '',
        roleName: formValue.roleName || '',
        image: this.selectedFile() || undefined
      };

      this.userService.updateUser(userData).subscribe({
        next: () => {
          this.isSubmitting.set(false);
          this.snackBar.open('Utilisateur mis à jour avec succès', 'Fermer', {
            duration: 3000
          });
          this.dialogRef.close(true);
        },
        error: (error) => {
          this.isSubmitting.set(false);
          this.snackBar.open('Erreur lors de la mise à jour', 'Fermer', {
            duration: 3000
          });
          console.error('Error updating user:', error);
        }
      });
    } else {
      const userData: CreateUserCommand = {
        username: formValue.username || '',
        fullname: formValue.fullname || '',
        phoneNo: formValue.phoneNo || '',
        email: formValue.email || '',
        countryCode: formValue.countryCode || '',
        countryName: formValue.countryName || '',
        pharmaName: formValue.pharmaName || '',
        pharmaCode: formValue.pharmaCode || '',
        password: formValue.password || '',
        password1: formValue.password1 || '',
        roleCode: formValue.roleCode || '',
        roleName: formValue.roleName || '',
        image: this.selectedFile() || undefined
      };

      this.userService.createUser(userData).subscribe({
        next: () => {
          this.isSubmitting.set(false);
          this.snackBar.open('Utilisateur ajouté avec succès', 'Fermer', {
            duration: 3000
          });
          this.dialogRef.close(true);
        },
        error: (error) => {
          this.isSubmitting.set(false);
          this.snackBar.open('Erreur lors de la création', 'Fermer', {
            duration: 3000
          });
          console.error('Error creating user:', error);
        }
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}
