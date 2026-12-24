export type LessonStatus = 'complete' | 'partial' | 'missing';
export type LessonPriority = 'core' | 'secondary';
export type UnitId = 'toolbox' | 'laplace' | 'fourier-series' | 'fourier-transform' | 'z-transform';

export interface UnitMeta {
  id: UnitId;
  order: number;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  color: 'slate' | 'sky' | 'violet' | 'amber' | 'emerald';
  iconName: 'Wrench' | 'Waves' | 'Activity' | 'Radio' | 'Cpu';
}

export interface LessonMeta {
  id: string;
  unitId: UnitId;
  order: number;
  lectureRef: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  status: LessonStatus;
  priority: LessonPriority;
  depthLabelAr: string;
  examFrequency: string;
  estimatedMinutes: number;
  plannedOutlineAr: string[];
  tags: string[];
  has3DLab?: boolean;
  route: string;
}

export type BlockKind =
  | 'heading'
  | 'paragraph'
  | 'definition'
  | 'memorize'
  | 'example'
  | 'watchout'
  | 'examtip'
  | 'arabicnote'
  | 'formula'
  | 'comparison4'
  | 'table'
  | 'flowchart'
  | 'keywords'
  | 'plot-exp'
  | 'embed-surface3d'
  | 'embed-helix3d'
  | 'embed-inverse-plot'
  | 'embed-fourier-harmonics'
  | 'embed-fourier-3d'
  | 'embed-sampling-plot'
  | 'embed-zplane-3d'
  | 'problems-ref';

export interface LessonBlock {
  kind: BlockKind;
  title?: string;
  content?: string;
  math?: string;
  steps?: { label: string; math?: string; note?: string }[];
  items?: { term: string; value: string; hint?: string }[];
  headers?: string[];
  rows?: string[][];
  cards?: {
    name: string;
    subtitle: string;
    math: string;
    example: string;
    color: 'sky' | 'violet' | 'amber' | 'emerald';
  }[];
  keywords?: { en: string; ar: string }[];
  problemFilter?: {
    category?: ProblemCategory[];
    ids?: string[];
  };
}

export interface LessonContent {
  lessonId: string;
  bigIdeaAr: string;
  sections: {
    id: string;
    titleAr: string;
    badge?: string;
    blocks: LessonBlock[];
  }[];
  youtubeIds: string[];
}

export type ProblemCategory =
  | 'exam-forward'
  | 'exam-inverse'
  | 'lecture-example'
  | 'extra-practice';

export interface SolutionStep {
  title: string;
  explanation?: string;
  math?: string;
}

export interface SolvedProblem {
  id: string;
  code: string;
  category: ProblemCategory;
  unitId: UnitId;
  lessonId: string;
  sourceLabel: string;
  repeatCount?: number;
  isMcq?: boolean;
  mcqChoices?: string[];
  mcqAnswerIndex?: number;
  priority: LessonPriority;
  tags: string[];
  questionPromptAr: string;
  questionMath: string;
  hintAr: string;
  steps: SolutionStep[];
  finalAnswerMath: string;
  verifyNoteAr?: string;
  isNewBeyondGuide?: boolean;
}

export interface YoutubeResource {
  id: string;
  title: string;
  channel: string;
  language: 'ar' | 'en';
  style: 'intuition' | 'examples' | 'academic' | 'playlist';
  styleLabelAr: string;
  descriptionAr: string;
  url: string;
  unitId: UnitId;
  verifiedDirect: boolean;
}

export interface FormulaItem {
  id: string;
  fOfT: string;
  fOfS: string;
  hintAr: string;
  roc?: string;
  core?: boolean;
}

export interface GlossaryItem {
  en: string;
  ar: string;
  unit: UnitId;
}

export interface MissingExamItem {
  id: string;
  unitId: UnitId;
  code: string;
  titleAr: string;
  math?: string;
  repeatCount: number;
  source: string;
}
