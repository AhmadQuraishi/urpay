//@flow
import {useMemo} from 'react';
import {useTheme} from 'src/Theme/useTheme';
import {useTranslation} from 'react-i18next';
import type {Props} from './';

//$FlowFixMe
export const useController = ({modalRef}: Props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();

  const CASHBACK_INSTRUCTIONS = useMemo(
    () => [
      {
        image: 'CashbackBoxWithBG',
        title: t('neoCards.HowWork.Title1'),
        instruction: [
          {
            children: t('neoCards.HowWork.Description1'),
          },
        ],
      },
      {
        image: 'MoneyWithBG',
        title: t('neoCards.HowWork.Title2'),
        instruction: [
          {
            children: `${t('neoCards.HowWork.Hint1', {value: 1})} `,
            color: AppStylesV2.content_positive,
            weight: 'bold',
          },
          {children: t('neoCards.HowWork.Description2')},
          {
            children: `\n${t('neoCards.HowWork.Hint2', {value: 2})} `,
            color: AppStylesV2.content_positive,
            weight: 'bold',
          },
          {
            children: t('neoCards.HowWork2.Description2'),
          },
        ],
      },
      {
        image: 'ClockWithBg',
        title: t('neoCards.HowWork.Title3'),
        instruction: [
          {children: t('neoCards.HowWork.Description3')},
          {
            children: ` ${t('neoCards.HowWork.Hint3')}\n`,
            color: AppStylesV2.content_negative,
            weight: 'bold',
          },
          {children: t('neoCards.HowWork3.Description3')},
        ],
      },
    ],
    [AppStylesV2, t]
  );

  const PRIZE_INSTRUCTIONS = useMemo(
    () => [
      {
        image: 'PrizeBoxWithBG',
        title: t('neoCards.HowWork.Title4'),
        instruction: [
          {
            children: t('neoCards.HowWork.Description4'),
          },
        ],
      },
      {
        image: 'Money2WithBG',
        title: t('neoCards.HowWork.Title5'),
        instruction: [
          {
            children: t('neoCards.HowWork.Description5'),
          },
        ],
      },
      {
        image: 'CalendarWithBG',
        title: t('neoCards.HowWork.Title6'),
        instruction: [
          {
            children: t('neoCards.HowWork.Description6'),
          },
        ],
      },
    ],
    [t]
  );

  const closeModal = () => {
    modalRef.current.close();
  };

  return {
    CASHBACK_INSTRUCTIONS,
    PRIZE_INSTRUCTIONS,
    closeModal,
  };
};
