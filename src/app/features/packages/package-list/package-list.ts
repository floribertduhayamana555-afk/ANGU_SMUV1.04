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
import { FormsModule } from '@angular/forms';
import { PackageService } from '../package.service';
import { Packge } from '../../../core/models/packge';
import { PackageFormDialog } from '../package-form-dialog/package-form-dialog';
import { AuthService } from '../../auth/auth.service';

@Component({
  imports: [MatTableModule, MatButtonModule, MatIconModule, MatInputModule, MatFormFieldModule, MatSortModule, MatPaginatorModule, MatDialogModule, MatMenuModule, FormsModule],
  selector: 'app-package-list',
  styleUrl: './package-list.scss',
  templateUrl: './package-list.html',
})
export class PackageList implements OnInit, AfterViewInit {
  private packageService = inject(PackageService);
  private dialog = inject(MatDialog);
  private authService = inject(AuthService);
  packages = signal<Packge[]>([]);
  filterText = signal('');
  sortActive = signal('');
  sortDirection = signal<'asc' | 'desc'>('asc');
  pageIndex = signal(0);
  pageSize = signal(10);
  displayedColumns: string[] = ['packageName', 'actions'];
  sort = viewChild.required(MatSort);
  paginator = viewChild.required(MatPaginator);

  filteredPackages = computed(() => {
    const filter = this.filterText().toLowerCase();
    const allPackages = this.packages();
    const active = this.sortActive();
    const direction = this.sortDirection();

    let filtered = allPackages;

    if (filter) {
      filtered = allPackages.filter(packge =>
        packge.packageName.toLowerCase().includes(filter) ||
        packge.packageCode.toLowerCase().includes(filter)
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

  paginatedPackages = computed(() => {
    const filtered = this.filteredPackages();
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
    this.loadPackages();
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

  loadPackages(): void {
    this.packageService.getPackages().subscribe({
      next: (response) => {
        this.packages.set(response.packageResponses);
      },
      error: (error) => {
        console.error('Error loading packages:', error);
      }
    });
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(PackageFormDialog, {
      width: '500px',
      maxWidth: '90vw'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadPackages();
      }
    });
  }

  openEditDialog(packge: Packge): void {
    const dialogRef = this.dialog.open(PackageFormDialog, {
      data: { packge },
      width: '500px',
      maxWidth: '90vw'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadPackages();
      }
    });
  }

  showAll(): void {
    this.pageSize.set(-1);
  }

  deletePackage(packge: Packge): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le package "${packge.packageName}" ?`)) {
      this.packageService.deletePackage(packge.packageCode).subscribe({
        next: () => {
          this.loadPackages();
        },
        error: (error) => {
          console.error('Error deleting package:', error);
        }
      });
    }
  }
}
