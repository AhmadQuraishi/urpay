import React, { useMemo } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import styles from './styles';
import useController from './controller';
import Avatar from 'src/v2/components/atoms/avatar';
import Text from 'src/v2/components/atoms/text';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import SubTitle from 'src/v2/components/atoms/subTitle';
import Card from 'src/v2/components/atoms/card';
import KeyValCellView from 'src/v2/components/molecules/KeyValCellView';
import View from 'src/v2/components/atoms/view';
import { PageSpace } from 'src/v2/components/molecules/pageSpace';
import ShareTelecomOrderSheet from '../../components/shareTelecomOrderSheet';
import { useTheme } from 'src/Theme/useTheme';
import ShareImageScreen from 'src/v2/features/telecom/screens/shareImage';

const TelecomOrderDetails: React.FC = () => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const {
    transaction,
    productName,
    avatar,
    keyValCells,
    isImageSharing,
    setIsImageSharing,
    shareDetails,
    handleReorder,
    loading,
    shareSheetRef,
    handleShare,
    handleShareText,
    handleShareImage,
  } = useController();

  const headerProps = useMemo(
    () => ({
      headerLabel: { key: 'neopC&P.History.Header' },
      closeIndicator: 'POP' as const,
      rightActions: [
        {
          iconName: 'Share#revamp',
          onPress: handleShare,
          iconFill: AppStylesV2.content_action,
        },
      ],
    }),
    [handleShare]
  );

  const footerProps = useMemo(
    () => ({
      primaryButton: {
        label: { key: 'Reorder.Button' },
        onPress: handleReorder,
      },
    }),
    [handleReorder]
  );

  if (!transaction) {
    return null;
  }

  return (
    <>
      <ScreenWithScroll headerProps={headerProps} footerProps={footerProps}>
        <View style={viewStyle.container}>
          <View style={viewStyle.avatarContainer}>
            <Avatar {...avatar} />
          </View>

          <PageSpace size={16} />

          <Text label={productName || ''} textSize="M" />

          <PageSpace size={8} />

          <View style={viewStyle.priceContainer}>
            <AmountLabel
              amount={transaction.amount ? transaction.amount.toString() : '0'}
              currency={transaction.currency || 'SAR'}
              amountSize="XXL"
              currencySize="L"
              decimalSize="L"
            />
            <SubTitle label={'(VAT inc)'} textSize="XS" />
          </View>

          <PageSpace size={24} />

          <Card style={viewStyle.card}>
            {keyValCells.map((cell, index) => (
              <React.Fragment key={cell.id}>
                <KeyValCellView {...cell} />
                {index < keyValCells.length - 1 && <PageSpace size={8} />}
              </React.Fragment>
            ))}
          </Card>
        </View>
      </ScreenWithScroll>
      <ShareTelecomOrderSheet
        ref={shareSheetRef}
        onClose={() => shareSheetRef?.current?.close()}
        onSelect={(option: 'text' | 'image') => {
          if (option == 'text') {
            handleShareText();
          } else {
            handleShareImage();
          }
        }}
      />
      {isImageSharing && (
        <View style={viewStyle.viewShot}>
          <ShareImageScreen
            details={shareDetails}
            onCapture={() => setIsImageSharing(false)}
            autoShare={true}
          />
        </View>
      )}
    </>
  );
};

export default React.memo(TelecomOrderDetails);
