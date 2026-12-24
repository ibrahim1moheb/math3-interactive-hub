import type { LessonContent } from '../../types/curriculum';
import { mathToolboxContent } from './mathToolbox';
import { laplaceBasicsContent } from './laplaceBasics';
import { laplaceShiftsPowersContent } from './laplaceShiftsPowers';
import { laplaceInverseContent } from './laplaceInverse';

export const LESSON_CONTENT_MAP: Record<string, LessonContent> = {
  'math-toolbox': mathToolboxContent,
  'laplace-basics': laplaceBasicsContent,
  'laplace-shifts-powers': laplaceShiftsPowersContent,
  'laplace-inverse': laplaceInverseContent,
};

export function getLessonContent(lessonId: string): LessonContent | undefined {
  return LESSON_CONTENT_MAP[lessonId];
}
