import { Component, inject, signal, OnInit } from '@angular/core';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ReactiveFormsModule, NonNullableFormBuilder, Validators } from '@angular/forms';
import { RoleService, PermissionsResponse } from '../role.service';
import { CreateRoleCommand, UpdateRoleCommand, RoleResponse } from '../../../core/models/role';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';

interface DialogData {
  role?: RoleResponse;
}

@Component({
  selector: 'app-role-form-dialog',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatSelectModule
  ],
  templateUrl: './role-form-dialog.html',
  styleUrl: './role-form-dialog.scss'
})
export class RoleFormDialog implements OnInit {
  private fb = inject(NonNullableFormBuilder);
  private roleService = inject(RoleService);
  private dialogRef = inject(MatDialogRef<RoleFormDialog>);
  private snackBar = inject(MatSnackBar);
  private data = inject<DialogData>(MAT_DIALOG_DATA, { optional: true });

  isSubmitting = signal(false);
  isEditMode = signal(false);
  availablePermissions = signal<any[]>([]);

  roleForm = this.fb.group({
    roleName: ['', [Validators.required, Validators.pattern(/^[A-Z0-9_]{2,}$/)]],
    description: ['', [Validators.required, Validators.pattern(/^[A-Za-z0-9_]{5,}$/)]],
    permissions: this.fb.control<string[]>([])
  });

  ngOnInit(): void {
    this.loadPermissions();
    if (this.data?.role) {
      this.isEditMode.set(true);
      this.roleForm.patchValue({
        roleName: this.data.role.roleName,
        description: this.data.role.description,
        permissions: this.data.role.permissions || []
      });
    }
  }

  loadPermissions(): void {
    this.roleService.getPermissions().subscribe({
      next: (response) => {
        if (response.success && response.permissionResponses) {
          this.availablePermissions.set(response.permissionResponses);
        }
      },
      error: (error) => {
        console.error('Error loading permissions:', error);
      }
    });
  }

  onSubmit(): void {
    if (this.roleForm.invalid) {
      this.roleForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    const formValue = this.roleForm.getRawValue();

    if (this.isEditMode()) {
      const roleData: UpdateRoleCommand = {
        roleId: this.data?.role?.roleId || '',
        roleName: formValue.roleName || '',
        permissions: formValue.permissions || []
      };

      this.roleService.updateRole(roleData).subscribe({
        next: () => {
          this.isSubmitting.set(false);
          this.snackBar.open('Rôle mis à jour avec succès', 'Fermer', {
            duration: 3000
          });
          this.dialogRef.close(true);
        },
        error: (error) => {
          this.isSubmitting.set(false);
          this.snackBar.open('Erreur lors de la mise à jour', 'Fermer', {
            duration: 3000
          });
          console.error('Error updating role:', error);
        }
      });
    } else {
      const roleData: CreateRoleCommand = {
        roleName: formValue.roleName || '',
        description: formValue.description || ''
      };

      this.roleService.createRole(roleData).subscribe({
        next: () => {
          this.isSubmitting.set(false);
          this.snackBar.open('Rôle ajouté avec succès', 'Fermer', {
            duration: 3000
          });
          this.dialogRef.close(true);
        },
        error: (error) => {
          this.isSubmitting.set(false);
          this.snackBar.open('Erreur lors de la création', 'Fermer', {
            duration: 3000
          });
          console.error('Error creating role:', error);
        }
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}
