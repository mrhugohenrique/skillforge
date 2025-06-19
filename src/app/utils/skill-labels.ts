import { SkillCategory, SkillLevel } from '../models/skill';

export function getCategoryLabel(category: SkillCategory): string {
  const labels: { [key in SkillCategory]: string } = {
    [SkillCategory.Frontend]: 'Frontend',
    [SkillCategory.Backend]: 'Backend',
    [SkillCategory.DevOps]: 'DevOps',
    [SkillCategory.SoftSkill]: 'Soft Skill',
    [SkillCategory.All]: 'Todas as categorias'
  };
  return labels[category];
}

export function getLevelLabel(level: SkillLevel): string {
  const labels: { [key in SkillLevel]: string } = {
    [SkillLevel.Beginner]: 'Iniciante',
    [SkillLevel.Intermediate]: 'Intermediário',
    [SkillLevel.Advanced]: 'Avançado',
    [SkillLevel.All]: 'Todos os níveis'
  };
  return labels[level];
} 