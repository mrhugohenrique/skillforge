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
      <div class="card-header-row">
        <h2 class="card-title">
          <span>Habilidades</span>
          <span class="count-pill">{{ skills.length }}</span>
        </h2>
        <button class="btn btn-primary" (click)="onAddSkill()">
          <i class="fas fa-plus"></i>
          Nova habilidade
        </button>
      </div>

      <div *ngIf="skills.length === 0" class="empty-state">
        <div class="empty-icon">
          <i class="fas fa-graduation-cap"></i>
        </div>
        <h3>Nenhuma habilidade cadastrada</h3>
        <p>Adicione uma habilidade para começar o inventário</p>
        <button class="btn btn-primary" (click)="onAddSkill()">
          <i class="fas fa-plus"></i>
          Adicionar habilidade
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
            <tr *ngFor="let skill of skills; trackBy: trackBySkillId">
              <td>
                <span style="font-weight: 500;">{{ skill.name }}</span>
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
                  <span class="dot" aria-hidden="true"></span>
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
              <td class="date-cell">
                {{ formatDate(skill.createdAt) }}
              </td>
              <td>
                <div class="action-buttons">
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
