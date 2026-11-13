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
import { PharmacyService } from '../pharmacy.service';
import { Pharmacy } from '../../../core/models/pharmacy';
import { PharmacyFormDialog } from '../pharmacy-form-dialog/pharmacy-form-dialog';
import { AuthService } from '../../auth/auth.service';

@Component({
  imports: [MatTableModule, MatButtonModule, MatIconModule, MatInputModule, MatFormFieldModule, MatSortModule, MatPaginatorModule, MatDialogModule, MatMenuModule],
  selector: 'app-pharmacy-list',
  styleUrl: './pharmacy-list.scss',
  templateUrl: './pharmacy-list.html',
})
export class PharmacyList implements OnInit, AfterViewInit {
  private pharmacyService = inject(PharmacyService);
  private dialog = inject(MatDialog);
  private authService = inject(AuthService);
  pharmacies = signal<Pharmacy[]>([]);
  filterText = signal('');
  sortActive = signal('');
  sortDirection = signal<'asc' | 'desc'>('asc');
  pageIndex = signal(0);
  pageSize = signal(10);
  displayedColumns: string[] = ['pharmacyName', 'nickname', 'ownerFullname', 'address', 'phoneNo', 'status', 'actions'];
  sort = viewChild.required(MatSort);
  paginator = viewChild.required(MatPaginator);

  filteredPharmacies = computed(() => {
    const filter = this.filterText().toLowerCase();
    const allPharmacies = this.pharmacies();
    const active = this.sortActive();
    const direction = this.sortDirection();

    let filtered = allPharmacies;

    if (filter) {
      filtered = allPharmacies.filter(pharmacy =>
        pharmacy.pharmacyName.toLowerCase().includes(filter) ||
        pharmacy.nickname?.toLowerCase().includes(filter) ||
        pharmacy.ownerFullname?.toLowerCase().includes(filter)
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

  paginatedPharmacies = computed(() => {
    const filtered = this.filteredPharmacies();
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
    this.loadPharmacies();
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

  loadPharmacies(): void {
    this.pharmacyService.getPharmacies().subscribe({
      next: (response) => {
        this.pharmacies.set(response.pharmacyResponses);
      },
      error: (error) => {
        console.error('Error loading pharmacies:', error);
      }
    });
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(PharmacyFormDialog, {
      width: '650px',
      maxWidth: '90vw'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadPharmacies();
      }
    });
  }

  openEditDialog(pharmacy: Pharmacy): void {
    const dialogRef = this.dialog.open(PharmacyFormDialog, {
      data: { pharmacy },
      width: '650px',
      maxWidth: '90vw'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadPharmacies();
      }
    });
  }

  showAll(): void {
    this.pageSize.set(-1);
  }

  toggleStatus(pharmacy: Pharmacy): void {
    const userAuth = this.authService.getUserAuth();
    const username = userAuth?.username || 'admin';

    const command = {
      code: pharmacy.pharmacyCode,
      username: username
    };

    if (pharmacy.status === '01') {
      this.pharmacyService.disablePharmacy(command).subscribe({
        next: () => {
          this.loadPharmacies();
        },
        error: (error) => {
          console.error('Error disabling pharmacy:', error);
        }
      });
    } else {
      this.pharmacyService.enablePharmacy(command).subscribe({
        next: () => {
          this.loadPharmacies();
        },
        error: (error) => {
          console.error('Error enabling pharmacy:', error);
        }
      });
    }
  }

  deletePharmacy(pharmacy: Pharmacy): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer la pharmacie "${pharmacy.pharmacyName}" ?`)) {
      this.pharmacyService.deletePharmacy(pharmacy.pharmacyCode).subscribe({
        next: () => {
          this.loadPharmacies();
        },
        error: (error) => {
          console.error('Error deleting pharmacy:', error);
        }
      });
    }
  }
}
