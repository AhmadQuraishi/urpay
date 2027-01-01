import React, {useCallback, useMemo, useState} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Card from 'src/v2/components/atoms/card';
import CellView, {ICellViewProps} from 'src/v2/components/molecules/cellView';
import KeyValCellView from 'src/v2/components/molecules/KeyValCellView';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import {Util} from 'urpay/utils';
import useController from './controller';
import styles from './styles';
import Divider from 'src/v2/components/atoms/divider';
import CardWithImage from 'src/v2/components/organisms/cardWithImage';
import AlertBanner from 'src/v2/features/musand/components/alertBanner';
import UnopenedGiftAnimation from 'src/v2/features/gift/components/unopenedGiftAnimation';
import {getScaleSize} from 'urpay/utils/dimensionsUtil';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import StoreGiftCard from './components/storeGiftCard';
import {GiftDetailsResBodyItemsType} from 'src/v2/features/marketplace/api/marketplace.types';

const GiftDetailsScreen: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const {
    giftDetails,
    giftTheme,
    recipientName,
    recipientMobile,
    recipientInitials,
    formattedDateTime,
    isReceived,
    hasClaimed,
    storeGiftDetails,
    claimGift,
  } = useController();

  const [hasOpenedGift, setHasOpenedGift] = useState(false);

  // Check if gift is received and status is not open (PENDING or PENDING_INVITATION)
  // Also check if it's not already claimed
  const showLottie = useMemo(() => {
    if (!giftDetails || !isReceived || hasClaimed) {
      return false;
    }
    const status = giftDetails.status;
    return (
      status === 'PENDING' ||
      status === 'PENDING_INVITATION' ||
      status === 'NOT_OPENED'
    );
  }, [giftDetails, isReceived, hasClaimed]);

  const handleAnimationComplete = useCallback(async () => {
    if (showLottie && !hasClaimed) {
      await claimGift();
    }

    setHasOpenedGift(true);
  }, [showLottie, hasClaimed, claimGift]);

  React.useEffect(() => {
    // Don't auto-show for unopened gifts - wait for user interaction
    if (hasClaimed && !showLottie) {
      setHasOpenedGift(true);
    }
  }, [hasClaimed, showLottie]);

  // Header props - hide label only when lottie animation is showing (before user opens gift)
  const headerProps = useMemo(
    () => ({
      headerLabel: showLottie && !hasOpenedGift ? undefined : {key: 'neopGifts.Details.Title'},
      closeIndicator: 'POP' as const,
    }),
    [showLottie, hasOpenedGift]
  );

  const recipientImg = useMemo(
    () => Util.Functions.GetProfileImageURI(giftDetails?.requesterLogo),
    [giftDetails?.requesterLogo]
  );

  // Recipient/Sender details data
  const recipientDetails: ICellViewProps[] = useMemo(() => {
    console.log('recipientInitials', recipientInitials, recipientMobile);

    if (
      giftDetails?.giftSource === 'Cash' &&
      (!recipientName || !recipientMobile)
    ) {
      return [];
    }

    return [
      {
        id: 'recipient',
        avatar: {
          text: recipientInitials,
          size: 'small' as const,
        },
        title: recipientName,
        titleProps: {
          weight: 'medium',
          textSize: 'S',
          color: viewStyle.content_body,
        },
        subtitle: isReceived ? undefined : recipientMobile,
      },
    ];
  }, [
    recipientName,
    recipientMobile,
    recipientImg,
    recipientInitials,
    isReceived,
  ]);

  if (!giftDetails) {
    return null;
  }

  return (
    <>
      <ScreenWithScroll headerProps={headerProps}>
        {showLottie && !hasOpenedGift ? (
          <UnopenedGiftAnimation
            recipientName={recipientName}
            onAnimationComplete={handleAnimationComplete}
            themeImageURL={giftTheme?.coverImage ?? ''}
          />
        ) : (
          <>
              <CardWithImage
                imageName={giftTheme?.coverImage || 'defaultImgOption2'}
                cardHeight={getScaleSize(200)}
                imageHeight={getScaleSize(200)}
              />
            <PageSpace />

            {giftDetails.giftMessage && (
              <Card style={viewStyle.messageCard}>
                <View style={viewStyle.messageText}>
                  <Text
                    label={`"${giftDetails.giftMessage}"`}
                    align="center"
                    color={viewStyle.content_paragraph}
                  />
                </View>
              </Card>
            )}
            <PageSpace />

            {giftDetails.giftSource === 'Cash' && (
              <Card style={viewStyle.giftInfoCard}>
                <CellView
                  id="gift-amount"
                  avatar={{
                    iconName: 'RevampSarMoneyBag',
                    size: 'small' as const,
                    fill: viewStyle.content_inverted,
                  }}
                  title={{key:"neopGifts.Details.Label1"}}
                  titleProps={{
                    color: viewStyle.content_paragraph,
                    textSize: 'XXS',
                  }}
                  subtitleCustomComponent={
                    <AmountLabel
                      amount={giftDetails?.amount?.value}
                      currency={giftDetails?.amount?.currency}
                      amountSize="S"
                      currencySize="S"
                      decimalSize="XS"
                    />
                  }
                  contentStyle={{paddingHorizontal: 0}}
                />

                <Divider type="cell_divider" />
                <PageSpace />

                <View style={{paddingVertical: 16}}>
                  <KeyValCellView
                    id="sent-on"
                    title={{key:"neopGifts.Details.Label2"}}
                    subtitle={formattedDateTime}
                    titleSize="S"
                    titleProps={{color: viewStyle.content_paragraph}}
                    subtitleSize="S"
                  />
                </View>
              </Card>
            )}

            <PageSpace />

            {isReceived && giftDetails.status === 'EXPIRED' && (
              <>
                <AlertBanner
                  label={{key:"neopGifts.Details.Hint"}}
                  withRightArrow={false}
                />
                <PageSpace />
              </>
            )}
            {giftDetails?.giftSource === 'Store' && (
              <>
                <Card>
                  {storeGiftDetails?.items &&
                    storeGiftDetails?.items?.map((item, index) => (
                      <StoreGiftCard
                        {...item}
                        index={index}
                        createdAt={storeGiftDetails?.created_at}
                        isReceiver={isReceived}
                      />
                    ))}
                </Card>
                <PageSpace />
              </>
            )}
            <CardDetails
              header={{
                label: isReceived ? {key: 'neopGifts.Details.Label4'} : {key: 'neopGifts.Details.Label3'},
                onPress: undefined,
              }}
              data={recipientDetails}
              style={viewStyle.recipientCell}
            />
          </>
        )}
      </ScreenWithScroll>
    </>
  );
};

export default React.memo(GiftDetailsScreen);
