import React from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import SwitchButton from 'src/v2/components/atoms/switchButton';
import useCardIssuanceDetailsController from './controller';
import {useMemo} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import Image from 'src/v2/components/atoms/media/image';
import CardWithDetails from 'src/v2/components/organisms/cardDetails';
import {RouteProp} from '@react-navigation/core';
import View from 'src/v2/components/atoms/view';
import {Util} from 'src/util';
import {CARD_CODE} from 'src/v2/features/cards/util/constants';
import {useCardsContent} from "src/v2/features/cards/hooks/useCardsContent.ts";
interface ICardBenefitsProps {
  route: RouteProp<
    {
      params: {
        isViewBenefits: boolean;
      };
    },
    'params'
  >;
}
const CardBenefits: React.FC<ICardBenefitsProps> = ({route}) => {
  const {isViewBenefits = false} = route?.params || {};

  const style = useStyle(styles);

  const {
    currentCard,
    requestedPhysicalCard,
    checkCardRequestRequirements,
    navigateToNextStep,
    IMAGE_HEIGHT,
    benefits,
    isLoading,
    onLinkBracelet,
  } = useCardIssuanceDetailsController();

  const content = useCardsContent('BENEFITS')

  const footerChildren = useMemo(() => {
    return (
      <SwitchButton
        value={requestedPhysicalCard}
        label={{key: 'Cards.Request.Toggle'}}
        switchPosition="end"
        textSize="S"
        style={style.switchContainer}
        onValueChange={checkCardRequestRequirements}
      />
    );
  }, [requestedPhysicalCard, isViewBenefits, currentCard?.code]);

  const footerProps = useMemo(() => {
    if (currentCard?.code === CARD_CODE.BRACELET) {
      return {
        secondaryButton: {
          label: {key: 'LinkBracelet.Button'},
          onPress: onLinkBracelet,
        },
      };
    } else {
      return {
        children: footerChildren,
      };
    }
  }, [currentCard?.code, footerChildren, onLinkBracelet]);

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: currentCard?.title ? {key: currentCard.title} : undefined,
        closeIndicator: 'POP',
      }}
      footerProps={
        !isViewBenefits
          ? {
              horizontal: true,
              primaryButton: {
                label: {key: 'General.Next'},
                onPress: navigateToNextStep,
              },
              ...footerProps,
            }
          : undefined
      }>
      <View skeleton={isLoading} style={style.contentContainer}>
        <Image
          name={currentCard?.images?.benefitsUrl}
          width={Util.Functions.GetDeviceDimensions().width - 32}
          height={IMAGE_HEIGHT}
          resizeMode="contain"
          style={style.image}
          skeleton={isLoading}
        />
        <CardWithDetails
          header={{label: content.title}}
          data={benefits || []}
          skeleton={isLoading}
        />
      </View>
    </ScreenWithScroll>
  );
};

export default CardBenefits;
