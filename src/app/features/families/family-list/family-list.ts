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
import { FamilyService } from '../family.service';
import { Family } from '../../../core/models/family';
import { FamilyFormDialog } from '../family-form-dialog/family-form-dialog';
import { AuthService } from '../../auth/auth.service';

@Component({
  imports: [MatTableModule, MatButtonModule, MatIconModule, MatInputModule, MatFormFieldModule, MatSortModule, MatPaginatorModule, MatDialogModule, MatMenuModule, FormsModule],
  selector: 'app-family-list',
  styleUrl: './family-list.scss',
  templateUrl: './family-list.html',
})
export class FamilyList implements OnInit, AfterViewInit {
  private familyService = inject(FamilyService);
  private dialog = inject(MatDialog);
  private authService = inject(AuthService);
  families = signal<Family[]>([]);
  filterText = signal('');
  sortActive = signal('');
  sortDirection = signal<'asc' | 'desc'>('asc');
  pageIndex = signal(0);
  pageSize = signal(10);
  displayedColumns: string[] = ['familyName', 'actions'];
  sort = viewChild.required(MatSort);
  paginator = viewChild.required(MatPaginator);

  filteredFamilies = computed(() => {
    const filter = this.filterText().toLowerCase();
    const allFamilies = this.families();
    const active = this.sortActive();
    const direction = this.sortDirection();

    let filtered = allFamilies;

    if (filter) {
      filtered = allFamilies.filter(family =>
        family.familyName.toLowerCase().includes(filter) ||
        family.familyCode.toLowerCase().includes(filter)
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

  paginatedFamilies = computed(() => {
    const filtered = this.filteredFamilies();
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
    this.loadFamilies();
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

  loadFamilies(): void {
    this.familyService.getFamilies().subscribe({
      next: (response) => {
        this.families.set(response.familyResponses);
      },
      error: (error) => {
        console.error('Error loading families:', error);
      }
    });
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(FamilyFormDialog, {
      width: '500px',
      maxWidth: '90vw'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadFamilies();
      }
    });
  }

  openEditDialog(family: Family): void {
    const dialogRef = this.dialog.open(FamilyFormDialog, {
      data: { family },
      width: '500px',
      maxWidth: '90vw'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadFamilies();
      }
    });
  }

  showAll(): void {
    this.pageSize.set(-1);
  }

  deleteFamily(family: Family): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer la famille "${family.familyName}" ?`)) {
      this.familyService.deleteFamily(family.familyCode).subscribe({
        next: () => {
          this.loadFamilies();
        },
        error: (error) => {
          console.error('Error deleting family:', error);
        }
      });
    }
  }
}
