import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import {
  Skill,
  CreateSkillDto,
  UpdateSkillDto,
  SkillCategory,
  SkillLevel,
} from "../../models/skill";
import { enumValidator } from "../../validators/enum-validator";

@Component({
  selector: "app-skill-form",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="card">
      <div class="card-header-row">
        <h2 class="card-title">
          {{ isEditMode ? "Editar habilidade" : "Nova habilidade" }}
        </h2>
      </div>

      <form [formGroup]="skillForm" (ngSubmit)="onSubmit()">
        <div class="form-group">
          <label class="form-label" for="name">Nome da habilidade</label>
          <input
            type="text"
            id="name"
            class="form-control"
            [class.is-invalid]="isFieldInvalid('name')"
            formControlName="name"
            placeholder="Ex.: Angular, TypeScript, Docker"
          />
          <div class="invalid-feedback" *ngIf="isFieldInvalid('name')">
            <div *ngIf="skillForm.controls.name?.errors?.['required']">
              Informe o nome da habilidade
            </div>
            <div *ngIf="skillForm.controls.name?.errors?.['minlength']">
              Mínimo de 2 caracteres
            </div>
            <div *ngIf="skillForm.controls.name?.errors?.['maxlength']">
              Máximo de 50 caracteres
            </div>
          </div>
        </div>

        <div class="row">
          <div>
            <div class="form-group">
              <label class="form-label" for="category">Categoria</label>
              <select
                id="category"
                class="form-control"
                [class.is-invalid]="isFieldInvalid('category')"
                formControlName="category"
              >
                <option value="">Selecione uma categoria</option>
                <option *ngFor="let category of categories" [value]="category">
                  {{ category }}
                </option>
              </select>
              <div class="invalid-feedback" *ngIf="isFieldInvalid('category')">
                Selecione uma categoria
              </div>
            </div>
          </div>

          <div>
            <div class="form-group">
              <label class="form-label" for="level">Nível</label>
              <select
                id="level"
                class="form-control"
                [class.is-invalid]="isFieldInvalid('level')"
                formControlName="level"
              >
                <option value="">Selecione um nível</option>
                <option *ngFor="let level of levels" [value]="level">
                  {{ level }}
                </option>
              </select>
              <div class="invalid-feedback" *ngIf="isFieldInvalid('level')">
                Selecione um nível
              </div>
            </div>
          </div>
        </div>

        <div class="form-actions">
          <button type="button" class="btn btn-secondary" (click)="onCancel()">
            Cancelar
          </button>
          <button
            type="submit"
            class="btn btn-primary"
            [disabled]="skillForm.invalid || isSubmitting"
          >
            {{
              isSubmitting ? "Salvando" : isEditMode ? "Atualizar" : "Salvar"
            }}
          </button>
        </div>
      </form>
    </div>
  `,
})
export class SkillFormComponent implements OnInit {
  @Input() skill: Skill | null = null;
  @Output() save = new EventEmitter<CreateSkillDto | UpdateSkillDto>();
  @Output() cancel = new EventEmitter<void>();

  skillForm: FormGroup<{
    name: FormControl<string>;
    category: FormControl<string>;
    level: FormControl<string>;
  }>;
  isSubmitting = false;

  categories = Object.values(SkillCategory);
  levels = Object.values(SkillLevel);

  constructor(private _fb: FormBuilder) {
    this.skillForm = this._createForm();
  }

  ngOnInit(): void {
    if (this.skill) {
      this.skillForm.patchValue({
        name: this.skill.name,
        category: this.skill.category,
        level: this.skill.level,
      });
    }
  }

  get isEditMode(): boolean {
    return !!this.skill;
  }

  private _createForm(): FormGroup<{
    name: FormControl<string>;
    category: FormControl<string>;
    level: FormControl<string>;
  }> {
    return this._fb.group({
      name: [
        "",
        [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(50),
        ],
      ],
      category: ["", [Validators.required, enumValidator(SkillCategory)]],
      level: ["", [Validators.required, enumValidator(SkillLevel)]],
    }) as FormGroup<{
      name: FormControl<string>;
      category: FormControl<string>;
      level: FormControl<string>;
    }>;
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.skillForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  onSubmit(): void {
    if (this.skillForm.valid && !this.isSubmitting) {
      this.isSubmitting = true;
      const formValue = this.skillForm.value;
      const skillData: CreateSkillDto | UpdateSkillDto = {
        name: formValue.name?.trim() ?? "",
        category: formValue.category as SkillCategory,
        level: formValue.level as SkillLevel,
      };
      this.save.emit(skillData);
      this.isSubmitting = false;
      Object.keys(this.skillForm.controls).forEach((key) => {
        this.skillForm.get(key)?.markAsTouched();
      });
    } else {
      Object.keys(this.skillForm.controls).forEach((key) => {
        this.skillForm.get(key)?.markAsTouched();
      });
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
