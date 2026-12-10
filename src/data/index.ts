import { SEED_PILLARS, SEED_CONNECTIONS } from "./seed-pillars";
import { FLAGSHIP_LESSONS_PART_1 } from "./seed-lessons-part1";
import { FLAGSHIP_LESSONS_PART_2 } from "./seed-lessons-part2";
import { BEHAVE_FLAGSHIP_LESSONS } from "./seed-lessons-behave";
import { EKMAN_FLAGSHIP_LESSONS } from "./seed-lessons-ekman";
import { BARRETT_SAPOLSKY_LESSONS } from "./seed-lessons-barrett-sapolsky";
import { POWER_FLAGSHIP_LESSONS } from "./seed-lessons-power";
import { BOOK_STORY_LESSONS } from "./seed-lessons-books-stories";
import { INTERVIEW_POV_LESSONS } from "./seed-lessons-interviews";
import { QUALITY_BOOK_LESSONS } from "./seed-lessons-quality-books";
import { SEED_BODY_CASCADES } from "./seed-cascades";
import { EXTRA_BODY_CASCADES } from "./seed-cascades-extra";
import { RELATABLE_BODY_CASCADES } from "./seed-cascades-relatable";
import { SEED_BOOKS, SEED_CROSS_BOOK_BRIDGES } from "./seed-books";
import type { Lesson } from "@/types/psychology";

export const ALL_SEED_LESSONS: Lesson[] = [
  ...FLAGSHIP_LESSONS_PART_1,
  ...FLAGSHIP_LESSONS_PART_2,
  ...BEHAVE_FLAGSHIP_LESSONS,
  ...EKMAN_FLAGSHIP_LESSONS,
  ...BARRETT_SAPOLSKY_LESSONS,
  ...POWER_FLAGSHIP_LESSONS,
  ...BOOK_STORY_LESSONS,
  ...INTERVIEW_POV_LESSONS,
  ...QUALITY_BOOK_LESSONS,
];

export const ALL_BODY_CASCADES = [
  ...SEED_BODY_CASCADES,
  ...EXTRA_BODY_CASCADES,
  ...RELATABLE_BODY_CASCADES,
];

export { SEED_PILLARS, SEED_CONNECTIONS, SEED_BOOKS, SEED_CROSS_BOOK_BRIDGES };
