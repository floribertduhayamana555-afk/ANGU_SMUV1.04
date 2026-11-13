import { Component, inject, OnInit, AfterViewInit, signal, computed, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RoleService } from './role.service';
import { RoleResponse } from '../../core/models/role';
import { RoleFormDialog } from './role-form-dialog/role-form-dialog';

@Component({
  imports: [MatTableModule, MatButtonModule, MatIconModule, MatInputModule, MatFormFieldModule, MatSortModule, MatPaginatorModule, MatDialogModule, MatMenuModule, MatTooltipModule],
  selector: 'app-roles',
  styles: `
    .roles-list-container {
      padding: 24px;

      .filter-container {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 16px;
        gap: 16px;

        @media (max-width: 768px) {
          flex-direction: column;
          align-items: stretch;
        }

        .search-field {
          flex: 1;
          min-width: 300px;
        }

        .icon-buttons {
          display: flex;
          gap: 8px;
        }
      }

      .table-container {
        overflow-x: auto;

        table {
          width: 100%;

          .status-badge {
            padding: 4px 12px;
            border-radius: 16px;
            font-size: 12px;
            font-weight: 500;

            &.active {
              background-color: #e8f5e9;
              color: #2e7d32;
            }

            &.inactive {
              background-color: #ffebee;
              color: #c62828;
            }
          }

          .delete-item {
            color: #d32f2f;
          }
        }
      }

      .pagination-container {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 16px;
        padding: 0 16px;

        @media (max-width: 768px) {
          flex-direction: column;
          gap: 16px;
        }
      }
    }
  `,
  template: `
    <div class="roles-list-container">
      <div class="filter-container">
        <mat-form-field class="search-field" appearance="outline">
          <mat-label>Rechercher</mat-label>
          <input matInput (keyup)="applyFilter($event)" placeholder="Nom du rôle">
          <mat-icon matSuffix>search</mat-icon>
        </mat-form-field>
        <div class="icon-buttons">
          <button mat-icon-button color="primary" (click)="goHome()" matTooltip="Accueil">
            <mat-icon>home</mat-icon>
          </button>
          <button mat-icon-button color="primary" (click)="loadRoles()" matTooltip="Liste complète">
            <mat-icon>list</mat-icon>
          </button>
          <button mat-icon-button color="primary" (click)="openAddDialog()" matTooltip="Ajouter">
            <mat-icon>add</mat-icon>
          </button>
        </div>
      </div>

      <div class="table-container">
        <table mat-table [dataSource]="paginatedRoles()" matSort class="mat-elevation-z8">
          <ng-container matColumnDef="roleCode">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Code</th>
            <td mat-cell *matCellDef="let role">{{ role.roleCode }}</td>
          </ng-container>

          <ng-container matColumnDef="roleName">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Nom du rôle</th>
            <td mat-cell *matCellDef="let role">{{ role.roleName }}</td>
          </ng-container>

          <ng-container matColumnDef="description">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Description</th>
            <td mat-cell *matCellDef="let role">{{ role.description }}</td>
          </ng-container>

          <ng-container matColumnDef="permissions">
            <th mat-header-cell *matHeaderCellDef>Permissions</th>
            <td mat-cell *matCellDef="let role">
              @if (role.permissions && role.permissions.length > 0) {
                <span>{{ role.permissions.length }} permission(s)</span>
              } @else {
                <span>-</span>
              }
            </td>
          </ng-container>

          <ng-container matColumnDef="actions">
            <th mat-header-cell *matHeaderCellDef>Actions</th>
            <td mat-cell *matCellDef="let role">
              <button mat-icon-button [matMenuTriggerFor]="actionMenu">
                <mat-icon>more_vert</mat-icon>
              </button>
              <mat-menu #actionMenu>
                <button mat-menu-item (click)="openEditDialog(role)">
                  <mat-icon>edit</mat-icon>
                  <span>Modifier</span>
                </button>
                <button mat-menu-item (click)="deleteRole(role)" class="delete-item">
                  <mat-icon>delete</mat-icon>
                  <span>Supprimer</span>
                </button>
              </mat-menu>
            </td>
          </ng-container>

          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
        </table>
      </div>

      <div class="pagination-container">
        <mat-paginator [pageSizeOptions]="[10, 50, 100, -1]" [pageSize]="pageSize()" (page)="onPageChange($event)" showFirstLastButtons></mat-paginator>
        <div>
          <button mat-stroked-button (click)="show10()">10</button>
          <button mat-stroked-button (click)="show50()">50</button>
          <button mat-stroked-button (click)="show100()">100</button>
          <button mat-stroked-button (click)="showAll()">Tous</button>
        </div>
      </div>
    </div>
  `,
})
export class RolesComponent implements OnInit, AfterViewInit {
  private roleService = inject(RoleService);
  private router = inject(Router);
  private dialog = inject(MatDialog);
  roles = signal<RoleResponse[]>([]);
  filterText = signal('');
  sortActive = signal('');
  sortDirection = signal<'asc' | 'desc'>('asc');
  pageIndex = signal(0);
  pageSize = signal(10);
  displayedColumns: string[] = ['roleCode', 'roleName', 'description', 'permissions', 'actions'];
  sort = viewChild.required(MatSort);
  paginator = viewChild.required(MatPaginator);

  filteredRoles = computed(() => {
    const filter = this.filterText().toLowerCase();
    const allRoles = this.roles();
    const active = this.sortActive();
    const direction = this.sortDirection();

    let filtered = allRoles;

    if (filter) {
      filtered = allRoles.filter(role =>
        role.roleName.toLowerCase().includes(filter) ||
        role.roleCode.toLowerCase().includes(filter) ||
        (role.description && role.description.toLowerCase().includes(filter))
      );
    }

    if (active) {
      filtered = [...filtered].sort((a, b) => {
        const aValue = (a as any)[active] || '';
        const bValue = (b as any)[active] || '';
        const comparison = aValue.localeCompare(bValue);
        return direction === 'asc' ? comparison : -comparison;
      });
    }

    return filtered;
  });

  paginatedRoles = computed(() => {
    const filtered = this.filteredRoles();
    const size = this.pageSize();
    const index = this.pageIndex();

    if (size === -1) {
      return filtered;
    }

    const start = index * size;
    return filtered.slice(start, start + size);
  });

  ngOnInit(): void {
    this.loadRoles();
  }

  ngAfterViewInit(): void {
    this.sort().sortChange.subscribe(({ active, direction }) => {
      this.sortActive.set(active);
      this.sortDirection.set(direction as 'asc' | 'desc');
    });

    this.paginator().page.subscribe(({ pageIndex, pageSize }) => {
      this.pageIndex.set(pageIndex);
      this.pageSize.set(pageSize);
    });
  }

  loadRoles(): void {
    this.roleService.getRoles().subscribe({
      next: (response) => {
        this.roles.set(response.roleResponses || []);
      },
      error: (error) => {
        console.error('Error loading roles:', error);
      }
    });
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.filterText.set(filterValue);
    this.pageIndex.set(0);
  }

  onPageChange(event: any): void {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }

  show10(): void {
    this.pageSize.set(10);
  }

  show50(): void {
    this.pageSize.set(50);
  }

  show100(): void {
    this.pageSize.set(100);
  }

  showAll(): void {
    this.pageSize.set(-1);
  }

  goHome(): void {
    this.router.navigate(['/dashboard']);
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(RoleFormDialog, {
      width: '650px',
      maxWidth: '90vw'
    });

    dialogRef.afterClosed().subscribe((result: boolean) => {
      if (result) {
        this.loadRoles();
      }
    });
  }

  openEditDialog(role: RoleResponse): void {
    const dialogRef = this.dialog.open(RoleFormDialog, {
      data: { role },
      width: '650px',
      maxWidth: '90vw'
    });

    dialogRef.afterClosed().subscribe((result: boolean) => {
      if (result) {
        this.loadRoles();
      }
    });
  }

  deleteRole(role: RoleResponse): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le rôle "${role.roleName}" ?`)) {
      this.roleService.deleteRole(role.roleId).subscribe({
        next: () => {
          this.loadRoles();
        },
        error: (error) => {
          console.error('Error deleting role:', error);
        }
      });
    }
  }
}
