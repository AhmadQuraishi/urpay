import React, {useMemo} from 'react';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import View from 'src/v2/components/atoms/view';
import CellView from 'src/v2/components/molecules/cellView';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import {IKeyValViewProps} from 'src/v2/components/molecules/KeyValCellView';
import useController from './useController';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import styles from './styles';
import Text from 'src/v2/components/atoms/text';
import ScrollContainer from 'src/v2/components/atoms/scrollContainer';
import GiftShareReceiptView from '../../components/GiftShareReceiptView';

const SuccessScreen: React.FC = () => {
  const {
    amount,
    selectedContact,
    contactName,
    initials,
    isCashGift,
    storeItems,
    handleDone,
    handleShare,
    shareImageUri,
    onCaptureImage,
    senderName,
  } = useController();
  const viewStyle = useStyle(styles);
  const {AppStylesV2} = useTheme();

  const successData: IKeyValViewProps[] = useMemo(
    () => [
      {
        id: 'amount',
        title: {key: isCashGift ? 'neopGifts.Success.Label2' : 'Total amount'}, // TODO: translate
        amount: parseFloat(amount),
      },
    ],
    [amount, isCashGift]
  );

  return (
    <ScreenWithSuccess
      titleLabel={{key: 'GiftsSuccessMsg.Title'}}
      messageLabel={
        isCashGift
          ? {
              key: 'GiftsSuccessMsg.Description',
            }
          : undefined
      }
      withDivider
      fitContent
      dividerOffsetY={340}
      primaryButton={{
        label: {key: 'General.Done'},
        onPress: handleDone,
      }}
      secondaryButton={{
        label: {key: 'Share.Button'},
        onPress: handleShare,
      }}>
      <View style={viewStyle.childrenContainer}>
        {/* Receiver section with avatar and initials */}
        <CellView
          cellViewStyle={viewStyle.cellViewStyle}
          contentStyle={viewStyle.cellContentStyle}
          id={'success-to'}
          avatar={{
            text: initials,
            imageName: selectedContact?.img,
            badgeIconName: selectedContact?.isURPay ? 'UrpayBadge' : undefined,
            size: 'medium',
          }}
          title={{key: 'neopGifts.Success.Label1'}}
          titleProps={{color: AppStylesV2.content_paragraph, textSize: 'XS'}}
          subtitleCustomComponent={
            <Text
              label={contactName || selectedContact?.mobile || '-'}
              textSize="M"
              color={AppStylesV2.content_body}
              weight="medium"
            />
          }
        />
        {!isCashGift && (
          <ScrollContainer>
            <View style={{padding: 16}}>
              <Text
                label={{key: 'Gift type'}} // TODO: translate
                textSize="XS"
                color={AppStylesV2.content_paragraph}
              />
              {storeItems?.map((item) => (
                <Text
                  label={item.title}
                  textSize="S"
                  color={AppStylesV2.content_body}
                />
              ))}
            </View>
          </ScrollContainer>
        )}
        {/* Gift amount and message details */}
        <CardDetails
          cellType={CellType.SUCCESS_CELL_VIEW}
          data={successData}
          style={viewStyle.transparentBg}
        />
      </View>
      {!shareImageUri && (
        <GiftShareReceiptView
          senderName={senderName}
          onCaptureImage={onCaptureImage}
        />
      )}
    </ScreenWithSuccess>
  );
};

export default React.memo(SuccessScreen);
