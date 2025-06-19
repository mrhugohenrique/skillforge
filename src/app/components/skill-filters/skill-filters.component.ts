import { Component, EventEmitter, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { SkillFilters, SkillCategory, SkillLevel } from "../../models/skill";

@Component({
  selector: "app-skill-filters",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card">
      <h3 style="margin-bottom: 1.5rem;">
        <i class="fas fa-filter"></i>
        Filtros
      </h3>

      <div class="filters">
        <div class="filter-group">
          <label class="form-label" for="search">Buscar por nome</label>
          <input
            type="text"
            id="search"
            class="form-control"
            placeholder="Digite o nome da habilidade..."
            [(ngModel)]="filters.search"
            (input)="onFiltersChange()"
          />
        </div>

        <div class="filter-group">
          <label class="form-label" for="category">Categoria</label>
          <select
            id="category"
            class="form-control"
            [(ngModel)]="filters.category"
            (change)="onFiltersChange()"
          >
            <option value="all">Todas as categorias</option>
            <option *ngFor="let category of categories" [value]="category">
              {{ category }}
            </option>
          </select>
        </div>

        <div class="filter-group">
          <label class="form-label" for="level">Nível</label>
          <select
            id="level"
            class="form-control"
            [(ngModel)]="filters.level"
            (change)="onFiltersChange()"
          >
            <option value="all">Todos os níveis</option>
            <option *ngFor="let level of levels" [value]="level">
              {{ level }}
            </option>
          </select>
        </div>

        <div class="filter-group" style="display: flex; align-items: end;">
          <button
            type="button"
            class="btn btn-secondary"
            (click)="clearFilters()"
            [disabled]="!hasActiveFilters()"
          >
            <i class="fas fa-times"></i>
            Limpar Filtros
          </button>
        </div>
      </div>
    </div>
  `,
})
export class SkillFiltersComponent {
  @Output() filtersChange = new EventEmitter<SkillFilters>();

  categories = Object.values(SkillCategory);
  levels = Object.values(SkillLevel);

  filters: SkillFilters = {
    search: "",
    category: SkillCategory.All,
    level: SkillLevel.All,
  };

  onFiltersChange(): void {
    const activeFilters: SkillFilters = {};
    if (this.filters.search && this.filters.search.trim()) {
      activeFilters.search = this.filters.search.trim();
    }
    if (this.filters.category !== SkillCategory.All) {
      activeFilters.category = this.filters.category as SkillCategory;
    }
    if (this.filters.level !== SkillLevel.All) {
      activeFilters.level = this.filters.level as SkillLevel;
    }
    this.filtersChange.emit(activeFilters);
  }

  clearFilters(): void {
    this.filters = {
      search: "",
      category: SkillCategory.All,
      level: SkillLevel.All,
    };
    this.onFiltersChange();
  }

  hasActiveFilters(): boolean {
    return !!(
      (this.filters.search && this.filters.search.trim()) ||
      this.filters.category !== SkillCategory.All ||
      this.filters.level !== SkillLevel.All
    );
  }
}
