import {useMemo} from 'react';
import {useCardsContent} from 'src/v2/features/cards/hooks/useCardsContent';

export const useReasons = () => {
  const content = useCardsContent('REASONS');

  return useMemo(() => {
    return [
      {
        key: 'LOST',
        label: content.reasonLost,
        value: 2011,
      },
      {
        key: 'STOLEN',
        label: content.reasonStolen,
        value: 2013,
      },
      {
        key: 'DAMAGED',
        label: content.reasonDamaged,
        value: 2012,
      },
      {
        key: 'FRAUD',
        label: {key: 'Cards.FraudActivates'},
        value: 2014,
      },
    ];
  }, [content]);
};
