import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
} from 'react';
import useController from './controller';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import BankCard from 'src/v2/components/molecules/bankCard';
import {getScreenWidth} from 'urpay/utils/dimensionsUtil';
import {CardUtils} from 'src/v2/features/cards/util';
import {CARD_CODE} from 'src/v2/features/cards/util/constants';
import {t} from 'i18next';

const InactiveCardModal = forwardRef((props: {onDismiss: () => void}, ref) => {
  const {loadData, canShow, show, isOpen, navigateToIssuance, onDismiss} =
    useController();
  useImperativeHandle(ref, () => ({
    loadData,
    canShow,
    show,
  }));

  const handleDismiss = useCallback(() => {
    onDismiss();
    props.onDismiss?.();
  }, [onDismiss, props]);

  const handleIssueCard = useCallback(() => {
    onDismiss();
    props.onDismiss?.();
    navigateToIssuance();
  }, [onDismiss, props, navigateToIssuance]);

  const cardWidth = useMemo(() => getScreenWidth(60), []);
  const cardHeight = useMemo(() => cardWidth * 0.6, [cardWidth]);

  const cardBGImg = useMemo(
    () => CardUtils.Functions.CardBackground(CARD_CODE.PLATINUM),
    []
  );

  return (
    <InfoModal
      sheetSize="S"
      onClose={handleDismiss}
      titleLabel={{key: 'neopDashboard.Welcome.Title'}}
      messageLabel={{key: 'neopDashboard.Welcome.Description'}}
      icon={{name: ''}}
      primaryButton={{
        label: {key: 'IssueCard.Button'},
        action: handleIssueCard,
        type: 'primary_default',
      }}
      isOpen={isOpen}
      headerComponent={
        <BankCard
          forceLTRContent={true}
          width={cardWidth}
          height={cardHeight}
          cardBGImg={cardBGImg}
          productCode={CARD_CODE.PLATINUM}
          cardNumber={'**** 1254'}
          cardHolderName={t('Cards.DashIssue.Label')}
          hideCardHolderTitle={true}
          cardHolderTextSize="XS"
        />
      }></InfoModal>
  );
});

export default InactiveCardModal;
