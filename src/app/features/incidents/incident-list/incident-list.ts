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
import { IncidentService } from '../incident.service';
import { Incident } from '../../../core/models/incident';
import { IncidentFormDialog } from '../incident-form-dialog/incident-form-dialog';
import { AuthService } from '../../auth/auth.service';

@Component({
  imports: [MatTableModule, MatButtonModule, MatIconModule, MatInputModule, MatFormFieldModule, MatSortModule, MatPaginatorModule, MatDialogModule, MatMenuModule, FormsModule],
  selector: 'app-incident-list',
  styleUrl: './incident-list.scss',
  templateUrl: './incident-list.html',
})
export class IncidentList implements OnInit, AfterViewInit {
  private incidentService = inject(IncidentService);
  private dialog = inject(MatDialog);
  private authService = inject(AuthService);
  incidents = signal<Incident[]>([]);
  filterText = signal('');
  sortActive = signal('');
  sortDirection = signal<'asc' | 'desc'>('asc');
  pageIndex = signal(0);
  pageSize = signal(10);
  displayedColumns: string[] = ['incidentName', 'productName', 'qty', 'price', 'amount', 'recordDate', 'pharmaName', 'status', 'actions'];
  sort = viewChild.required(MatSort);
  paginator = viewChild.required(MatPaginator);

  filteredIncidents = computed(() => {
    const filter = this.filterText().toLowerCase();
    const allIncidents = this.incidents();
    const active = this.sortActive();
    const direction = this.sortDirection();

    let filtered = allIncidents;

    if (filter) {
      filtered = allIncidents.filter(incident =>
        incident.incidentName.toLowerCase().includes(filter) ||
        incident.productName.toLowerCase().includes(filter) ||
        incident.pharmaName.toLowerCase().includes(filter) ||
        incident.incidentCode.toLowerCase().includes(filter)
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

  paginatedIncidents = computed(() => {
    const filtered = this.filteredIncidents();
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
    this.loadIncidents();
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

  loadIncidents(): void {
    this.incidentService.getIncidents().subscribe({
      next: (response) => {
        this.incidents.set(response.incidentResponses);
      },
      error: (error) => {
        console.error('Error loading incidents:', error);
      }
    });
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(IncidentFormDialog, {
      width: '600px',
      maxWidth: '90vw'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadIncidents();
      }
    });
  }

  openEditDialog(incident: Incident): void {
    const dialogRef = this.dialog.open(IncidentFormDialog, {
      data: { incident },
      width: '600px',
      maxWidth: '90vw'
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadIncidents();
      }
    });
  }

  showAll(): void {
    this.pageSize.set(-1);
  }

  deleteIncident(incident: Incident): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer l'incident "${incident.incidentName}" ?`)) {
      this.incidentService.deleteIncident(incident.incidentCode).subscribe({
        next: () => {
          this.loadIncidents();
        },
        error: (error) => {
          console.error('Error deleting incident:', error);
        }
      });
    }
  }

  toggleStatus(incident: Incident): void {
    if (incident.status === 'ACTIVE') {
      this.incidentService.disableIncident(incident.incidentCode).subscribe({
        next: () => {
          this.loadIncidents();
        },
        error: (error) => {
          console.error('Error disabling incident:', error);
        }
      });
    } else {
      this.incidentService.enableIncident(incident.incidentCode).subscribe({
        next: () => {
          this.loadIncidents();
        },
        error: (error) => {
          console.error('Error enabling incident:', error);
        }
      });
    }
  }
}
