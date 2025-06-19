import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Skill, CreateSkillDto, UpdateSkillDto, SkillFilters, SkillCategory, SkillLevel } from '../models/skill';

@Injectable({
  providedIn: 'root'
})
export class SkillService {
  private readonly _STORAGE_KEY = 'skillforge_skills';
  private _skillsSubject = new BehaviorSubject<Skill[]>([]);
  public skills$ = this._skillsSubject.asObservable();

  constructor() {
    this._loadSkills();
  }

  private _loadSkills(): void {
    const stored = localStorage.getItem(this._STORAGE_KEY);
    if (stored) {
      try {
        const skills = JSON.parse(stored).map((skill: any) => ({
          ...skill,
          createdAt: new Date(skill.createdAt),
          updatedAt: new Date(skill.updatedAt)
        }));
        this._skillsSubject.next(skills);
      } catch (error) {
        console.error('Erro ao carregar habilidades:', error);
        this._initializeDefaultSkills();
      }
    } else {
      this._initializeDefaultSkills();
    }
  }

  private _initializeDefaultSkills(): void {
    const defaultSkills: Skill[] = [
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
        name: 'TypeScript',
        category: SkillCategory.Frontend,
        level: SkillLevel.Advanced,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '3',
        name: 'Node.js',
        category: SkillCategory.Backend,
        level: SkillLevel.Intermediate,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '4',
        name: 'Docker',
        category: SkillCategory.DevOps,
        level: SkillLevel.Intermediate,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: '5',
        name: 'Comunicação',
        category: SkillCategory.SoftSkill,
        level: SkillLevel.Advanced,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];
    
    this._skillsSubject.next(defaultSkills);
    this._saveSkills(defaultSkills);
  }

  private _saveSkills(skills: Skill[]): void {
    localStorage.setItem(this._STORAGE_KEY, JSON.stringify(skills));
  }

  private _generateId(): string {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  }

  getSkills(): Observable<Skill[]> {
    return this.skills$;
  }

  getSkillById(id: string): Observable<Skill | undefined> {
    const skills = this._skillsSubject.value;
    const skill = skills.find(s => s.id === id);
    return of(skill);
  }

  createSkill(skillData: CreateSkillDto): Observable<Skill> {
    const newSkill: Skill = {
      id: this._generateId(),
      ...skillData,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const currentSkills = this._skillsSubject.value;
    const updatedSkills = [...currentSkills, newSkill];
    
    this._skillsSubject.next(updatedSkills);
    this._saveSkills(updatedSkills);
    
    return of(newSkill);
  }

  updateSkill(id: string, skillData: UpdateSkillDto): Observable<Skill | null> {
    const currentSkills = this._skillsSubject.value;
    const skillIndex = currentSkills.findIndex(s => s.id === id);
    
    if (skillIndex === -1) {
      return of(null);
    }

    const updatedSkill: Skill = {
      ...currentSkills[skillIndex],
      ...skillData,
      updatedAt: new Date()
    };

    const updatedSkills = [...currentSkills];
    updatedSkills[skillIndex] = updatedSkill;
    
    this._skillsSubject.next(updatedSkills);
    this._saveSkills(updatedSkills);
    
    return of(updatedSkill);
  }


  deleteSkill(id: string): Observable<boolean> {
    const currentSkills = this._skillsSubject.value;
    const filteredSkills = currentSkills.filter(s => s.id !== id);
    
    if (filteredSkills.length === currentSkills.length) {
      return of(false); 
    }
    
    this._skillsSubject.next(filteredSkills);
    this._saveSkills(filteredSkills);
    
    return of(true);
  }

  filterSkills(filters: SkillFilters): Observable<Skill[]> {
    const currentSkills = this._skillsSubject.value;
    
    let filteredSkills = currentSkills;

    if (filters.category && filters.category !== SkillCategory.All) {
      filteredSkills = filteredSkills.filter(skill => skill.category === filters.category);
    }

    if (filters.level && filters.level !== SkillLevel.All) {
      filteredSkills = filteredSkills.filter(skill => skill.level === filters.level);
    }

    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filteredSkills = filteredSkills.filter(skill => 
        skill.name.toLowerCase().includes(searchTerm)
      );
    }

    return of(filteredSkills);
  }

 
  getSkillsCount(): Observable<number> {
    return of(this._skillsSubject.value.length);
  }

  getSkillsByCategory(): Observable<{[key in SkillCategory]?: number}> {
    const skills = this._skillsSubject.value;
    const categoryCount = skills.reduce((acc, skill) => {
      acc[skill.category] = (acc[skill.category] || 0) + 1;
      return acc;
    }, {} as {[key in SkillCategory]?: number});
    
    return of(categoryCount);
  }
}