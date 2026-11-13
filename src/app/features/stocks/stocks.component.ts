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
import { StockService } from './stock.service';
import { Stock } from '../../core/models/stock';
import { AuthService } from '../auth/auth.service';

@Component({
  imports: [MatTableModule, MatButtonModule, MatIconModule, MatInputModule, MatFormFieldModule, MatSortModule, MatPaginatorModule, MatDialogModule, MatMenuModule, MatTooltipModule],
  selector: 'app-stocks',
  styles: `
    .stocks-list-container {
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

    .expired {
      color: #dc2626;
      font-weight: 600;
    }
  `,
  template: `
    <div class="stocks-list-container">

      <div class="filter-container">
        <mat-form-field appearance="outline" class="filter-field">
          <mat-label>Filtrer par nom</mat-label>
          <input matInput [value]="filterText()" (input)="filterText.set($any($event.target).value)" placeholder="Rechercher un stock...">
          <mat-icon matSuffix>search</mat-icon>
        </mat-form-field>
        <h3>Liste des Stocks</h3>
        <div class="icon-buttons">
          <button mat-icon-button color="primary" (click)="goHome()" matTooltip="Accueil">
            <mat-icon>home</mat-icon>
          </button>
          <button mat-icon-button color="primary" (click)="loadStocks()" matTooltip="Liste complète">
            <mat-icon>list</mat-icon>
          </button>
          <button mat-icon-button color="warn" (click)="showExpired()" matTooltip="Expirés">
            <mat-icon>warning</mat-icon>
          </button>
          <button mat-icon-button color="accent" (click)="showNonExpired()" matTooltip="Non expirés">
            <mat-icon>check_circle</mat-icon>
          </button>
        </div>
      </div>

      <div class="table-container">
        <table mat-table [dataSource]="paginatedStocks()" matSort class="mat-elevation-z8">
          <ng-container matColumnDef="drugName">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Médicament</th>
            <td mat-cell *matCellDef="let stock">{{ stock.drugName }}</td>
          </ng-container>

          <ng-container matColumnDef="qty">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Quantité</th>
            <td mat-cell *matCellDef="let stock">{{ stock.qty }}</td>
          </ng-container>

          <ng-container matColumnDef="amount">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Montant</th>
            <td mat-cell *matCellDef="let stock">{{ stock.amount }}</td>
          </ng-container>

          <ng-container matColumnDef="pharmaName">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Pharmacie</th>
            <td mat-cell *matCellDef="let stock">{{ stock.pharmaName }}</td>
          </ng-container>

          <ng-container matColumnDef="expiration">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Expiration</th>
            <td mat-cell *matCellDef="let stock">
              <span [class.expired]="isExpired(stock.expiration)">{{ stock.expiration }}</span>
            </td>
          </ng-container>

          <ng-container matColumnDef="createdAt">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Date Création</th>
            <td mat-cell *matCellDef="let stock">{{ stock.createdAt }}</td>
          </ng-container>

          <ng-container matColumnDef="actions">
            <th mat-header-cell *matHeaderCellDef>Actions</th>
            <td mat-cell *matCellDef="let stock">
              <button mat-icon-button [matMenuTriggerFor]="actionMenu">
                <mat-icon>more_vert</mat-icon>
              </button>
              <mat-menu #actionMenu>
                <button mat-menu-item>
                  <mat-icon>edit</mat-icon>
                  <span>Modifier</span>
                </button>
                <button mat-menu-item (click)="deleteStock(stock)" class="delete-item">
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
export class StocksComponent implements OnInit, AfterViewInit {
  private stockService = inject(StockService);
  private dialog = inject(MatDialog);
  private router = inject(Router);
  private authService = inject(AuthService);
  stocks = signal<Stock[]>([]);
  filterText = signal('');
  sortActive = signal('');
  sortDirection = signal<'asc' | 'desc'>('asc');
  pageIndex = signal(0);
  pageSize = signal(10);
  displayedColumns: string[] = ['drugName', 'qty', 'amount', 'pharmaName', 'expiration', 'createdAt', 'actions'];
  sort = viewChild.required(MatSort);
  paginator = viewChild.required(MatPaginator);

  filteredStocks = computed(() => {
    const filter = this.filterText().toLowerCase();
    const allStocks = this.stocks();
    const active = this.sortActive();
    const direction = this.sortDirection();

    let filtered = allStocks;

    if (filter) {
      filtered = allStocks.filter(stock =>
        stock.drugName.toLowerCase().includes(filter) ||
        stock.stockCode.toLowerCase().includes(filter) ||
        stock.pharmaName.toLowerCase().includes(filter)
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

  paginatedStocks = computed(() => {
    const filtered = this.filteredStocks();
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
    this.loadStocks();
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

  loadStocks(): void {
    this.stockService.getStocks().subscribe({
      next: (response) => {
        this.stocks.set(response.stockResponses);
      },
      error: (error) => {
        console.error('Error loading stocks:', error);
      }
    });
  }

  showAll(): void {
    this.pageSize.set(-1);
  }

  deleteStock(stock: Stock): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le stock "${stock.stockCode}" ?`)) {
      // TODO: Implement delete in service
      console.log('Delete stock:', stock);
    }
  }

  isExpired(expiration: string): boolean {
    const expDate = new Date(expiration);
    const today = new Date();

    // Check if expiration is a valid date
    if (isNaN(expDate.getTime())) {
      return false;
    }

    return expDate < today;
  }

  goHome(): void {
    this.router.navigate(['/dashboard']);
  }

  showExpired(): void {
    const allStocks = this.stocks();
    const expired = allStocks.filter(stock => this.isExpired(stock.expiration));
    this.stocks.set(expired);
  }

  showNonExpired(): void {
    const userAuth = this.authService.getUserAuth();
    const pharmaCode = userAuth?.pharmaCode || 'P1Y1000000000'; // Default fallback

    console.log('User auth:', userAuth);
    console.log('Pharma code:', pharmaCode);

    this.stockService.getStocksByPharmacyCode({ code: pharmaCode }).subscribe({
      next: (response) => {
        console.log('Non-expired stocks response:', response);
        this.stocks.set(response.stockResponses);
      },
      error: (error) => {
        console.error('Error loading non-expired stocks:', error);
        // Fallback: filter client-side for non-expired
        const allStocks = this.stocks();
        const nonExpired = allStocks.filter(stock => !this.isExpired(stock.expiration));
        this.stocks.set(nonExpired);
      }
    });
  }
}
