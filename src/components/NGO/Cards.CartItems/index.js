// @flow
import * as React from 'react';
import {View} from 'react-native';
import Text from '../../Text';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {Util} from 'urpay/utils';
import Card from '../../Card';
import {CircleIconView} from '../../CircleIconView';
import {Amount} from '../../Amount';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  orderId?: string,
  style?: *,
  place?: 'homepage' | 'history' | 'last',
  image: string,
  firstRowLeft: string,
  statusCode: string,
  press: () => {},
  secondRowLeft: string,
  thirdRowLeft: {status: string, color: string, orderStatus: string},
  thirdRowRightPt1: string,
  thirdRowRightPt2: string,
  fourthRowRightPt1: string,
  fourthRowRightPt2: string,
  secondRowRight: {amount: number, currency: string},
  locationLatLong: {
    locationX: 'string',
    locationY: 'string',
  },
  address: string,
  firstSection?: {
    firstRowLeft: string,
    secondRowLeft: string,
    duration: number,
    updateTime: string, //utc time
  },
  icon?: {
    name: string,
    color: string,
    width: number,
    height: number,
    onPress?: () => void,
  },
  distance?: number,
  nextCard?: [{item: string, value: string}],
  actionText?: {action: () => void, label: string},
  firstActionText?: {action: () => void, label: string},
  actionLink?: {action: () => void, label: string},
  cardsArray?: any,
  headLineTitle?: string,
  detailsArray: {
    text1: string,
    text2: {value: string | number, type: 'text' | 'amount'},
    child: [
      {
        text1: string,
        text2: {value: string | number, type: 'text' | 'amount'},
      },
    ][],
  }[],
  finalRow: [
    {
      text1: string,
      text2: {value: string | number, type: 'text' | 'amount'},
    },
  ],
  firstRowUnderCard: [
    {
      item: string,
      itemColor: string,
      value: string | number,
      valueColor: string,
    },
  ],
  note: string,
  expanded: boolean,
  rejectReason?: string,
  hasChildren: boolean,
  index: number,
};

export const CardItem = ({icon = {name: 'Direction', width: 30, height: 30}, ...props}: Props) => {
  const {AppStylesV2} = useTheme();
  const {t, i18n} = useTranslation();
  const {style: customStyle} = props;

  const dispatch = useDispatch();
  const [expand, setExpand] = React.useState(false);
  const [counter, setCounter] = React.useState('');
  const intervalVar = React.useRef();
  const [orderDetails, setOrderDetails] = React.useState(props);
  const [orderStatuses, setOrderStatuses] = React.useState(props);
  const [loading, setLoading] = React.useState(false);
  const orderStatus = React.useRef();
  React.useEffect(() => {}, []);

  const expandView = async () => {
    orderStatus.current.open();
  };

  const color = orderDetails.thirdRowLeft?.color;
  const colorStyle = {
    color: color,
    opacity: color === AppStylesV2.content_heading ? 0.6 : 1,
  };

  return (
    <>
      <Card onPress={props.press}>
        <View
          style={{
            flexDirection: 'row',
            padding: 0,
          }}>
          {!!orderDetails.image && (
            <View
              style={{
                flexDirection: 'column',
                paddingVertical: 5,
              }}>
              <CircleIconView
                style={{alignItems: 'flex-start', marginRight: 10}}
                type={'img'}
                icon={{
                  name: `${orderDetails.image}`,
                  color: AppStylesV2.content_negative,
                }}
                size={40}
                bg={`#${'1ea2a1'}`}
              />
            </View>
          )}
          <View
            style={{
              flexDirection: 'column',
              flex: 1,
              justifyContent: 'center',
            }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <Text
                size={5}
                numberOfLines={1}
                style={{
                  color: AppStylesV2.content_heading,
                  paddingRight: 12,
                  flex: 3,
                }}>
                {orderDetails.secondRowLeft}
              </Text>
              <View
                style={{
                  flex: 1,
                  alignItems: 'flex-start',
                  paddingLeft: 10,
                  color: AppStylesV2.content_heading,
                }}>
                <Amount
                  key={`Amount.${props.index}`}
                  index={props.index}
                  currency={
                    orderDetails.secondRowRight?.currency ||
                    Util.Constants.CURRENCY
                  }
                  amount={Util.Functions.MoneyFormat(
                    orderDetails.secondRowRight.amount,
                    0
                  )}
                  amountSize={5}
                  currencySize={5}
                  amountStyle={{color: AppStylesV2.content_heading}}
                  currencyStyle={{color: AppStylesV2.content_heading}}
                />
              </View>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between', // marginTop: 5,
              }}>
              <Text
                size={3}
                style={{
                  color: AppStylesV2.content_heading,
                  opacity: 0.6,
                }}>
                {orderDetails.thirdRowRightPt1}
                {': '}
                {orderDetails.thirdRowRightPt2}
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between', // marginTop: 5,
              }}>
              <View
                style={{
                  justifyContent: 'flex-start',
                  alignItems: 'flex-start',
                  width:
                    props.place === 'homepage' &&
                    i18n.language === 'en' &&
                    orderDetails.thirdRowLeft?.orderStatus === 'pending'
                      ? '55%'
                      : props.place === 'homepage' &&
                          i18n.language === 'ar' &&
                          orderDetails.thirdRowLeft?.orderStatus === 'pending'
                        ? '65%'
                        : props.place === 'homepage' &&
                            i18n.language === 'ar' &&
                            orderDetails.thirdRowLeft?.orderStatus === 'paid'
                          ? '78%'
                          : props.place === 'homepage' && i18n.language === 'ar'
                            ? '81%'
                            : orderDetails.thirdRowLeft?.orderStatus ===
                                  'pending' && i18n.language === 'en'
                              ? '55%'
                              : orderDetails.thirdRowLeft?.orderStatus ===
                                    'pending' && i18n.language === 'ar'
                                ? '65%'
                                : i18n.language === 'ar'
                                  ? '79%'
                                  : '77%',
                }}>
                <Text
                  size={3}
                  style={{
                    color: AppStylesV2.content_heading,
                    opacity: 0.6,
                    flex: 1,
                    textAlign: i18n.language === 'ar' ? 'right' : 'left',
                  }}>
                  {orderDetails.fourthRowRightPt1}
                  {' - '}
                  {orderDetails.fourthRowRightPt2}
                </Text>
              </View>
              <View
                style={{
                  width:
                    props.place === 'homepage'
                      ? '47%'
                      : orderDetails.thirdRowLeft?.orderStatus === 'pending' &&
                          i18n.language === 'en'
                        ? '52%'
                        : orderDetails.thirdRowLeft?.orderStatus ===
                              'pending' && i18n.language === 'ar'
                          ? '45%'
                          : '28%',
                  alignItems: 'flex-start',
                }}>
                <Text
                  size={3}
                  align={i18n.language === 'ar' ? 'right' : 'left'}
                  style={{...colorStyle, flex: 1}}>
                  {orderDetails.thirdRowLeft?.status}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </Card>
    </>
  );
};
