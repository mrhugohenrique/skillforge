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
      <h2>{{ isEditMode ? "Edit Skill" : "New Skill" }}</h2>

      <form [formGroup]="skillForm" (ngSubmit)="onSubmit()">
        <div class="form-group">
          <label class="form-label" for="name">Skill Name *</label>
          <input
            type="text"
            id="name"
            class="form-control"
            [class.is-invalid]="isFieldInvalid('name')"
            formControlName="name"
            placeholder="e.g. Angular, TypeScript, Communication..."
          />
          <div class="invalid-feedback" *ngIf="isFieldInvalid('name')">
            <div *ngIf="skillForm.controls.name?.errors?.['required']">
              Skill name is required
            </div>
            <div *ngIf="skillForm.controls.name?.errors?.['minlength']">
              Name must be at least 2 characters
            </div>
            <div *ngIf="skillForm.controls.name?.errors?.['maxlength']">
              Name must be at most 50 characters
            </div>
          </div>
        </div>

        <div class="row">
          <div class="col-md-6">
            <div class="form-group">
              <label class="form-label" for="category">Category *</label>
              <select
                id="category"
                class="form-control"
                [class.is-invalid]="isFieldInvalid('category')"
                formControlName="category"
              >
                <option value="">Select a category</option>
                <option *ngFor="let category of categories" [value]="category">
                  {{ category }}
                </option>
              </select>
              <div class="invalid-feedback" *ngIf="isFieldInvalid('category')">
                Category is required
              </div>
            </div>
          </div>

          <div class="col-md-6">
            <div class="form-group">
              <label class="form-label" for="level">Level *</label>
              <select
                id="level"
                class="form-control"
                [class.is-invalid]="isFieldInvalid('level')"
                formControlName="level"
              >
                <option value="">Select a level</option>
                <option *ngFor="let level of levels" [value]="level">
                  {{ level }}
                </option>
              </select>
              <div class="invalid-feedback" *ngIf="isFieldInvalid('level')">
                Level is required
              </div>
            </div>
          </div>
        </div>

        <div
          class="form-actions"
          style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 2rem;"
        >
          <button type="button" class="btn btn-secondary" (click)="onCancel()">
            <i class="fas fa-times"></i>
            Cancel
          </button>
          <button
            type="submit"
            class="btn btn-primary"
            [disabled]="skillForm.invalid || isSubmitting"
          >
            <i
              class="fas"
              [class.fa-save]="!isSubmitting"
              [class.fa-spinner]="isSubmitting"
              [class.fa-spin]="isSubmitting"
            ></i>
            {{
              isSubmitting ? "Saving..." : isEditMode ? "Update" : "Save"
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
