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
import { SupplierService } from '../supplier.service';
import { Supplier } from '../../../core/models/supplier';
import { SupplierFormDialog } from '../supplier-form-dialog/supplier-form-dialog';
import { AuthService } from '../../auth/auth.service';

@Component({
  imports: [MatTableModule, MatButtonModule, MatIconModule, MatInputModule, MatFormFieldModule, MatSortModule, MatPaginatorModule, MatDialogModule, MatMenuModule],
  selector: 'app-supplier-list',
  styleUrl: './supplier-list.scss',
  templateUrl: './supplier-list.html',
})
export class SupplierList implements OnInit, AfterViewInit {
  private supplierService = inject(SupplierService);
  private dialog = inject(MatDialog);
  private authService = inject(AuthService);
  suppliers = signal<Supplier[]>([]);
  filterText = signal('');
  sortActive = signal('');
  sortDirection = signal<'asc' | 'desc'>('asc');
  pageIndex = signal(0);
  pageSize = signal(10);
  displayedColumns: string[] = ['supplierCode', 'supplierName', 'nickname', 'phoneNo', 'actions'];
  sort = viewChild.required(MatSort);
  paginator = viewChild.required(MatPaginator);

  filteredSuppliers = computed(() => {
    const filter = this.filterText().toLowerCase();
    const allSuppliers = this.suppliers();
    const active = this.sortActive();
    const direction = this.sortDirection();

    let filtered = allSuppliers;

    if (filter) {
      filtered = allSuppliers.filter(supplier =>
        supplier.supplierName.toLowerCase().includes(filter) ||
        supplier.supplierCode.toLowerCase().includes(filter) ||
        (supplier.nickname && supplier.nickname.toLowerCase().includes(filter))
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

  paginatedSuppliers = computed(() => {
    const filtered = this.filteredSuppliers();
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
    this.loadSuppliers();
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

  loadSuppliers(): void {
    this.supplierService.getSuppliers().subscribe({
      next: (response) => {
        this.suppliers.set(response.supplierResponses);
      },
      error: (error) => {
        console.error('Error loading suppliers:', error);
      }
    });
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(SupplierFormDialog, {
      width: '600px',
      maxWidth: '90vw'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadSuppliers();
      }
    });
  }

  openEditDialog(supplier: Supplier): void {
    const dialogRef = this.dialog.open(SupplierFormDialog, {
      data: { supplier },
      width: '600px',
      maxWidth: '90vw'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadSuppliers();
      }
    });
  }

  showAll(): void {
    this.pageSize.set(-1);
  }

  deleteSupplier(supplier: Supplier): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le fournisseur "${supplier.supplierName}" ?`)) {
      this.supplierService.deleteSupplier(supplier.supplierCode).subscribe({
        next: () => {
          this.loadSuppliers();
        },
        error: (error) => {
          console.error('Error deleting supplier:', error);
        }
      });
    }
  }
}
