import { CASE1_ACCOUNTS } from './accounts';
import { CASE1_BRIEF } from './brief';
import { CASE1_CONTRADICTION_LINKS } from './contradictions';
import { CASE1_GROUND_TRUTH } from './groundTruth';
import { CASE1_IMAGES } from './images';
import { CASE1_META } from './meta';
import { CASE1_POSTS } from './posts';
import { CASE1_REQUIRED_PINS } from './requiredPins';
import type { CaseDefinition } from '../types';

export const CASE1: CaseDefinition = {
  meta: CASE1_META,
  brief: CASE1_BRIEF,
  accounts: CASE1_ACCOUNTS,
  images: CASE1_IMAGES,
  posts: CASE1_POSTS,
  requiredPins: CASE1_REQUIRED_PINS,
  validContradictionLinks: CASE1_CONTRADICTION_LINKS,
  groundTruth: CASE1_GROUND_TRUTH,
};
