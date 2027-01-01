import { useCardsContext } from '../../../../../context';
import { useState, useEffect, useRef, useMemo } from 'react';

import { useController as useMainController } from '../controller.ts';
import { dateFormatter } from 'src/util/dateUtil.ts';
import { chunk } from 'lodash';
import { IKeyValViewProps } from 'src/v2/components/molecules/KeyValCellView';
import Clipboard from '@react-native-clipboard/clipboard';
import { SetToast } from 'src/redux/redux.actions';
import { useDispatch } from 'react-redux';
import { useCardsContent } from 'src/v2/features/cards/hooks/useCardsContent';
import { useTranslation } from 'react-i18next';
import { LabelTranslationType } from 'src/v2/components/atoms/text';
import remoteConfig from 'urpay/utils/remoteConfig.ts';

function formatCardNumber(cardNumber: string) {
  const groups = chunk(cardNumber.split(''), 4).map((chunk) => chunk.join(''));
  return groups.join(' ');
}

const TIMER_DURATION = remoteConfig.getCardsDashboardConfig();
export const useController = () => {
  const {
    setCanViewCardDetails,
    canViewCardDetails,
    setSecurityInfo,
    securityInfo,
    cardsDetails,
  } = useCardsContext();

  const { checkCanViewCardDetails } = useMainController();

  const [progress, setProgress] = useState(0);

  const dispatch = useDispatch();
  const { t } = useTranslation();

  const content = useCardsContent('INFO');

  const data = useMemo(() => {
    const button = (label: string, message: LabelTranslationType) => {
      return {
        id: label,
        iconName: 'CopyOutlineTransaction',
        label: label,
        onPress: () => {
          Clipboard.setString(label);
          dispatch(SetToast(t(message.key), 'success'));
        },
      };
    };
    if (!securityInfo) {
      return [];
    }

    return [
      {
        id: 'number',
        title: content.pan,
        button: button(
          formatCardNumber(securityInfo?.clearPan || ''),
          content.success1
        ),
      },
      {
        id: 'name',
        title: content.name,
        button: button(cardsDetails?.fullName, content.success2),
      },
      {
        id: 'name',
        title: { key: 'CardInfo.Label3' },
        button: button(
          dateFormatter(cardsDetails?.expiryDate || '', false, 'MM/YY'),
          content.success3
        ),
      },
      {
        id: 'name',
        title: { key: 'CVVNumber.Label' },
        button: button(securityInfo?.cvv2 || '', content.success4),
      },
    ] as IKeyValViewProps[];
  }, [securityInfo, cardsDetails]);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const modalRef = useRef<any>(null);

  const [remainingSeconds, setRemainingSeconds] = useState(TIMER_DURATION);

  // local timer for progress
  useEffect(() => {
    if (securityInfo) {
      // Start timer
      setRemainingSeconds(TIMER_DURATION);
      setProgress(1); // Start with full progress (100%)

      timerRef.current = setInterval(() => {
        setRemainingSeconds((prev) => {
          const newSeconds = prev - 1;
          if (newSeconds <= 0) {
            // Timer ended - hide details
            setCanViewCardDetails(false);
            setSecurityInfo(null);
            setProgress(0);
            return 0;
          }

          // Update progress (1 to 0) - start full and decrease
          const newProgress = newSeconds / TIMER_DURATION;
          setProgress(newProgress);
          return newSeconds;
        });
      }, 1000);
    } else {
      // Clear timer and reset progress
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      setProgress(0);
      setRemainingSeconds(TIMER_DURATION);
    }

    // Cleanup on unmount
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [securityInfo, setCanViewCardDetails, setSecurityInfo]);

  return {
    data,
    checkCanViewCardDetails,
    canViewCardDetails,
    securityInfo,
    progress,
    setSecurityInfo,
    modalRef,
    remainingSeconds,
  };
};
