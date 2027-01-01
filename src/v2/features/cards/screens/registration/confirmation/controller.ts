import {useCallback, useEffect, useMemo} from 'react';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'src/util';
import {CardUtils} from 'src/v2/features/cards/util';
import {ISSUANCE_TYPE} from 'src/v2/features/cards/util/constants';
import {PrivateRoutes, PublicRoutes} from 'src/v2/routes/RoutesList';
import {getUserTierDetails} from 'src/redux/redux.selectors';
import {useCardsContext} from 'src/v2/features/cards/context';
import {AVATAR_SIZES} from 'src/v2/components/atoms/avatar/constants';

export default function useController() {
  const navigation: any = useNavigation();
  const {AppStylesV2} = useTheme();

  const {setSelectedCardType, currentCard, setIssuanceType, setCurrentCard} =
    useCardsContext();

  const userTier = useSelector(getUserTierDetails);

  const productCode = useMemo(() => {
    const {onboarding} = Util.RemoteConfig.getGeneralConfig() || {};
    return (
      onboarding?.cards?.find((card: any) =>
        card?.availableFor?.includes(userTier?.code)
      )?.productCode || CardUtils.Constants.CARD_CODE.PLATINUM
    );
  }, [userTier?.code]);

  useEffect(() => {
    const cardsList = CardUtils.Functions.GetCardsConfig();
    setCurrentCard(cardsList[productCode]);
    setSelectedCardType('DIGITAL');
    setIssuanceType(ISSUANCE_TYPE.REGISTRATION);
  }, [productCode]);

  const {cardUrl} = CardUtils.Functions.GetCardImages(productCode) || {};

  const benefits = useMemo(
    () =>
      currentCard?.benefits?.map((item) => {
        return {
          id: item.title,
          title: {key: item.title},
          subtitle: {key: item.description},
          avatar: {
            iconName: item.icon,
            size: AVATAR_SIZES.SMALL,
            backgroundColor: AppStylesV2.button_tertiary,
          },
        };
      }),
    [AppStylesV2, currentCard?.benefits]
  );

  const onConfirm = useCallback(() => {
    navigation.navigate(PrivateRoutes.CARDS.ISSUANCE.SET_PIN);
  }, [navigation]);

  const onSkip = useCallback(() => {
    navigation.navigate(PublicRoutes.AUTHENTICATION.REGISTRATION_SUCCESS);
  }, [navigation]);

  return {
    cardUrl,
    benefits,
    onConfirm,
    onSkip,
  };
}
