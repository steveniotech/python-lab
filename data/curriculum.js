// io Tech Center — Complete 5-Stage, 30-Lesson Python Curriculum Aggregator
import { STAGE_1_LESSONS } from './stage1.js';
import { STAGE_2_LESSONS } from './stage2.js';
import { STAGE_3_LESSONS } from './stage3.js';
import { STAGE_4_LESSONS } from './stage4.js';
import { STAGE_5_LESSONS } from './stage5.js';

export const STAGES = [
  {
    id: 1,
    title: 'Stage 1: Programming Foundations & Decision Logic',
    shortTitle: 'Foundations & Logic',
    description: 'Master print(), variables, math, user input, f-strings, and smart if/elif/else decisions.',
  },
  {
    id: 2,
    title: 'Stage 2: Loops & Creative Randomness',
    shortTitle: 'Loops & Randomness',
    description: 'Automate repetition with for/while loops, draw Turtle loop art, slice strings, and build a Guessing Game.',
  },
  {
    id: 3,
    title: 'Stage 3: Functions & Data Structures',
    shortTitle: 'Functions & Data',
    description: 'Build reusable functions, master lists & dictionaries, and create Hangman and a Store Manager.',
  },
  {
    id: 4,
    title: 'Stage 4: Resilient Code & Game Architecture',
    shortTitle: 'Resilient Game Dev',
    description: 'Explore 2D grids, crash-proofing with try/except, saving files, and a two-part Kingdom Adventure.',
  },
  {
    id: 5,
    title: 'Stage 5: Object-Oriented Programming & GUI Apps',
    shortTitle: 'OOP, GUIs & Sorting',
    description: 'Create classes & objects, design clickable Tkinter GUI apps, and master Leaderboard Sorting algorithms.',
  },
];

export const LESSONS = [
  ...STAGE_1_LESSONS,
  ...STAGE_2_LESSONS,
  ...STAGE_3_LESSONS,
  ...STAGE_4_LESSONS,
  ...STAGE_5_LESSONS,
];

export function getLessonById(id) {
  return LESSONS.find((lesson) => lesson.id === Number(id)) || LESSONS[0];
}

export function getStageById(id) {
  return STAGES.find((stage) => stage.id === Number(id)) || STAGES[0];
}
