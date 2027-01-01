import getTestId from 'urpay/utils/getTestId';
import React, {useEffect, useState, useContext} from 'react';
import {View, FlatList} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import TextV2 from 'src/components/TextV2';
import {PageSpace} from 'src/components/PageSpace/pageSpace';
import ButtonV2 from 'src/components/ButtonV2';
import {SelectedItem} from 'src/features/helpCenter&Support/components/cardSelectItem';
import {MultiStepFlowContext} from 'src/components/MultiStepFlow/multiStepFlow';
import API from 'src/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {getUserConsumerId} from 'urpay/redux/redux.selectors';
import Images from 'src/components/images';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'urpay/utils';

const CardListTicketCreate2 = (props) => {
  const {AppStylesV2} = useTheme();
  const dispatch = useDispatch();
  const consumerId = useSelector(getUserConsumerId);

  const multiStepContext = useContext(MultiStepFlowContext);
  const [isLoading, setIsLoading] = React.useState(false);
  const {t} = useTranslation();

  const [cardsList, setCardsList] = useState([]);
  const [selectedCard, setSelectedCard] = useState('');
  const [cardDetails, setCardDetails] = useState({});
  useEffect(() => {
    getAllCardsList().then();
  }, []);

  const getAllCardsList = async () => {
    setIsLoading(true);
    try {
      const response = await API.API_Calls.Cards.getCardsListInquiry({
        consumerId: consumerId,
      });

      if (response.withError) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        const isShowTransaction = multiStepContext?.state?.isShowTransaction;
        const allCards = response?.body.cardDetailsList || [];

        const filteredCards = isShowTransaction
          ? allCards.filter(
              (item) =>
                item?.cardProduct?.productCode !==
                API.CONSTANTS.CARDS_PRODUCTS.MADA_STANDARD
            )
          : allCards;

        setCardsList(filteredCards);
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    } finally {
      setIsLoading(false);
    }
  };

  const cardTypeMapping = {
    '0001': {
      2: {
        name: t('Cards.PlatinumPhysical.Type'),
        icon: 'CardOneTicket',
      },
      1: {
        name: t('Cards.PlatinumPhysical.Type'),
        icon: 'CardOneTicket',
      },
      4: {
        name: t('Cards.PlatinumDigital.Type'),
        icon: 'CardOneTicket',
      },
      cardProductName: 'PLATINUM_VISA',
    },
    '0005': {
      4: {
        name: t('Cards.AlahliDigital.Type'),
        icon: 'AhlyCard',
      },
      1: {
        name: t('Cards.AlahliPhysical.Type'),
        icon: 'AhlyCard',
      },
      cardProductName: 'ALAHLI_PLATINUM_VISA',
    },
    '0004': {
      4: {
        name: t('Cards.SignatureDigital.Type'),
        icon: 'signature',
      },
      1: {
        name: t('Cards.SignaturePhysical.Type'),
        icon: 'signature',
      },
      cardProductName: 'SIGNATURE',
    },
    '0003': {
      4: {
        name: t('Cards.MadaDigital.Type'),
        icon: 'madaCardTicket',
      },
      1: {
        name: t('Cards.MadaPhysical.Type'),
        icon: 'madaCardTicket',
      },
      cardProductName: 'MADA',
    },
  };

  const cardType = (type, userData) => {
    //item?.item?.cardDetails.userData === 4 is digital cards otherwise it is phisical
    const cardInfo =
      cardTypeMapping[type]?.[userData] || cardTypeMapping[type]?.[1] || {};
    const cardProductName = cardTypeMapping[type]?.cardProductName || '';
    return {
      ...cardInfo,
      cardProductName,
    };
  };

  const onNextHandler = () => {
    multiStepContext.setContextState({
      step: multiStepContext.state.step + 1,
      cardDetails: cardDetails,
    });
  };
  const onSelectHandler = (index, item) => {
    const selectedCardType = cardType(
      item?.cardProduct?.productCode,
      item?.cardDetails?.userData
    );
    setSelectedCard(index + 1);
    setCardDetails({
      ...item?.cardDetails,
      cardProduct: item?.cardProduct,
      cardType: selectedCardType,
    });
  };
  return (
    <View
      {...getTestId('View.d215ee96-d331-4960-bfc1-80805df35d7d')}
      style={{
        height: '100%',
        padding: AppStylesV2.page_padding,
        paddingBottom: 29,
      }}>
      <PageSpace
        {...getTestId('PageSpace.55c36552-a57d-415b-ba44-0685223e35a9')}
      />
      <TextV2
        {...getTestId('TextV2.01d97262-aa7a-4f12-acde-8bf549bf83c0')}
        size={24}
        color={AppStylesV2.content_heading}>
        {t('Help.SelectCard.Section')}
      </TextV2>

      <PageSpace
        {...getTestId('PageSpace.884993b0-5eb0-4906-be18-6271e1cb4836')}
        size={10}
      />
      {/*FIXME: fix the spaces between the card and texts */}
      <View
        {...getTestId('View.631409ef-c075-49a8-b3e7-781c44390e21')}
        style={{
          flex: 1,
          justifyContent: 'space-between',
        }}>
        {isLoading === true ? (
          <View
            {...getTestId('View.261314f7-d352-4ebf-bc9b-94945d4695f4')}
            style={{
              height: 110,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <ActivityIndicator
              {...getTestId(
                'ActivityIndicator.a2a3db06-af39-4664-b875-7a826d6f5c26'
              )}
            />
          </View>
        ) : (
          <FlatList
            {...getTestId('FlatList.ac18a896-8702-4d73-86d7-902f42bb7c9b')}
            data={cardsList}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({item, index}) => (
              <SelectedItem
                {...getTestId(
                  'SelectedItem.9dcb5ef2-e204-4df2-854e-639337089d5a'
                )}
                headerText={
                  item?.cardDetails?.responseCardIdentifier?.maskedPan
                }
                onPress={() => onSelectHandler(index, item)}
                cardIcon={() => (
                  <Images
                    {...getTestId(
                      'Images.0977299b-536a-4c10-8c13-15e6d365d48b'
                    )}
                    name={
                      cardType(
                        item?.cardProduct?.productCode,
                        item?.cardDetails?.userData
                      ).icon
                    }
                    width={150}
                    height={100}
                  />
                )}
                isSelected={selectedCard === index + 1}
                smallerSubText={
                  cardType(
                    item?.cardProduct?.productCode,
                    item?.cardDetails?.userData
                  ).name
                }
              />
            )}
            showsVerticalScrollIndicator={false}
          />
        )}

        <ButtonV2
          {...getTestId('ButtonV2.f349152a-f1db-4626-9996-df63e7cd0950')}
          label={t('Next.Button')}
          action={onNextHandler}
          disabled={!selectedCard}
        />
      </View>
    </View>
  );
};

export default CardListTicketCreate2;
