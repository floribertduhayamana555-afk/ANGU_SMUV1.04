import { Component, inject, OnInit, AfterViewInit, signal, computed, viewChild } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { FormsModule } from '@angular/forms';
import { OperationService } from '../operation.service';
import { Operation } from '../../../core/models/operation';

@Component({
  imports: [MatTableModule, MatIconModule, MatInputModule, MatFormFieldModule, MatSortModule, MatPaginatorModule, FormsModule],
  selector: 'app-operation-list',
  styleUrl: './operation-list.scss',
  templateUrl: './operation-list.html',
})
export class OperationList implements OnInit, AfterViewInit {
  private operationService = inject(OperationService);
  operations = signal<Operation[]>([]);
  filterText = signal('');
  sortActive = signal('');
  sortDirection = signal<'asc' | 'desc'>('asc');
  pageIndex = signal(0);
  pageSize = signal(10);
  displayedColumns: string[] = ['operationName', 'oldValue', 'newValue', 'recordDate', 'pharmaName', 'username', 'status', 'createdAt'];
  sort = viewChild.required(MatSort);
  paginator = viewChild.required(MatPaginator);

  filteredOperations = computed(() => {
    const filter = this.filterText().toLowerCase();
    const allOperations = this.operations();
    const active = this.sortActive();
    const direction = this.sortDirection();

    let filtered = allOperations;

    if (filter) {
      filtered = allOperations.filter(operation =>
        operation.operationName.toLowerCase().includes(filter) ||
        operation.pharmaName.toLowerCase().includes(filter) ||
        operation.username.toLowerCase().includes(filter)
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

  paginatedOperations = computed(() => {
    const filtered = this.filteredOperations();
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
    this.loadOperations();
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

  loadOperations(): void {
    this.operationService.getOperations().subscribe({
      next: (response) => {
        this.operations.set(response.operationResponses);
      },
      error: (error) => {
        console.error('Error loading operations:', error);
      }
    });
  }

  showAll(): void {
    this.pageSize.set(-1);
  }
}
