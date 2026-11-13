import { Component, inject, OnInit, AfterViewInit, signal, computed, viewChild } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatDialogRef } from '@angular/material/dialog';
import { MatMenuModule } from '@angular/material/menu';
import { DrugService } from '../drug.service';
import { Drug } from '../../../core/models/drug';
import { DrugFormDialog } from '../drug-form-dialog/drug-form-dialog';
import { AuthService } from '../../auth/auth.service';

@Component({
  imports: [MatTableModule, MatButtonModule, MatIconModule, MatInputModule, MatFormFieldModule, MatSortModule, MatPaginatorModule, MatDialogModule, MatMenuModule],
  selector: 'app-drug-list',
  styleUrl: './drug-list.scss',
  templateUrl: './drug-list.html',
})
export class DrugList implements OnInit, AfterViewInit {
  private drugService = inject(DrugService);
  private dialog = inject(MatDialog);
  private authService = inject(AuthService);
  drugs = signal<Drug[]>([]);
  filterText = signal('');
  sortActive = signal('');
  sortDirection = signal<'asc' | 'desc'>('asc');
  pageIndex = signal(0);
  pageSize = signal(10);
  displayedColumns: string[] = ['drugName', 'genericName', 'dosage', 'shelfName', 'grpMedicine', 'status', 'actions'];
  sort = viewChild.required(MatSort);
  paginator = viewChild.required(MatPaginator);

  filteredDrugs = computed(() => {
    const filter = this.filterText().toLowerCase();
    const allDrugs = this.drugs();
    const active = this.sortActive();
    const direction = this.sortDirection();

    let filtered = allDrugs;

    if (filter) {
      filtered = allDrugs.filter(drug =>
        drug.drugName.toLowerCase().includes(filter)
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

  paginatedDrugs = computed(() => {
    const filtered = this.filteredDrugs();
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
    this.loadDrugs();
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

  loadDrugs(): void {
    this.drugService.getDrugs().subscribe({
      next: (response) => {
        this.drugs.set(response.drugResponses);
      },
      error: (error) => {
        console.error('Error loading drugs:', error);
      }
    });
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(DrugFormDialog, {
      width: '650px',
      maxWidth: '90vw'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadDrugs();
      }
    });
  }

  openEditDialog(drug: Drug): void {
    const dialogRef = this.dialog.open(DrugFormDialog, {
      data: { drug },
      width: '650px',
      maxWidth: '90vw'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadDrugs();
      }
    });
  }

  showAll(): void {
    this.pageSize.set(-1);
  }

  toggleStatus(drug: Drug): void {
    const userAuth = this.authService.getUserAuth();
    const username = userAuth?.username || 'admin';

    const command = {
      code: drug.drugCode,
      username: username
    };

    if (drug.status === '01') {
      this.drugService.disableDrug(command).subscribe({
        next: () => {
          this.loadDrugs();
        },
        error: (error) => {
          console.error('Error disabling drug:', error);
        }
      });
    } else {
      this.drugService.enableDrug(command).subscribe({
        next: () => {
          this.loadDrugs();
        },
        error: (error) => {
          console.error('Error enabling drug:', error);
        }
      });
    }
  }

  deleteDrug(drug: Drug): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le médicament "${drug.drugName}" ?`)) {
      this.drugService.deleteDrug(drug.drugCode).subscribe({
        next: () => {
          this.loadDrugs();
        },
        error: (error) => {
          console.error('Error deleting drug:', error);
        }
      });
    }
  }
}
