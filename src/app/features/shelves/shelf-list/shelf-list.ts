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
import { ShelfService } from '../shelf.service';
import { Shelf } from '../../../core/models/shelf';
import { ShelfFormDialog } from '../shelf-form-dialog/shelf-form-dialog';
import { AuthService } from '../../auth/auth.service';

@Component({
  imports: [MatTableModule, MatButtonModule, MatIconModule, MatInputModule, MatFormFieldModule, MatSortModule, MatPaginatorModule, MatDialogModule, MatMenuModule, FormsModule],
  selector: 'app-shelf-list',
  styleUrl: './shelf-list.scss',
  templateUrl: './shelf-list.html',
})
export class ShelfList implements OnInit, AfterViewInit {
  private shelfService = inject(ShelfService);
  private dialog = inject(MatDialog);
  private authService = inject(AuthService);
  shelves = signal<Shelf[]>([]);
  filterText = signal('');
  sortActive = signal('');
  sortDirection = signal<'asc' | 'desc'>('asc');
  pageIndex = signal(0);
  pageSize = signal(10);
  displayedColumns: string[] = ['shelfName', 'actions'];
  sort = viewChild.required(MatSort);
  paginator = viewChild.required(MatPaginator);

  filteredShelves = computed(() => {
    const filter = this.filterText().toLowerCase();
    const allShelves = this.shelves();
    const active = this.sortActive();
    const direction = this.sortDirection();

    let filtered = allShelves;

    if (filter) {
      filtered = allShelves.filter(shelf =>
        shelf.shelfName.toLowerCase().includes(filter) ||
        shelf.shelfCode.toLowerCase().includes(filter)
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

  paginatedShelves = computed(() => {
    const filtered = this.filteredShelves();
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
    this.loadShelves();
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

  loadShelves(): void {
    this.shelfService.getShelves().subscribe({
      next: (response) => {
        this.shelves.set(response.shelfResponses);
      },
      error: (error) => {
        console.error('Error loading shelves:', error);
      }
    });
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(ShelfFormDialog, {
      width: '500px',
      maxWidth: '90vw'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadShelves();
      }
    });
  }

  openEditDialog(shelf: Shelf): void {
    const dialogRef = this.dialog.open(ShelfFormDialog, {
      data: { shelf },
      width: '500px',
      maxWidth: '90vw'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadShelves();
      }
    });
  }

  showAll(): void {
    this.pageSize.set(-1);
  }

  deleteShelf(shelf: Shelf): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer l'étagère "${shelf.shelfName}" ?`)) {
      this.shelfService.deleteShelf(shelf.shelfCode).subscribe({
        next: () => {
          this.loadShelves();
        },
        error: (error) => {
          console.error('Error deleting shelf:', error);
        }
      });
    }
  }
}
