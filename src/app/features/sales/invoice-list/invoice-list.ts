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
import { InvoiceService } from '../invoice.service';
import { InvoiceDetResponse } from '../../../core/models/invoice';
import { InvoiceFormDialog } from '../invoice-form-dialog/invoice-form-dialog';

@Component({
  imports: [MatTableModule, MatButtonModule, MatIconModule, MatInputModule, MatFormFieldModule, MatSortModule, MatPaginatorModule, MatDialogModule, MatMenuModule],
  selector: 'app-invoice-list',
  styleUrl: './invoice-list.scss',
  templateUrl: './invoice-list.html',
})
export class InvoiceList implements OnInit, AfterViewInit {
  private invoiceService = inject(InvoiceService);
  private dialog = inject(MatDialog);
  invoices = signal<InvoiceDetResponse[]>([]);
  filterText = signal('');
  sortActive = signal('');
  sortDirection = signal<'asc' | 'desc'>('asc');
  pageIndex = signal(0);
  pageSize = signal(10);
  displayedColumns: string[] = ['invoiceCode', 'pharmaName', 'drugName', 'qty', 'price', 'amount', 'username', 'recordDate', 'status', 'actions'];
  sort = viewChild.required(MatSort);
  paginator = viewChild.required(MatPaginator);

  filteredInvoices = computed(() => {
    const filter = this.filterText().toLowerCase();
    const allInvoices = this.invoices();
    const active = this.sortActive();
    const direction = this.sortDirection();

    let filtered = allInvoices;

    if (filter) {
      filtered = allInvoices.filter(invoice =>
        invoice.invoiceCode.toLowerCase().includes(filter) ||
        invoice.pharmaName.toLowerCase().includes(filter) ||
        invoice.drugName.toLowerCase().includes(filter)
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

  paginatedInvoices = computed(() => {
    const filtered = this.filteredInvoices();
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
    this.loadInvoices();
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

  loadInvoices(): void {
    this.invoiceService.getAllInvoices().subscribe({
      next: (response) => {
        this.invoices.set(response.invoiceDetResponses);
      },
      error: (error) => {
        console.error('Error loading invoices:', error);
      }
    });
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(InvoiceFormDialog, {
      width: '800px',
      maxWidth: '90vw'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadInvoices();
      }
    });
  }

  showAll(): void {
    this.pageSize.set(-1);
  }

  deleteAllInvoices(): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer toutes les ventes et factures ?')) {
      this.invoiceService.deleteAllInvoices().subscribe({
        next: () => {
          this.loadInvoices();
        },
        error: (error) => {
          console.error('Error deleting all invoices:', error);
        }
      });
    }
  }
}
