import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { DashboardComponent } from './dashboard.component';
import { SkillService } from '../../services/skill.service';
import { Skill, CreateSkillDto, SkillCategory, SkillLevel } from '../../models/skill';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let mockSkillService: jest.Mocked<SkillService>;

  const mockSkills: Skill[] = [
    {
      id: '1',
      name: 'Angular',
      category: SkillCategory.Frontend,
      level: SkillLevel.Advanced,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '2',
      name: 'Node.js',
      category: SkillCategory.Backend,
      level: SkillLevel.Intermediate,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  beforeEach(async () => {
    const skillServiceMock = {
      getSkills: jest.fn().mockReturnValue(of(mockSkills)),
      getSkillsCount: jest.fn().mockReturnValue(of(2)),
      getSkillsByCategory: jest.fn().mockReturnValue(of({ 'Frontend': 1, 'Backend': 1 })),
      filterSkills: jest.fn().mockReturnValue(of(mockSkills)),
      createSkill: jest.fn(),
      updateSkill: jest.fn(),
      deleteSkill: jest.fn()
    };

    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
      providers: [
        { provide: SkillService, useValue: skillServiceMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    mockSkillService = TestBed.inject(SkillService) as jest.Mocked<SkillService>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load skills on init', () => {
    expect(mockSkillService.getSkills).toHaveBeenCalled();
    expect(component.skills).toEqual(mockSkills);
    expect(component.filteredSkills).toEqual(mockSkills);
  });

  it('should load stats on init', () => {
    expect(mockSkillService.getSkillsCount).toHaveBeenCalled();
    expect(mockSkillService.getSkillsByCategory).toHaveBeenCalled();
    expect(component.totalSkills).toBe(2);
    expect(component.categoryStats).toEqual({ 'Frontend': 1, 'Backend': 1 });
  });

  it('should show form when adding new skill', () => {
    component.onAddSkill();
    
    expect(component.showForm).toBe(true);
    expect(component.selectedSkill).toBeNull();
  });

  it('should show form when editing skill', () => {
    const skill = mockSkills[0];
    component.onEditSkill(skill);
    
    expect(component.showForm).toBe(true);
    expect(component.selectedSkill).toBe(skill);
  });

  it('should create new skill', () => {
    const newSkillData: CreateSkillDto = {
      name: 'React',
      category: SkillCategory.Frontend,
      level: SkillLevel.Intermediate
    };

    const createdSkill: Skill = {
      id: '3',
      ...newSkillData,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    mockSkillService.createSkill.mockReturnValue(of(createdSkill));

    component.selectedSkill = null;
    component.onSaveSkill(newSkillData);

    expect(mockSkillService.createSkill).toHaveBeenCalledWith(newSkillData);
    expect(component.showForm).toBe(false);
  });

  it('should update existing skill', () => {
    const skill = mockSkills[0];
    const updateData = { name: 'Angular Updated' };
    const updatedSkill = { ...skill, ...updateData };

    mockSkillService.updateSkill.mockReturnValue(of(updatedSkill));

    component.selectedSkill = skill;
    component.onSaveSkill(updateData);

    expect(mockSkillService.updateSkill).toHaveBeenCalledWith(skill.id, updateData);
    expect(component.showForm).toBe(false);
    expect(component.selectedSkill).toBeNull();
  });

  it('should delete skill', () => {
    const skill = mockSkills[0];
    mockSkillService.deleteSkill.mockReturnValue(of(true));

    component.onDeleteSkill(skill);

    expect(mockSkillService.deleteSkill).toHaveBeenCalledWith(skill.id);
  });

  it('should cancel form', () => {
    component.showForm = true;
    component.selectedSkill = mockSkills[0];

    component.onCancelForm();

    expect(component.showForm).toBe(false);
    expect(component.selectedSkill).toBeNull();
  });

  it('should apply filters', () => {
    const filters = { category: 'Frontend' };
    const filteredSkills = [mockSkills[0]];
    
    mockSkillService.filterSkills.mockReturnValue(of(filteredSkills));

    component.onFiltersChange({ category: filters.category as SkillCategory });

    expect(mockSkillService.filterSkills).toHaveBeenCalledWith({ category: filters.category as SkillCategory });
    expect(component.currentFilters).toEqual({ category: filters.category as SkillCategory });
  });

  it('should display correct stats in template', () => {
    const totalSkillsElement = fixture.debugElement.nativeElement.querySelector('.stat-card h3');
    expect(totalSkillsElement.textContent.trim()).toBe('2');
  });

  it('should show skill list when form is hidden', () => {
    component.showForm = false;
    fixture.detectChanges();

    const skillList = fixture.debugElement.nativeElement.querySelector('app-skill-list');
    expect(skillList).toBeTruthy();
  });

  it('should show skill form when form is visible', () => {
    component.showForm = true;
    fixture.detectChanges();

    const skillForm = fixture.debugElement.nativeElement.querySelector('app-skill-form');
    expect(skillForm).toBeTruthy();
  });

  it('should hide skill list when form is visible', () => {
    component.showForm = true;
    fixture.detectChanges();

    const skillList = fixture.debugElement.nativeElement.querySelector('app-skill-list');
    expect(skillList).toBeFalsy();
  });

  it('should reload stats after creating skill', () => {
    const newSkillData: CreateSkillDto = {
      name: 'React',
      category: SkillCategory.Frontend,
      level: SkillLevel.Intermediate
    };

    const createdSkill: Skill = {
      id: '3',
      ...newSkillData,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    mockSkillService.createSkill.mockReturnValue(of(createdSkill));
    
    // Reset call count
    mockSkillService.getSkillsCount.mockClear();
    mockSkillService.getSkillsByCategory.mockClear();

    component.selectedSkill = null;
    component.onSaveSkill(newSkillData);

    expect(mockSkillService.getSkillsCount).toHaveBeenCalled();
    expect(mockSkillService.getSkillsByCategory).toHaveBeenCalled();
  });
});