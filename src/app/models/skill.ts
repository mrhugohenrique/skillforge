export enum SkillCategory {
  Frontend = 'Frontend',
  Backend = 'Backend',
  DevOps = 'DevOps',
  SoftSkill = 'Soft Skill',
  All = 'All'
}

export enum SkillLevel {
  Beginner = 'Beginner',
  Intermediate = 'Intermediate',
  Advanced = 'Advanced',
  All = 'All'
}

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  level: SkillLevel;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateSkillDto {
  name: string;
  category: SkillCategory;
  level: SkillLevel;
}

export interface UpdateSkillDto extends Partial<CreateSkillDto> {}

export interface SkillFilters {
  category?: SkillCategory;
  level?: SkillLevel;
  search?: string;
}
