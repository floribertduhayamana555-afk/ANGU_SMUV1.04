import { Component, inject, OnInit, AfterViewInit, signal, computed, viewChild } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatMenuModule } from '@angular/material/menu';
import { PurchaseDetService } from '../purchase-det.service';
import { PurchaseDet } from '../../../core/models/purchase-det';
import { Purchase } from '../../../core/models/purchase';
import { PurchaseFormDialog } from '../purchase-form-dialog/purchase-form-dialog';
import { AuthService } from '../../auth/auth.service';

@Component({
  imports: [MatTableModule, MatButtonModule, MatIconModule, MatInputModule, MatFormFieldModule, MatSortModule, MatPaginatorModule, MatDialogModule, MatMenuModule],
  selector: 'app-purchase-det-list',
  styleUrl: './purchase-det-list.scss',
  templateUrl: './purchase-det-list.html',
})
export class PurchaseDetList implements OnInit, AfterViewInit {
  private purchaseDetService = inject(PurchaseDetService);
  private dialog = inject(MatDialog);
  private authService = inject(AuthService);
  purchaseDets = signal<PurchaseDet[]>([]);
  filterText = signal('');
  sortActive = signal('');
  sortDirection = signal<'asc' | 'desc'>('asc');
  pageIndex = signal(0);
  pageSize = signal(10);
  displayedColumns: string[] = ['drugName', 'supplierName', 'invoiceNumber', 'qty', 'pa', 'familyName', 'unitName', 'typeName', 'packageName', 'expiration', 'status', 'actions'];
  sort = viewChild.required(MatSort);
  paginator = viewChild.required(MatPaginator);

  filteredPurchaseDets = computed(() => {
    const filter = this.filterText().toLowerCase();
    const allPurchaseDets = this.purchaseDets();
    const active = this.sortActive();
    const direction = this.sortDirection();

    let filtered = allPurchaseDets;

    if (filter) {
      filtered = allPurchaseDets.filter(purchaseDet =>
        purchaseDet.drugName.toLowerCase().includes(filter) ||
        purchaseDet.supplierName.toLowerCase().includes(filter)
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

  paginatedPurchaseDets = computed(() => {
    const filtered = this.filteredPurchaseDets();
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
    this.loadPurchaseDets();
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

  loadPurchaseDets(): void {
    this.purchaseDetService.getPurchaseDets().subscribe({
      next: (response) => {
        this.purchaseDets.set(response.purchaseDetResponses);
      },
      error: (error) => {
        console.error('Error loading purchase details:', error);
      }
    });
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(PurchaseFormDialog, {
      width: '800px',
      maxWidth: '95vw'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadPurchaseDets();
      }
    });
  }

  openEditDialog(purchase: Purchase): void {
    const dialogRef = this.dialog.open(PurchaseFormDialog, {
      data: { purchase },
      width: '800px',
      maxWidth: '95vw'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadPurchaseDets();
      }
    });
  }

  showAll(): void {
    this.pageSize.set(-1);
  }

  toggleStatus(purchaseDet: PurchaseDet): void {
    const userAuth = this.authService.getUserAuth();
    const username = userAuth?.username || 'admin';

    const command = {
      code: purchaseDet.purchaseDetCode,
      username: username
    };

    if (purchaseDet.status === '01') {
      this.purchaseDetService.disablePurchaseDet(command).subscribe({
        next: () => {
          this.loadPurchaseDets();
        },
        error: (error) => {
          console.error('Error disabling purchase detail:', error);
        }
      });
    } else {
      this.purchaseDetService.enablePurchaseDet(command).subscribe({
        next: () => {
          this.loadPurchaseDets();
        },
        error: (error) => {
          console.error('Error enabling purchase detail:', error);
        }
      });
    }
  }

  deletePurchaseDet(purchaseDet: PurchaseDet): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le détail d'achat "${purchaseDet.purchaseDetCode}" ?`)) {
      this.purchaseDetService.deletePurchaseDet(purchaseDet.purchaseDetCode).subscribe({
        next: () => {
          this.loadPurchaseDets();
        },
        error: (error) => {
          console.error('Error deleting purchase detail:', error);
        }
      });
    }
  }
}
