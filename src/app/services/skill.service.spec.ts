import { TestBed } from "@angular/core/testing";
import { SkillService } from "./skill.service";
import {
  CreateSkillDto,
  SkillCategory,
  SkillLevel,
  UpdateSkillDto,
} from "../models/skill";
import { lastValueFrom } from "rxjs";
import { take } from "rxjs/operators";

describe("SkillService", () => {
  let service: SkillService;
  let mockLocalStorage: { [key: string]: string };

  beforeEach(() => {
    mockLocalStorage = {};

    Object.defineProperty(window, "localStorage", {
      value: {
        getItem: jest.fn((key: string) => mockLocalStorage[key] || null),
        setItem: jest.fn((key: string, value: string) => {
          mockLocalStorage[key] = value;
        }),
        removeItem: jest.fn((key: string) => {
          delete mockLocalStorage[key];
        }),
        clear: jest.fn(() => {
          mockLocalStorage = {};
        }),
      },
      writable: true,
    });

    TestBed.configureTestingModule({});
    service = TestBed.inject(SkillService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });

  it("should initialize with default skills when localStorage is empty", async () => {
    const skills = await lastValueFrom(service.getSkills().pipe(take(1)));
    expect(skills.length).toBe(5);
    expect(skills[0].name).toBe("Angular");
    expect(skills[0].category).toBe("Frontend");
  });

  it("should create a new skill", async () => {
    const newSkillData: CreateSkillDto = {
      name: "React",
      category: SkillCategory.Frontend,
      level: SkillLevel.Intermediate,
    };

    const createdSkill = await lastValueFrom(
      service.createSkill(newSkillData).pipe(take(1))
    );
    expect(createdSkill.name).toBe("React");
    expect(createdSkill.category).toBe("Frontend");
    expect(createdSkill.level).toBe("Intermediate");
    expect(createdSkill.id).toBeDefined();
    expect(createdSkill.createdAt).toBeInstanceOf(Date);
    expect(createdSkill.updatedAt).toBeInstanceOf(Date);
  });

  it("should update an existing skill", async () => {
    const skills = await lastValueFrom(service.getSkills().pipe(take(1)));
    const firstSkill = skills[0];

    const updateData: UpdateSkillDto = {
      name: "Angular Updated",
      level: SkillLevel.Beginner,
    };

    const updatedSkill = await lastValueFrom(
      service.updateSkill(firstSkill.id, updateData).pipe(take(1))
    );

    expect(updatedSkill).not.toBeNull();
    expect(updatedSkill!.name).toBe("Angular Updated");
    expect(updatedSkill!.category).toBe(firstSkill.category);
  });

  it("should return null when updating non-existent skill", async () => {
    const result = await lastValueFrom(
      service.updateSkill("non-existent-id", { name: "Fake" }).pipe(take(1))
    );
    expect(result).toBeNull();
  });

  it("should delete an existing skill", async () => {
    const skills = await lastValueFrom(service.getSkills().pipe(take(1)));
    const firstSkill = skills[0];
    const initialCount = skills.length;

    const deleted = await lastValueFrom(
      service.deleteSkill(firstSkill.id).pipe(take(1))
    );
    expect(deleted).toBe(true);

    const updatedSkills = await lastValueFrom(
      service.getSkills().pipe(take(1))
    );
    expect(updatedSkills.length).toBe(initialCount - 1);
    expect(updatedSkills.find((s) => s.id === firstSkill.id)).toBeUndefined();
  });

  it("should return false when deleting non-existent skill", async () => {
    const deleted = await lastValueFrom(
      service.deleteSkill("non-existent-id").pipe(take(1))
    );
    expect(deleted).toBe(false);
  });

  it("should get skill by id", async () => {
    const skills = await lastValueFrom(service.getSkills().pipe(take(1)));
    const firstSkill = skills[0];

    const foundSkill = await lastValueFrom(
      service.getSkillById(firstSkill.id).pipe(take(1))
    );
    expect(foundSkill).toBeDefined();
    expect(foundSkill!.id).toBe(firstSkill.id);
    expect(foundSkill!.name).toBe(firstSkill.name);
  });

  it("should return undefined for non-existent skill id", async () => {
    const skill = await lastValueFrom(
      service.getSkillById("non-existent-id").pipe(take(1))
    );
    expect(skill).toBeUndefined();
  });

  it("should filter skills by category", async () => {
    const filteredSkills = await lastValueFrom(
      service.filterSkills({ category: SkillCategory.Frontend }).pipe(take(1))
    );
    expect(filteredSkills.length).toBeGreaterThan(0);
    filteredSkills.forEach((skill) => expect(skill.category).toBe("Frontend"));
  });
  it("should filter skills by level", async () => {
    const filteredSkills = await lastValueFrom(
      service.filterSkills({ level: SkillLevel.Advanced }).pipe(take(1))
    );
    expect(filteredSkills.length).toBeGreaterThan(0);
    filteredSkills.forEach((skill) =>
      expect(skill.level).toBe(SkillLevel.Advanced)
    );
  });

  it("should filter skills by search term", async () => {
    const filteredSkills = await lastValueFrom(
      service.filterSkills({ search: "angular" }).pipe(take(1))
    );
    expect(filteredSkills.length).toBeGreaterThan(0);
    filteredSkills.forEach((skill) => {
      expect(skill.name.toLowerCase()).toContain("angular");
    });
  });

  it("should return all skills when no filters applied", async () => {
    const allSkills = await lastValueFrom(service.getSkills().pipe(take(1)));
    const filteredSkills = await lastValueFrom(
      service.filterSkills({}).pipe(take(1))
    );
    expect(filteredSkills.length).toBe(allSkills.length);
  });

  it("should get skills count", async () => {
    const count = await lastValueFrom(service.getSkillsCount().pipe(take(1)));
    expect(count).toBeGreaterThan(0);
  });

  it("should get skills by category count", async () => {
    const categoryCount = await lastValueFrom(
      service.getSkillsByCategory().pipe(take(1))
    );
    expect(categoryCount).toBeDefined();
    expect(categoryCount["Frontend"]).toBeGreaterThan(0);
    expect(categoryCount["Backend"]).toBeGreaterThan(0);
  });

  it("should persist skills to localStorage", async () => {
    const newSkillData: CreateSkillDto = {
      name: "Vue.js",
      category: SkillCategory.Frontend,
      level: SkillLevel.Beginner,
    };

    await lastValueFrom(service.createSkill(newSkillData).pipe(take(1)));

    expect(localStorage.setItem).toHaveBeenCalled();
    const savedData = mockLocalStorage["skillforge_skills"];
    expect(savedData).toBeDefined();
    const parsedData = JSON.parse(savedData);
    expect(parsedData.some((skill: any) => skill.name === "Vue.js")).toBe(true);
  });
});
