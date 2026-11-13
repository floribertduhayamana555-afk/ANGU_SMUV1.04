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
import { UnitService } from '../unit.service';
import { Unit } from '../../../core/models/unit';
import { UnitFormDialog } from '../unit-form-dialog/unit-form-dialog';
import { AuthService } from '../../auth/auth.service';

@Component({
  imports: [MatTableModule, MatButtonModule, MatIconModule, MatInputModule, MatFormFieldModule, MatSortModule, MatPaginatorModule, MatDialogModule, MatMenuModule, FormsModule],
  selector: 'app-unit-list',
  styleUrl: './unit-list.scss',
  templateUrl: './unit-list.html',
})
export class UnitList implements OnInit, AfterViewInit {
  private unitService = inject(UnitService);
  private dialog = inject(MatDialog);
  private authService = inject(AuthService);
  units = signal<Unit[]>([]);
  filterText = signal('');
  sortActive = signal('');
  sortDirection = signal<'asc' | 'desc'>('asc');
  pageIndex = signal(0);
  pageSize = signal(10);
  displayedColumns: string[] = ['unitName', 'actions'];
  sort = viewChild.required(MatSort);
  paginator = viewChild.required(MatPaginator);

  filteredUnits = computed(() => {
    const filter = this.filterText().toLowerCase();
    const allUnits = this.units();
    const active = this.sortActive();
    const direction = this.sortDirection();

    let filtered = allUnits;

    if (filter) {
      filtered = allUnits.filter(unit =>
        unit.unitName.toLowerCase().includes(filter) ||
        unit.unitCode.toLowerCase().includes(filter)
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

  paginatedUnits = computed(() => {
    const filtered = this.filteredUnits();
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
    this.loadUnits();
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

  loadUnits(): void {
    this.unitService.getUnits().subscribe({
      next: (response) => {
        this.units.set(response.unitResponses);
      },
      error: (error) => {
        console.error('Error loading units:', error);
      }
    });
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(UnitFormDialog, {
      width: '500px',
      maxWidth: '90vw'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadUnits();
      }
    });
  }

  openEditDialog(unit: Unit): void {
    const dialogRef = this.dialog.open(UnitFormDialog, {
      data: { unit },
      width: '500px',
      maxWidth: '90vw'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadUnits();
      }
    });
  }

  showAll(): void {
    this.pageSize.set(-1);
  }

  deleteUnit(unit: Unit): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer l'unité "${unit.unitName}" ?`)) {
      this.unitService.deleteUnit(unit.unitCode).subscribe({
        next: () => {
          this.loadUnits();
        },
        error: (error) => {
          console.error('Error deleting unit:', error);
        }
      });
    }
  }
}
