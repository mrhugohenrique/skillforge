import { ComponentFixture, TestBed } from "@angular/core/testing";
import { SkillFormComponent } from "./skill-form.component";
import { ReactiveFormsModule } from "@angular/forms";
import { Skill, SkillCategory, SkillLevel } from "../../models/skill";

describe("SkillFormComponent", () => {
  let component: SkillFormComponent;
  let fixture: ComponentFixture<SkillFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, SkillFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SkillFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should initialize form with skill data", () => {
    const skill: Skill = {
      id: "1",
      name: "Angular",
      category: SkillCategory.Frontend,
      level: SkillLevel.Advanced,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    component.skill = skill;
    component.ngOnInit();

    expect(component.skillForm.controls.name.value).toBe(skill.name);
    expect(component.skillForm.controls.category.value).toBe(skill.category);
    expect(component.skillForm.controls.level.value).toBe(skill.level);
  });

  it("should validate required fields", () => {
    const form = component.skillForm;
    expect(form.valid).toBeFalsy();

    form.controls.name?.setValue("");
    form.controls.category?.setValue("");
    form.controls.level?.setValue("");

    expect(form.controls.name?.errors?.["required"]).toBeTruthy();
    expect(form.controls.category?.errors?.["required"]).toBeTruthy();
    expect(form.controls.level?.errors?.["required"]).toBeTruthy();
  });

  it("should validate enum values", () => {
    const form = component.skillForm;

    // Preencher os campos obrigatórios com valores válidos
    form.controls.name?.setValue("Angular");
    form.controls.level?.setValue(SkillLevel.Advanced);
    form.controls.category?.setValue("InvalidCategory");
    form.controls.category?.markAsTouched();
    form.controls.category?.updateValueAndValidity();

    expect(form.controls.category?.errors?.["invalidEnum"]).toBeTruthy();

    form.controls.category?.setValue(SkillCategory.Frontend);
    form.controls.level?.setValue("InvalidLevel");
    form.controls.level?.markAsTouched();
    form.controls.level?.updateValueAndValidity();
    expect(form.controls.level?.errors?.["invalidEnum"]).toBeTruthy();
  });

  it("should emit save event with form data when valid", (done) => {
    const emitSpy = jest.spyOn(component.save, "emit");
    const form = component.skillForm;

    // Preencher o formulário com valores válidos
    form.controls.name?.setValue("Angular");
    form.controls.category?.setValue(SkillCategory.Frontend);
    form.controls.level?.setValue(SkillLevel.Advanced);

    // Forçar a validação
    form.controls.name?.updateValueAndValidity();
    form.controls.category?.updateValueAndValidity();
    form.controls.level?.updateValueAndValidity();

    expect(form.valid).toBeTruthy();

    component.onSubmit();

    setTimeout(() => {
      expect(emitSpy).toHaveBeenCalledWith({
        name: "Angular",
        category: SkillCategory.Frontend,
        level: SkillLevel.Advanced,
      });
      done();
    }, 600);
  });

  it("should not emit save event when form is invalid", () => {
    const emitSpy = jest.spyOn(component.save, "emit");
    const form = component.skillForm;

    form.controls.name?.setValue("");
    form.controls.category?.setValue("");
    form.controls.level?.setValue("");

    component.onSubmit();

    expect(emitSpy).not.toHaveBeenCalled();
  });

  it("should emit cancel event", () => {
    const emitSpy = jest.spyOn(component.cancel, "emit");
    component.onCancel();
    expect(emitSpy).toHaveBeenCalled();
  });

  it("should mark field as invalid when touched and empty", () => {
    const nameControl = component.skillForm.controls.name;
    nameControl?.setValue("");
    nameControl?.markAsTouched();
    expect(component.isFieldInvalid("name")).toBeTruthy();
  });

  it("should not mark field as invalid when untouched", () => {
    const nameControl = component.skillForm.controls.name;
    nameControl?.setValue("");
    expect(component.isFieldInvalid("name")).toBeFalsy();
  });

  it("should not mark field as invalid when valid", () => {
    const nameControl = component.skillForm.controls.name;
    nameControl?.setValue("Angular");
    nameControl?.markAsTouched();
    expect(component.isFieldInvalid("name")).toBeFalsy();
  });
});
