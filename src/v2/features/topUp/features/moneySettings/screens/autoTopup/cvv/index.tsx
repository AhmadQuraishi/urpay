import React, { useMemo } from 'react';
import { View } from 'react-native';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import useController from './controller';
import styles from './styles';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import VerificationCodeView from 'src/v2/components/molecules/verificationCodeView';
import BankCard from 'src/v2/components/molecules/bankCard';
import { Util } from 'urpay/utils/index';
import Loader from 'src/v2/components/atoms/loader';

const AutoTopupCVV: React.FC = () => {
  const { AppStylesV2 } = useTheme();
  const {
    handleCVVSubmit,
    cardInfo,
    cardIcon,
    IMAGE_WIDTH,
    IMAGE_HEIGHT,
    cardType,
    submitting,
    isSavedCard,
  } = useController();

  const viewStyle = useStyle(styles);

  const bottomRightSection = useMemo(() => {
    return cardType !== Util.Constants.CREDIT_CARD_TYPES.MASTER ? {
      iconProps: {
        iconName: 'Visa',
        fill: AppStylesV2.content_inverted,
        width: 40,
        height: 16,
      },
    } : {
      iconProps: {
        iconName: 'Mastercard',
        fill: AppStylesV2.content_inverted,
        width: 40,
        height: 16,
      },
    };
  }, [cardType, AppStylesV2.content_inverted]);

  const topLeftIcon = useMemo(() => {
    return cardType === Util.Constants.CREDIT_CARD_TYPES.MADA ? {
      iconName: cardIcon || 'Visa',
      fill: AppStylesV2.content_inverted,
    } : undefined;
  }, [cardIcon, cardType, AppStylesV2.content_inverted]);

  return (
      <ScreenWithScroll
        screenLoader={submitting}
        headerProps={{
          closeIndicator: 'POP',
          headerLabel: { key: 'CVV.Title' },
          subTitleLabel: { key: 'CVV.Des' }
        }}>
        <View style={viewStyle.container}>
          <BankCard
            width={IMAGE_WIDTH}
            height={IMAGE_HEIGHT}
            cardNumber={`'_'+${ cardInfo?.cardNumber}`}
            cardHolderName={ cardInfo?.cardHolderName}
            cardBGImg={'cardDefaultBackground'}
            cardNumberTextSize='XS'
            cardHolderTextSize='XS'
            topLeftIcon={topLeftIcon}
            bottomRightSection={bottomRightSection}
          />
          <VerificationCodeView
            numberOfFields={3}
            onComplete={handleCVVSubmit}
            disabled={false}
            autoFocus={true}
            secureText={false}
            sms={false}
          />
        </View>
      </ScreenWithScroll>
  );
};

export default React.memo(AutoTopupCVV);
