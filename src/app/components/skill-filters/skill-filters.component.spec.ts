import { ComponentFixture, TestBed } from "@angular/core/testing";
import { SkillFiltersComponent } from "./skill-filters.component";
import { FormsModule } from "@angular/forms";
import { SkillCategory, SkillLevel } from "../../models/skill";

describe("SkillFiltersComponent", () => {
  let component: SkillFiltersComponent;
  let fixture: ComponentFixture<SkillFiltersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsModule, SkillFiltersComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SkillFiltersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should emit filters when search changes", () => {
    const emitSpy = jest.spyOn(component.filtersChange, "emit");
    const searchTerm = "test";
    component.filters.search = searchTerm;
    component.onFiltersChange();
    expect(emitSpy).toHaveBeenCalledWith({ search: searchTerm });
  });

  it("should emit filters when category changes", () => {
    const emitSpy = jest.spyOn(component.filtersChange, "emit");
    component.filters.category = SkillCategory.Frontend;
    component.onFiltersChange();
    expect(emitSpy).toHaveBeenCalledWith({ category: SkillCategory.Frontend });
  });

  it("should emit filters when level changes", () => {
    const emitSpy = jest.spyOn(component.filtersChange, "emit");
    component.filters.level = SkillLevel.Advanced;
    component.onFiltersChange();
    expect(emitSpy).toHaveBeenCalledWith({ level: SkillLevel.Advanced });
  });

  it("should clear all filters", () => {
    const emitSpy = jest.spyOn(component.filtersChange, "emit");
    component.filters = {
      search: "test",
      category: SkillCategory.Frontend,
      level: SkillLevel.Advanced,
    };
    component.clearFilters();
    expect(component.filters).toEqual({
      search: "",
      category: SkillCategory.All,
      level: SkillLevel.All,
    });
    expect(emitSpy).toHaveBeenCalledWith({});
  });

  it("should check for active filters", () => {
    component.filters = {
      search: "",
      category: SkillCategory.All,
      level: SkillLevel.All,
    };
    expect(component.hasActiveFilters()).toBeFalsy();

    component.filters.search = "test";
    expect(component.hasActiveFilters()).toBeTruthy();

    component.filters.search = "";
    component.filters.category = SkillCategory.Frontend;
    expect(component.hasActiveFilters()).toBeTruthy();

    component.filters.category = SkillCategory.All;
    component.filters.level = SkillLevel.Advanced;
    expect(component.hasActiveFilters()).toBeTruthy();
  });
});
