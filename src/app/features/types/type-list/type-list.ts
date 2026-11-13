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
import { TypeService } from '../type.service';
import { Type } from '../../../core/models/type';
import { TypeFormDialog } from '../type-form-dialog/type-form-dialog';
import { AuthService } from '../../auth/auth.service';

@Component({
  imports: [MatTableModule, MatButtonModule, MatIconModule, MatInputModule, MatFormFieldModule, MatSortModule, MatPaginatorModule, MatDialogModule, MatMenuModule, FormsModule],
  selector: 'app-type-list',
  styleUrl: './type-list.scss',
  templateUrl: './type-list.html',
})
export class TypeList implements OnInit, AfterViewInit {
  private typeService = inject(TypeService);
  private dialog = inject(MatDialog);
  private authService = inject(AuthService);
  types = signal<Type[]>([]);
  filterText = signal('');
  sortActive = signal('');
  sortDirection = signal<'asc' | 'desc'>('asc');
  pageIndex = signal(0);
  pageSize = signal(10);
  displayedColumns: string[] = ['typeName', 'actions'];
  sort = viewChild.required(MatSort);
  paginator = viewChild.required(MatPaginator);

  filteredTypes = computed(() => {
    const filter = this.filterText().toLowerCase();
    const allTypes = this.types();
    const active = this.sortActive();
    const direction = this.sortDirection();

    let filtered = allTypes;

    if (filter) {
      filtered = allTypes.filter(type =>
        type.typeName.toLowerCase().includes(filter) ||
        type.typeCode.toLowerCase().includes(filter)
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

  paginatedTypes = computed(() => {
    const filtered = this.filteredTypes();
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
    this.loadTypes();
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

  loadTypes(): void {
    this.typeService.getTypes().subscribe({
      next: (response) => {
        this.types.set(response.typeResponses);
      },
      error: (error) => {
        console.error('Error loading types:', error);
      }
    });
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(TypeFormDialog, {
      width: '500px',
      maxWidth: '90vw'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadTypes();
      }
    });
  }

  openEditDialog(type: Type): void {
    const dialogRef = this.dialog.open(TypeFormDialog, {
      data: { type },
      width: '500px',
      maxWidth: '90vw'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadTypes();
      }
    });
  }

  showAll(): void {
    this.pageSize.set(-1);
  }

  deleteType(type: Type): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le type "${type.typeName}" ?`)) {
      this.typeService.deleteType(type.typeCode).subscribe({
        next: () => {
          this.loadTypes();
        },
        error: (error) => {
          console.error('Error deleting type:', error);
        }
      });
    }
  }
}
