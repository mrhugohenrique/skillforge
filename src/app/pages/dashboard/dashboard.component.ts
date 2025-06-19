import { Component, OnInit, OnDestroy } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Subject, takeUntil, combineLatest } from "rxjs";
import { SkillService } from "../../services/skill.service";
import { SkillListComponent } from "../../components/skill-list/skill-list.component";
import { SkillFormComponent } from "../../components/skill-form/skill-form.component";
import { SkillFiltersComponent } from "../../components/skill-filters/skill-filters.component";
import {
  Skill,
  CreateSkillDto,
  UpdateSkillDto,
  SkillFilters,
} from "../../models/skill";

@Component({
  selector: "app-dashboard",
  standalone: true,
  imports: [
    CommonModule,
    SkillListComponent,
    SkillFormComponent,
    SkillFiltersComponent,
  ],
  template: `
    <div class="container">
      <header class="header">
        <h1>
          <i class="fas fa-hammer"></i>
          SkillForge
        </h1>
        <p>Gerencie suas habilidades profissionais de forma inteligente</p>
      </header>

      <div
        class="dashboard-stats"
        style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 2rem;"
      >
        <div
          class="stat-card card"
          style="text-align: center; padding: 1.5rem;"
        >
          <i
            class="fas fa-graduation-cap"
            style="font-size: 2rem; color: #667eea; margin-bottom: 0.5rem;"
          ></i>
          <h3 style="margin: 0; font-size: 2rem; color: #333;">
            {{ totalSkills }}
          </h3>
          <p style="margin: 0; color: #6c757d;">Total de Habilidades</p>
        </div>

        <div
          class="stat-card card"
          style="text-align: center; padding: 1.5rem;"
        >
          <i
            class="fas fa-laptop-code"
            style="font-size: 2rem; color: #28a745; margin-bottom: 0.5rem;"
          ></i>
          <h3 style="margin: 0; font-size: 2rem; color: #333;">
            {{ categoryStats["Frontend"] || 0 }}
          </h3>
          <p style="margin: 0; color: #6c757d;">Frontend</p>
        </div>

        <div
          class="stat-card card"
          style="text-align: center; padding: 1.5rem;"
        >
          <i
            class="fas fa-server"
            style="font-size: 2rem; color: #dc3545; margin-bottom: 0.5rem;"
          ></i>
          <h3 style="margin: 0; font-size: 2rem; color: #333;">
            {{ categoryStats["Backend"] || 0 }}
          </h3>
          <p style="margin: 0; color: #6c757d;">Backend</p>
        </div>

        <div
          class="stat-card card"
          style="text-align: center; padding: 1.5rem;"
        >
          <i
            class="fas fa-cogs"
            style="font-size: 2rem; color: #ffc107; margin-bottom: 0.5rem;"
          ></i>
          <h3 style="margin: 0; font-size: 2rem; color: #333;">
            {{ categoryStats["DevOps"] || 0 }}
          </h3>
          <p style="margin: 0; color: #6c757d;">DevOps</p>
        </div>
      </div>

      <app-skill-filters
        (filtersChange)="onFiltersChange($event)"
      ></app-skill-filters>

      <app-skill-form
        *ngIf="showForm"
        [skill]="selectedSkill"
        (save)="onSaveSkill($event)"
        (cancel)="onCancelForm()"
      ></app-skill-form>

      <app-skill-list
        *ngIf="!showForm"
        [skills]="filteredSkills"
        (addSkill)="onAddSkill()"
        (editSkill)="onEditSkill($event)"
        (deleteSkill)="onDeleteSkill($event)"
      ></app-skill-list>
    </div>
  `,
})
export class DashboardComponent implements OnInit, OnDestroy {
  private _destroy$ = new Subject<void>();

  skills: Skill[] = [];
  filteredSkills: Skill[] = [];
  selectedSkill: Skill | null = null;
  showForm = false;
  totalSkills = 0;
  categoryStats: { [key: string]: number } = {};
  currentFilters: SkillFilters = {};

  constructor(private _skillService: SkillService) {}

  ngOnInit(): void {
    this._loadSkills();
    this._loadStats();
  }

  ngOnDestroy(): void {
    this._destroy$.next();
    this._destroy$.complete();
  }

  private _loadSkills(): void {
    this._skillService
      .getSkills()
      .pipe(takeUntil(this._destroy$))
      .subscribe((skills) => {
        this.skills = skills;
        this._applyFilters();
      });
  }

  private _loadStats(): void {
    combineLatest([
      this._skillService.getSkillsCount(),
      this._skillService.getSkillsByCategory(),
    ])
      .pipe(takeUntil(this._destroy$))
      .subscribe(([count, categoryStats]) => {
        this.totalSkills = count;
        this.categoryStats = categoryStats;
      });
  }

  private _applyFilters(): void {
    this._skillService
      .filterSkills(this.currentFilters)
      .pipe(takeUntil(this._destroy$))
      .subscribe((filteredSkills) => {
        this.filteredSkills = filteredSkills;
      });
  }

  onFiltersChange(filters: SkillFilters): void {
    this.currentFilters = filters;
    this._applyFilters();
  }

  onAddSkill(): void {
    this.selectedSkill = null;
    this.showForm = true;
  }

  onEditSkill(skill: Skill): void {
    this.selectedSkill = skill;
    this.showForm = true;
  }

  onSaveSkill(skillData: CreateSkillDto | UpdateSkillDto): void {
    if (this.selectedSkill) {
      this._skillService
        .updateSkill(this.selectedSkill.id, skillData as UpdateSkillDto)
        .pipe(takeUntil(this._destroy$))
        .subscribe((updatedSkill) => {
          if (updatedSkill) {
            this.showForm = false;
            this.selectedSkill = null;
            this._loadStats();
          }
        });
    } else {
      this._skillService
        .createSkill(skillData as CreateSkillDto)
        .pipe(takeUntil(this._destroy$))
        .subscribe((newSkill) => {
          this.showForm = false;
          this._loadStats();
        });
    }
  }

  onDeleteSkill(skill: Skill): void {
    this._skillService
      .deleteSkill(skill.id)
      .pipe(takeUntil(this._destroy$))
      .subscribe((deleted) => {
        if (deleted) {
          this._loadStats();
        }
      });
  }

  onCancelForm(): void {
    this.showForm = false;
    this.selectedSkill = null;
  }
}
