import { CVAudienceMode, EducationItem, EducationScoreType } from '../types/cv';

const HIGH_SCHOOL_DEGREE_PATTERN =
  /^(sma|smk|ma|mak|slta|sederajat|high\s*school|senior\s*high|vocational\s*high)/i;

export function isHighSchoolDegree(degree?: string): boolean {
  if (!degree) return false;
  return HIGH_SCHOOL_DEGREE_PATTERN.test(degree.trim());
}

export function resolveEducationScoreType(
  edu: Pick<EducationItem, 'degree' | 'scoreType'>,
  audienceMode: CVAudienceMode = 'university'
): EducationScoreType {
  if (edu.scoreType === 'gpa' || edu.scoreType === 'average') {
    return edu.scoreType;
  }
  if (isHighSchoolDegree(edu.degree)) {
    return 'average';
  }
  if (!edu.degree.trim() && audienceMode === 'high-school') {
    return 'average';
  }
  return 'gpa';
}

export function isHighSchoolEducationItem(
  edu: Pick<EducationItem, 'degree' | 'scoreType'>,
  audienceMode: CVAudienceMode = 'university'
): boolean {
  return resolveEducationScoreType(edu, audienceMode) === 'average' || isHighSchoolDegree(edu.degree);
}
