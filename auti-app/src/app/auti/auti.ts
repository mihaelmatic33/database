import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AutiService } from './service';

@Component({
  selector: 'app-auti',
  imports: [],
  templateUrl: './auti.html',
  styleUrl: './auti.css',
})
export class Auti implements OnInit {
  auti: any[] = [];
  pageSize = 5;
  currentPage = 1;
  sortColumn: string = '';
  sortDir: 'asc' | 'desc' = 'asc';

  get sorted(): any[] {
    if (!this.sortColumn) return this.auti;
    return [...this.auti].sort((a, b) => {
      const valA = a[this.sortColumn];
      const valB = b[this.sortColumn];
      if (valA < valB) return this.sortDir === 'asc' ? -1 : 1;
      if (valA > valB) return this.sortDir === 'asc' ? 1 : -1;
      return 0;
    });
  }

  sort(column: string): void {
    if (this.sortColumn === column) {
      this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column;
      this.sortDir = 'asc';
    }
    this.currentPage = 1;
  }

  get totalPages(): number {
    return Math.ceil(this.auti.length / this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get pagedAuti(): any[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.sorted.slice(start, start + this.pageSize);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  constructor(private autiService: AutiService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.autiService.getAuti().subscribe({
      next: (data: any) => {
        this.auti = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load auti:', err);
      }
    });
  }
}
