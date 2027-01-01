import {useMemo} from 'react';
import {useCardsContent} from 'src/v2/features/cards/hooks/useCardsContent';

export const useReasons = () => {
  const content = useCardsContent('REASONS');

  return useMemo(() => {
    return [
      {value: 'Lost', label: content.reasonLost},
      {value: 'Stolen', label: content.reasonStolen},
      {value: 'Fraud', label: {key: 'Cards.FraudActivates'}},
      {value: 'No Reason', label: {key: 'cards.noReason'}},
    ];
  }, [content]);
};
