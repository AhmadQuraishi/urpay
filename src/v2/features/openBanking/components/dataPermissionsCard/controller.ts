import {useMemo} from 'react';
import type {ConsentData} from '../consentDetailsBody/types';

export const useController = (data: ConsentData) => {
  const groups = useMemo(
    () =>
      (data?.mainExpandTitle ?? []).map((group, index) => {
        const details = group.moreDetails ?? [];
        return {
          key: group.title || String(index),
          title: group.title,
          // A single permission renders as plain text; several as a bullet list.
          isBulletList: details.length > 1,
          hasSingleItem: details.length === 1,
          items: details.map((detail) => detail.name),
        };
      }),
    [data?.mainExpandTitle]
  );

  return {groups};
};
