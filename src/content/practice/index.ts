import type { LessonPracticeContent } from "./types";
import { IN_00_01 } from "./in-00-01";
import { IN_00 } from "./in-00";
import { IN_01 } from "./in-01";
import { IN_02 } from "./in-02";
import { IN_03 } from "./in-03";
import { IN_04 } from "./in-04";
import { IN_05 } from "./in-05";
import { IN_06 } from "./in-06";
import { IN_07 } from "./in-07";
import { IN_08 } from "./in-08";
import { IN_09 } from "./in-09";
import { UP_00 } from "./up-00";
import { UP_01 } from "./up-01";
import { UP_02 } from "./up-02";
import { UP_03 } from "./up-03";
import { UP_04 } from "./up-04";
import { UP_05 } from "./up-05";
import { UP_06 } from "./up-06";
import { UP_07 } from "./up-07";
import { UP_08 } from "./up-08";
import { UP_09 } from "./up-09";

/** Lessons that have written practice. The rest still open the old board. */
export const LESSON_PRACTICE: Record<string, LessonPracticeContent> = Object.fromEntries([IN_00_01, ...IN_00, ...IN_01, ...IN_02, ...IN_03, ...IN_04, ...IN_05, ...IN_06, ...IN_07, ...IN_08, ...IN_09, ...UP_00, ...UP_01, ...UP_02, ...UP_03, ...UP_04, ...UP_05, ...UP_06, ...UP_07, ...UP_08, ...UP_09].map((p) => [p.lessonId, p]));
