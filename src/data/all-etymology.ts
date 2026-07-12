// Barrel file — merges all etymology data into one export
import type { Etymology } from './etymology';
import { etymologyData } from './etymology';
import { etymologyData1b } from './etymology-1b';
import { etymologyData2 } from './etymology-2';
import { etymologyData3 } from './etymology-3';
import { etymologyData4 } from './etymology-4';
import { etymologyData5 } from './etymology-5';

export type { Etymology } from './etymology';
export type { WordBreakdown, WordFamily } from './etymology';

export const allEtymology: Record<string, Etymology> = {
  ...etymologyData,
  ...etymologyData1b,
  ...etymologyData2,
  ...etymologyData3,
  ...etymologyData4,
  ...etymologyData5,
};
