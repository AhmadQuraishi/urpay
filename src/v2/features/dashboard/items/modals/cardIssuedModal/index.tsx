import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
} from 'react';
import useController from './controller';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import { getScreenWidth } from 'urpay/utils/dimensionsUtil';
import { CardUtils } from 'src/v2/features/cards/util';
import { CARD_CODE } from 'src/v2/features/cards/util/constants';
import FastImage from 'react-native-fast-image';
import Image from 'src/v2/components/atoms/media/image';

const CardIssuedModal = forwardRef(
  (props: { onDismiss: () => void }, ref) => {
    const { loadData, canShow, show, isOpen, navigateToIssuance, onDismiss } =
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
      handleDismiss();
      navigateToIssuance();
    }, [onDismiss, props, navigateToIssuance]);

    const cardWidth = useMemo(() => getScreenWidth(60), []);
    const cardHeight = useMemo(() => cardWidth * 0.6, [cardWidth]);

    const cardBGImg = useMemo(() => {
      const images = CardUtils.Functions.GetCardImages(CARD_CODE.SIGNATURE);
      return images?.postIssuanceUrl || images?.cardUrl;
    }, []);

    return (
      <InfoModal
        sheetSize="S"
        onClose={handleDismiss}
        titleLabel={{ key: 'neopPrem.Welcome.Title' }}
        messageLabel={{ key: 'neopPrem.Welcome.Description' }}
        icon={{ name: '' }}
        primaryButton={{
          label: { key: 'ViewCard.Button' },
          action: handleIssueCard,
          type: 'primary_default',
        }}
        isOpen={isOpen}
        headerComponent={
          <Image
            sourceType="image"
            name={cardBGImg}
            width={cardWidth}
            height={cardHeight}
            resizeMode={FastImage.resizeMode.contain}
          />
        }
      ></InfoModal>
    );
  }
);

export default CardIssuedModal;
