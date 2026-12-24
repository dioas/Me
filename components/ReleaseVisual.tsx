'use client';

import { useState } from 'react';
import type { CSSProperties } from 'react';
import { architecture, hueShifts } from '@/lib/data';
import { useOnceVisible } from '@/lib/useOnceVisible';
import { CheckIcon } from './Icons';
import Segmented from './Segmented';
import VisualFrame from './VisualFrame';

type Stage = 'train' | 'own';

const STAGES = [
  { value: 'train', label: 'Release train' },
  { value: 'own', label: 'On their own' },
] as const;

const CAPTIONS: Record<Stage, string> = {
  train: 'Trains runs late, so four finished squads wait.',
  own: 'Trains is still late. Nobody else waits.',
};

const TRAIN_LEAVES = 84;
const READY_AT = [34, 50, TRAIN_LEAVES, 42, 60];
const NEXT_READY_AT = [68, 88, 100, 78, 94];

export default function ReleaseVisual() {
  const [stage, setStage] = useState<Stage>('train');
  const ref = useOnceVisible<HTMLElement>(() => setStage('own'), 2600);
  const isTrain = stage === 'train';

  return (
    <VisualFrame
      ref={ref}
      controls={
        <Segmented
          legend="Release model"
          options={STAGES}
          value={stage}
          onChange={setStage}
        />
      }
      caption={CAPTIONS[stage]}
      note="Time runs left to right. A tick is a release, stripes are finished work waiting. Timings are illustrative."
    >
      <div aria-hidden className="space-y-2">
        {architecture.domains.map((squad, i) => {
          const ready = READY_AT[i];
          const shipsAt = isTrain ? TRAIN_LEAVES : ready;
          const waits = isTrain && ready < TRAIN_LEAVES;
          return (
            <div
              key={squad}
              className="release-lane"
              style={{ '--shift': hueShifts[i] } as CSSProperties}
            >
              <span className="w-16 shrink-0 text-sm sm:w-20">{squad}</span>
              <div className="relative h-9 min-w-0 flex-1 rounded-md bg-raised">
                <span
                  className="release-work"
                  style={{ left: 0, width: `${ready}%` }}
                />
                <span
                  className={waits ? 'release-wait' : 'release-next'}
                  style={{
                    left: `${ready}%`,
                    width: `${(waits ? TRAIN_LEAVES : NEXT_READY_AT[i]) - ready}%`,
                  }}
                >
                  {waits && <span className="hidden sm:inline">waiting</span>}
                </span>
                <span className="release-tick" style={{ left: `${shipsAt}%` }}>
                  <CheckIcon className="h-3 w-3" />
                </span>
                {!isTrain && NEXT_READY_AT[i] < 100 && (
                  <span
                    className="release-tick"
                    style={{ left: `${NEXT_READY_AT[i]}%` }}
                  >
                    <CheckIcon className="h-3 w-3" />
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </VisualFrame>
  );
}
