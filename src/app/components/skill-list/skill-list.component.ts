import { Component, EventEmitter, Input, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Skill, SkillCategory, SkillLevel } from "../../models/skill";
import { getCategoryLabel, getLevelLabel } from "../../utils/skill-labels";

@Component({
  selector: "app-skill-list",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card">
      <div
        class="card-header"
        style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;"
      >
        <h2 style="margin: 0;">
          <i class="fas fa-list"></i>
          Minhas Habilidades
          <span
            class="badge badge-primary"
            style="margin-left: 0.5rem; background: #667eea; color: white;"
          >
            {{ skills.length }}
          </span>
        </h2>
        <button class="btn btn-primary" (click)="onAddSkill()">
          <i class="fas fa-plus"></i>
          Nova Habilidade
        </button>
      </div>

      <div *ngIf="skills.length === 0" class="empty-state">
        <i class="fas fa-graduation-cap"></i>
        <h3>Nenhuma habilidade encontrada</h3>
        <p>Comece adicionando suas primeiras habilidades!</p>
        <button class="btn btn-primary" (click)="onAddSkill()">
          <i class="fas fa-plus"></i>
          Adicionar Primeira Habilidade
        </button>
      </div>

      <div *ngIf="skills.length > 0" class="table-responsive">
        <table class="table">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Categoria</th>
              <th>Nível</th>
              <th>Criado em</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            <tr
              *ngFor="let skill of skills; trackBy: trackBySkillId"
              class="fade-in"
            >
              <td>
                <strong>{{ skill.name }}</strong>
              </td>
              <td>
                <span
                  class="badge"
                  [ngClass]="{
                    'badge-frontend': skill.category === SkillCategory.Frontend,
                    'badge-backend': skill.category === SkillCategory.Backend,
                    'badge-devops': skill.category === SkillCategory.DevOps,
                    'badge-soft-skill':
                      skill.category === SkillCategory.SoftSkill
                  }"
                >
                  {{ getCategoryLabel(skill.category) }}
                </span>
              </td>
              <td>
                <span
                  class="badge"
                  [ngClass]="{
                    'badge-beginner': skill.level === SkillLevel.Beginner,
                    'badge-intermediate':
                      skill.level === SkillLevel.Intermediate,
                    'badge-advanced': skill.level === SkillLevel.Advanced
                  }"
                >
                  {{ getLevelLabel(skill.level) }}
                </span>
              </td>
              <td>
                <small class="text-muted">
                  {{ formatDate(skill.createdAt) }}
                </small>
              </td>
              <td>
                <div class="action-buttons" style="display: flex; gap: 0.5rem;">
                  <button
                    class="btn btn-sm btn-secondary"
                    (click)="onEditSkill(skill)"
                    title="Editar habilidade"
                  >
                    <i class="fas fa-edit"></i>
                  </button>
                  <button
                    class="btn btn-sm btn-danger"
                    (click)="onDeleteSkill(skill)"
                    title="Excluir habilidade"
                  >
                    <i class="fas fa-trash"></i>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class SkillListComponent {
  @Input() skills: Skill[] = [];
  @Output() addSkill = new EventEmitter<void>();
  @Output() editSkill = new EventEmitter<Skill>();
  @Output() deleteSkill = new EventEmitter<Skill>();

  public SkillCategory = SkillCategory;
  public SkillLevel = SkillLevel;

  trackBySkillId(index: number, skill: Skill): string {
    return skill.id;
  }

  getCategoryLabel(category: SkillCategory): string {
    return getCategoryLabel(category);
  }

  getLevelLabel(level: SkillLevel): string {
    return getLevelLabel(level);
  }

  formatDate(date: Date): string {
    return new Intl.DateTimeFormat("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(new Date(date));
  }

  onAddSkill(): void {
    this.addSkill.emit();
  }

  onEditSkill(skill: Skill): void {
    this.editSkill.emit(skill);
  }

  onDeleteSkill(skill: Skill): void {
    if (
      confirm(`Tem certeza que deseja excluir a habilidade "${skill.name}"?`)
    ) {
      this.deleteSkill.emit(skill);
    }
  }
}
