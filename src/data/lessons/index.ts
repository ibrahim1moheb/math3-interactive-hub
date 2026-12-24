import type { LessonContent } from '../../types/curriculum';
import { mathToolboxContent } from './mathToolbox';
import { laplaceBasicsContent } from './laplaceBasics';
import { laplaceShiftsPowersContent } from './laplaceShiftsPowers';
import { laplaceInverseContent } from './laplaceInverse';
import { fourierSeriesBasicsContent } from './fourierSeriesBasics';
import { fourierSeriesHalfRangeContent } from './fourierSeriesHalfRange';
import { fourierTransformBasicsContent } from './fourierTransformBasics';
import { fourierTransformProofsContent } from './fourierTransformProofs';
import { samplingDiscreteContent } from './samplingDiscrete';
import { zTransformCoreContent } from './zTransformCore';

export const LESSON_CONTENT_MAP: Record<string, LessonContent> = {
  'math-toolbox': mathToolboxContent,
  'laplace-basics': laplaceBasicsContent,
  'laplace-shifts-powers': laplaceShiftsPowersContent,
  'laplace-inverse': laplaceInverseContent,
  'fourier-series-basics': fourierSeriesBasicsContent,
  'fourier-series-half-range': fourierSeriesHalfRangeContent,
  'fourier-transform-basics': fourierTransformBasicsContent,
  'fourier-transform-proofs': fourierTransformProofsContent,
  'sampling-discrete': samplingDiscreteContent,
  'z-transform-core': zTransformCoreContent,
};

export function getLessonContent(lessonId: string): LessonContent | undefined {
  return LESSON_CONTENT_MAP[lessonId];
}
