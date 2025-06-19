import { ComponentFixture, TestBed } from "@angular/core/testing";
import { SkillListComponent } from "./skill-list.component";
import { Skill, SkillCategory, SkillLevel } from "../../models/skill";
import { getCategoryLabel, getLevelLabel } from "../../utils/skill-labels";
import { By } from "@angular/platform-browser";

describe("SkillListComponent", () => {
  let component: SkillListComponent;
  let fixture: ComponentFixture<SkillListComponent>;
  let mockSkills: Skill[];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkillListComponent],
    }).compileComponents();

    mockSkills = [
      {
        id: "1",
        name: "Angular",
        category: SkillCategory.Frontend,
        level: SkillLevel.Advanced,
        createdAt: new Date("2024-01-01"),
        updatedAt: new Date("2024-01-01"),
      },
      {
        id: "2",
        name: "Node.js",
        category: SkillCategory.Backend,
        level: SkillLevel.Intermediate,
        createdAt: new Date("2024-02-01"),
        updatedAt: new Date("2024-02-01"),
      },
    ];
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SkillListComponent);
    component = fixture.componentInstance;
    component.skills = mockSkills;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should display all skills in the list", () => {
    const skillElements = fixture.debugElement.queryAll(By.css("tr.fade-in"));
    expect(skillElements.length).toBe(mockSkills.length);
  });

  it("should display correct skill information", () => {
    const skillRows = fixture.debugElement.queryAll(By.css("tr.fade-in"));
    const firstSkillRow = skillRows[0];
    const skillName = firstSkillRow.query(By.css("td strong")).nativeElement.textContent;
    const skillCategory = firstSkillRow.query(By.css("td .badge")).nativeElement.textContent;
    const skillLevel = firstSkillRow.queryAll(By.css("td .badge"))[1].nativeElement.textContent;
    expect(skillName).toContain(mockSkills[0].name);
    expect(skillCategory).toContain(getCategoryLabel(mockSkills[0].category));
    expect(skillLevel).toContain(getLevelLabel(mockSkills[0].level));
  });

  it("should emit addSkill event when add button is clicked", () => {
    const emitSpy = jest.spyOn(component.addSkill, "emit");
    const addButton = fixture.debugElement.query(By.css(".btn.btn-primary"));
    addButton.triggerEventHandler("click", null);
    expect(emitSpy).toHaveBeenCalled();
  });

  it("should emit editSkill event when edit button is clicked", () => {
    const emitSpy = jest.spyOn(component.editSkill, "emit");
    const skillRows = fixture.debugElement.queryAll(By.css("tr.fade-in"));
    const editButton = skillRows[0].query(By.css(".btn-secondary"));
    editButton.triggerEventHandler("click", null);
    expect(emitSpy).toHaveBeenCalledWith(mockSkills[0]);
  });

  it("should emit deleteSkill event when delete is confirmed", () => {
    const emitSpy = jest.spyOn(component.deleteSkill, "emit");
    jest.spyOn(window, "confirm").mockReturnValue(true);
    const skillRows = fixture.debugElement.queryAll(By.css("tr.fade-in"));
    const deleteButton = skillRows[0].query(By.css(".btn-danger"));
    deleteButton.triggerEventHandler("click", null);
    expect(emitSpy).toHaveBeenCalledWith(mockSkills[0]);
  });

  it("should not emit deleteSkill event when delete is cancelled", () => {
    const emitSpy = jest.spyOn(component.deleteSkill, "emit");
    jest.spyOn(window, "confirm").mockReturnValue(false);
    const skillRows = fixture.debugElement.queryAll(By.css("tr.fade-in"));
    const deleteButton = skillRows[0].query(By.css(".btn-danger"));
    deleteButton.triggerEventHandler("click", null);
    expect(emitSpy).not.toHaveBeenCalled();
  });

  it("should format date correctly", () => {
    const formattedDate = component.formatDate(new Date(Date.UTC(2024, 0, 1)));
    expect(["01/01/2024", "31/12/2023"]).toContain(formattedDate);
  });

  it("should track skills by id", () => {
    const trackResult = component.trackBySkillId(0, mockSkills[0]);
    expect(trackResult).toBe(mockSkills[0].id);
  });
});
