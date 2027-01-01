import {ScratchGameValues} from './controller';

export const ScratchGameScreenNames = {
  PLAY_NOW: 'PLAY_NOW',
  SCRATCH_N_WIN: 'SCRATCH_N_WIN',
} as const;

export type ScratchGameFlowState = {
  values: ScratchGameValues;
  loading: boolean;
  onPlayNow: () => void;
  onNoThanks: () => Promise<void>;
  onSuccess?: () => void;
};
