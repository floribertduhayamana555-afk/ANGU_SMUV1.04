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
import { UserService } from './user.service';
import { UserResponse } from '../../core/models/user';
import { AuthService } from '../auth/auth.service';
import { UserFormDialog } from './user-form-dialog/user-form-dialog';

@Component({
  imports: [MatTableModule, MatButtonModule, MatIconModule, MatInputModule, MatFormFieldModule, MatSortModule, MatPaginatorModule, MatDialogModule, MatMenuModule, MatTooltipModule],
  selector: 'app-users',
  styles: `
    .users-list-container {
      padding: 24px;

      .filter-container {
        display: flex;
        align-items: center;
        gap: 16px;
        margin-bottom: 24px;

        .filter-field {
          flex: 1;
          max-width: 400px;
        }

        h3 {
          margin: 0;
          flex: 1;
          font-size: 24px;
          font-weight: 600;
          color: #333;
          text-align: center;
        }

        button {
          display: flex;
          align-items: center;
          gap: 8px;
          white-space: nowrap;
        }

        .icon-buttons {
          display: flex;
          gap: 8px;
        }

        @media (max-width: 768px) {
          flex-direction: column;
          align-items: stretch;

          .filter-field {
            max-width: 100%;
          }

          h3 {
            text-align: center;
            order: -1;
          }

          button {
            width: 100%;
            justify-content: center;
          }
        }
      }

      .table-container {
        background: white;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

        table {
          width: 100%;

          th {
            background-color: #f5f5f5;
            font-weight: 600;
            color: #333;
          }

          td {
            border-bottom: 1px solid #e0e0e0;

            .sub-text {
              font-size: 12px;
              color: #757575;
            }
          }

          tr:hover {
            background-color: #f9f9f9;
          }
        }

        .paginator-wrapper {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px;

          mat-paginator {
            flex: 1;
          }

          button {
            margin-left: 16px;
            white-space: nowrap;
          }

          @media (max-width: 768px) {
            flex-direction: column;
            gap: 12px;

            button {
              margin-left: 0;
              width: 100%;
            }
          }
        }

        @media (max-width: 768px) {
          overflow-x: auto;
        }

        .status-badge {
          padding: 4px 12px;
          border-radius: 16px;
          font-size: 12px;
          font-weight: 500;
          background-color: #ff5252;
          color: white;

          &.active {
            background-color: #4caf50;
          }
        }
      }

      @media (max-width: 768px) {
        padding: 16px;
      }
    }

    ::ng-deep .delete-item {
      color: #dc2626;

      mat-icon {
        color: #dc2626;
      }
    }
  `,
  template: `
    <div class="users-list-container">

      <div class="filter-container">
        <mat-form-field appearance="outline" class="filter-field">
          <mat-label>Filtrer par nom</mat-label>
          <input matInput [value]="filterText()" (input)="filterText.set($any($event.target).value)" placeholder="Rechercher un utilisateur...">
          <mat-icon matSuffix>search</mat-icon>
        </mat-form-field>
        <h3>Liste des Utilisateurs</h3>
        <div class="icon-buttons">
          <button mat-icon-button color="primary" (click)="goHome()" matTooltip="Accueil">
            <mat-icon>home</mat-icon>
          </button>
          <button mat-icon-button color="primary" (click)="loadUsers()" matTooltip="Liste complète">
            <mat-icon>list</mat-icon>
          </button>
          <button mat-icon-button color="accent" (click)="showByPharma()" matTooltip="Par pharmacie">
            <mat-icon>local_pharmacy</mat-icon>
          </button>
          <button mat-icon-button color="primary" (click)="openAddDialog()" matTooltip="Ajouter">
            <mat-icon>add</mat-icon>
          </button>
        </div>
      </div>

      <div class="table-container">
        <table mat-table [dataSource]="paginatedUsers()" matSort class="mat-elevation-z8">
          <ng-container matColumnDef="username">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Utilisateur</th>
            <td mat-cell *matCellDef="let user">
              <div class="text-sm font-medium text-gray-900">{{ user.fullname }}</div>
              <div class="sub-text">@{{ user.username }}</div>
            </td>
          </ng-container>

          <ng-container matColumnDef="contact">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Contact</th>
            <td mat-cell *matCellDef="let user">
              <div>{{ user.email }}</div>
              <div class="sub-text">{{ user.phoneNo }}</div>
            </td>
          </ng-container>

          <ng-container matColumnDef="location">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Localisation</th>
            <td mat-cell *matCellDef="let user">
              <div>{{ user.countryName }}</div>
            </td>
          </ng-container>

          <ng-container matColumnDef="pharmaName">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Pharmacie</th>
            <td mat-cell *matCellDef="let user">{{ user.pharmaName }}</td>
          </ng-container>

          <ng-container matColumnDef="roleName">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Rôle</th>
            <td mat-cell *matCellDef="let user">
              <span class="status-badge" [class.active]="user.status === '01'">
                {{ user.roleName }}
              </span>
            </td>
          </ng-container>

          <ng-container matColumnDef="actions">
            <th mat-header-cell *matHeaderCellDef>Actions</th>
            <td mat-cell *matCellDef="let user">
              <button mat-icon-button [matMenuTriggerFor]="actionMenu">
                <mat-icon>more_vert</mat-icon>
              </button>
              <mat-menu #actionMenu>
                <button mat-menu-item (click)="openEditDialog(user)">
                  <mat-icon>edit</mat-icon>
                  <span>Modifier</span>
                </button>
                <button mat-menu-item (click)="toggleStatus(user)">
                  <mat-icon>{{ user.status === '01' ? 'toggle_off' : 'toggle_on' }}</mat-icon>
                  <span>{{ user.status === '01' ? 'Désactiver' : 'Activer' }}</span>
                </button>
                <button mat-menu-item (click)="deleteUser(user)" class="delete-item">
                  <mat-icon>delete</mat-icon>
                  <span>Supprimer</span>
                </button>
              </mat-menu>
            </td>
          </ng-container>

          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
        </table>
        <div class="paginator-wrapper">
          <mat-paginator [pageSizeOptions]="[10, 50, 100]" showFirstLastButtons></mat-paginator>
          <button mat-stroked-button (click)="showAll()">Tous</button>
        </div>
      </div>
    </div>
  `,
})
export class UsersComponent implements OnInit, AfterViewInit {
  private userService = inject(UserService);
  private router = inject(Router);
  private authService = inject(AuthService);
  private dialog = inject(MatDialog);
  users = signal<UserResponse[]>([]);
  filterText = signal('');
  sortActive = signal('');
  sortDirection = signal<'asc' | 'desc'>('asc');
  pageIndex = signal(0);
  pageSize = signal(10);
  displayedColumns: string[] = ['username', 'contact', 'location', 'pharmaName', 'roleName', 'actions'];
  sort = viewChild.required(MatSort);
  paginator = viewChild.required(MatPaginator);

  filteredUsers = computed(() => {
    const filter = this.filterText().toLowerCase();
    const allUsers = this.users();
    const active = this.sortActive();
    const direction = this.sortDirection();

    let filtered = allUsers;

    if (filter) {
      filtered = allUsers.filter(user =>
        user.fullname.toLowerCase().includes(filter) ||
        user.username.toLowerCase().includes(filter) ||
        user.email?.toLowerCase().includes(filter)
      );
    }

    if (active) {
      filtered = [...filtered].sort((a, b) => {
        const aValue = (a as any)[active];
        const bValue = (b as any)[active];

        if (aValue < bValue) return direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  });

  paginatedUsers = computed(() => {
    const filtered = this.filteredUsers();
    const page = this.pageIndex();
    const size = this.pageSize();

    if (size === -1) {
      return filtered;
    }

    const start = page * size;
    const end = start + size;
    return filtered.slice(start, end);
  });

  ngOnInit(): void {
    this.loadUsers();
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

  loadUsers(): void {
    this.userService.getUsers().subscribe({
      next: (response) => {
        this.users.set(response.userResponses || []);
      },
      error: (error) => {
        console.error('Error loading users:', error);
      }
    });
  }

  showByPharma(): void {
    const userAuth = this.authService.getUserAuth();
    const pharmaCode = userAuth?.pharmaCode;

    if (pharmaCode) {
      this.userService.getUserByPharmaCode(pharmaCode).subscribe({
        next: (response) => {
          this.users.set(response.userResponses);
        },
        error: (error) => {
          console.error('Error loading users by pharma:', error);
        }
      });
    }
  }

  showAll(): void {
    this.pageSize.set(-1);
  }

  goHome(): void {
    this.router.navigate(['/dashboard']);
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(UserFormDialog, {
      width: '650px',
      maxWidth: '90vw'
    });

    dialogRef.afterClosed().subscribe((result: boolean) => {
      if (result) {
        this.loadUsers();
      }
    });
  }

  openEditDialog(user: UserResponse): void {
    const dialogRef = this.dialog.open(UserFormDialog, {
      data: { user },
      width: '650px',
      maxWidth: '90vw'
    });

    dialogRef.afterClosed().subscribe((result: boolean) => {
      if (result) {
        this.loadUsers();
      }
    });
  }

  toggleStatus(user: UserResponse): void {
    const userAuth = this.authService.getUserAuth();
    const username = userAuth?.username || 'admin';

    const command = {
      code: user.username,
      username: username
    };

    if (user.status === '01') {
      this.userService.disableUser(command).subscribe({
        next: () => {
          this.loadUsers();
        },
        error: (error) => {
          console.error('Error disabling user:', error);
        }
      });
    } else {
      this.userService.enableUser(command).subscribe({
        next: () => {
          this.loadUsers();
        },
        error: (error) => {
          console.error('Error enabling user:', error);
        }
      });
    }
  }

  deleteUser(user: UserResponse): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer l'utilisateur "${user.username}" ?`)) {
      this.userService.deleteUser(user.username).subscribe({
        next: () => {
          this.loadUsers();
        },
        error: (error) => {
          console.error('Error deleting user:', error);
        }
      });
    }
  }
}
