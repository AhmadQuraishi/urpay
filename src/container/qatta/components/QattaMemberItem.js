//@flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {Dimensions, StyleSheet, View} from 'react-native';
import Text from '../../../components/TextV2';
import Card from '../../../components/CardV2';
import {AmountCurrency} from '../../../components/AmountCurrency';
import {useTranslation} from 'react-i18next';
import {PageSpace} from '../../../components/PageSpace/pageSpace';
import moment from 'moment';
import {Avatar} from '../../../components/Avatar';
import {Util} from 'urpay/utils';
import {SvgUri, SvgXml} from 'react-native-svg';
import {useQattaIcons} from '../../../features/Qatta/hooks/useQattaIcons';
import Tags from '../../../components/TagsV2';
import {ActivityIndicator} from '../../../components/ActivityIndicator';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  withUrPayLogo?: boolean,
  title?: string,
  subTitle?: string,
  Avatar: {
    color: string,
    type: 'img' | 'icon' | 'text',
    bgColor: string,
    disabled: boolean,
    size: number,
    name?: string,
    secondaryIcon?: {
      type: 'img' | 'icon' | 'text',
      name: string,
      borderColor: string,
      height: number,
      width: number,
    },
  },
  onClickAction?: () => void,
  dateLeft?: string,
  dateRight?: string,
  status?: string,
  mobile?: string,
  amount?: number,
  withUnderLine?: boolean,
  showSvgIcon?: boolean,
  expenseIconId?: string,
  hideAmount?: boolean,
  Tags?: {
    style?: *,
    text: string,
    textColor: string,
    bgColor: string,
  },
  qattaType?: 'individual' | 'groups',
  qattaIcons?: {},
  qattaIconsLoading?: boolean,
};

const QattaMemberItem = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  const {t, i18n} = useTranslation();
  const statusLabel = {
    UNSETTLED: {
      label: t('QattaStatus.Unpaid'),
      color: AppStylesV2.new_background_color_4,
    },
    SETTLED: {
      label: t('QattaStatus.Paid'),
      color: AppStylesV2.new_background_color_5,
    },
    REJECTED: {
      label: t('QattaStatus.Rejected'),
      color: AppStylesV2.new_background_color_6,
    },
    UNSETTLED_INITIATED: {
      label: t('QattaStatus.InProgress'),
      color: AppStylesV2.new_background_color_4,
    },
    SETTLED_PAID: {
      label: t('QattaStatus.Paid'),
      color: AppStylesV2.new_background_color_5,
    },
    UNSETTLED_FAILED: {
      label: t('Failed.Status'),
      color: AppStylesV2.new_background_color_6,
    },
  };

  const BodyContent = () => {
    return (
      <View
        {...getTestId(
          'View.f5df3af1-e0b9-4821-b167-e7c95a7f7683.' + props.index
        )}
        style={style.mainContainer}>
        <View
          {...getTestId(
            'View.3cdf051e-eb0f-4105-9182-ae050687c046.' + props.index
          )}
          style={style.container}>
          {props.showSvgIcon ? (
            <View
              {...getTestId(
                'View.e056e146-2761-4a35-9beb-7d7a47e6f4da.' + props.index
              )}
              style={[
                style.svgIconContainer,
                {
                  backgroundColor: Util.Functions.GetNameBgColor(
                    props?.expenseIconId
                      ? props?.expenseIconId
                      : props?.qattaType === 'groups'
                        ? 'people'
                        : 'receiptItem'
                  ),
                },
              ]}>
              {props?.qattaIconsLoading ? (
                <ActivityIndicator
                  {...getTestId(
                    'ActivityIndicator.c286e596-896b-4083-abd9-4bf7a259a360.' +
                      props.index
                  )}
                  size={'small'}
                />
              ) : (
                <SvgXml
                  {...getTestId(
                    'SvgXml.46b610fc-d3a7-4196-8e47-7c91e1603f73.' + props.index
                  )}
                  xml={
                    props?.expenseIconId
                      ? props?.qattaIcons?.[props?.qattaType]?.[
                          props?.expenseIconId
                        ]?.replace(
                          /stroke="#[0-9a-f]{6}"/g,
                          `stroke="${AppStylesV2.content_inverted}"`
                        )
                      : props?.qattaType === 'groups'
                        ? props?.qattaIcons?.['groups']?.['people']?.replace(
                            /stroke="#[0-9a-f]{6}"/g,
                            `stroke="${AppStylesV2.content_inverted}"`
                          )
                        : props?.qattaIcons?.['individual']?.[
                            'receiptItem'
                          ]?.replace(
                            /stroke="#[0-9a-f]{6}"/g,
                            `stroke="${AppStylesV2.content_inverted}"`
                          )
                  }
                  width={22}
                  height={22}
                />
              )}
            </View>
          ) : (
            <Avatar
              {...props.Avatar}
              secondaryIcon={
                props?.withUrPayLogo
                  ? {
                      type: 'icon',
                      name: 'URPayLogoCircle',
                      borderColor: AppStylesV2.background_default,
                      height: 16,
                      width: 16,
                    }
                  : null
              }
            />
          )}
          <View
            {...getTestId(
              'View.3118dd90-c17b-4d37-ba18-b165475bd43b.' + props.index
            )}
            style={{marginLeft: 10}}>
            <Text
              {...getTestId(
                'Text.b8b517d7-4c28-4547-9c69-c0f0262a7111.' + props.index
              )}
              size={'16'}
              color={AppStylesV2.content_heading}
              weight={'regular'}
              style={{maxWidth: 230}}
              numberOfLines={3}>
              {props.title}
            </Text>
            {props.subTitle && (
              <>
                <PageSpace
                  {...getTestId(
                    'PageSpace.64320126-6c41-4cb9-85e6-180f6efef660.' +
                      props.index
                  )}
                  size={5}
                />
                <Text
                  {...getTestId(
                    'Text.d1b61b03-adb7-4576-8534-00099babefc8.' + props.index
                  )}
                  size={'12'}
                  style
                  color={AppStylesV2.content_body}
                  weight={'regular'}
                  numberOfLines={2}>
                  {props.subTitle}
                </Text>
              </>
            )}
          </View>
        </View>
        {props.hideAmount ? (
          <View
            {...getTestId(
              'View.672625c4-e4ea-4e8f-9047-e7c163ffd0f6.' + props.index
            )}
            style={{alignSelf: 'center'}}>
            {props?.Tags ? (
              <Tags
                {...getTestId(
                  'Tags.457ed6d5-69ee-4a71-80a5-78b1ab822387.' + props.index
                )}
                {...props.Tags}
              />
            ) : null}
          </View>
        ) : (
          <View
            {...getTestId(
              'View.dc53bcf4-116c-40c2-940a-1dce20dd770a.' + props.index
            )}
            style={{justifyContent: 'center'}}>
            <AmountCurrency
              {...getTestId(
                'AmountCurrency.68d5ae62-654a-4a0d-9ed9-ac8f61d84c0b.' +
                  props.index
              )}
              amountSize={18}
              currencySize={12}
              amountColor={AppStylesV2.content_body}
              amount={props.amount}
              currency={t('general.sar') || ''}
              currencyColor={AppStylesV2.content_body}
              amountStyle={{marginBottom: -1}}
            />
            {(props?.status || props?.dateRight) && (
              <>
                <PageSpace
                  {...getTestId(
                    'PageSpace.3330b32c-5c2a-4cfc-891d-fea24bf52af8.' +
                      props.index
                  )}
                  size={5}
                />
                <Text
                  {...getTestId(
                    'Text.46f57e82-69b0-4216-bffe-c665968641e8.' + props.index
                  )}
                  size={'10'}
                  style
                  color={
                    props?.dateRight
                      ? AppStylesV2.content_body
                      : statusLabel[props?.status]?.color
                  }
                  weight={'regular'}
                  align={'right'}
                  numberOfLines={2}>
                  {props?.dateRight
                    ? moment(props?.dateRight).locale('en').format('DD.MM.YYYY')
                    : statusLabel[props?.status]?.label}
                </Text>
              </>
            )}
          </View>
        )}
      </View>
    );
  };
  return (
    <View style={{marginBottom: 8}}>
      {props.onClickAction ? (
        <Card
          index={props.index}
          withShadow={true}
          borderRadius={AppStylesV2.border_radius}
          onPress={() => props.onClickAction?.()}>
          <BodyContent
            {...getTestId(
              'BodyContent.aa3df2f3-b22c-4efe-8743-be272b9ae9d2.' + props.index
            )}
          />
        </Card>
      ) : (
        <View
          {...getTestId(
            'View.cd3ec192-7441-4041-b03e-9688b3193c9e.' + props.index
          )}>
          <BodyContent
            {...getTestId(
              'BodyContent.732e7e8b-3411-49f7-9ad7-0fe6c7e50183.' + props.index
            )}
          />
          <PageSpace
            {...getTestId(
              'PageSpace.25fd4491-8b8d-4ebf-820f-eed932308ce0.' + props.index
            )}
          />
          {props?.withUnderLine && (
            <View
              {...getTestId(
                'View.62d9f2a1-845a-4cd1-880a-a8a21bd00225.' + props.index
              )}
              style={style.underLine}
            />
          )}
          <PageSpace
            {...getTestId(
              'PageSpace.770c4bc0-58c7-4e22-ade5-b94664ffacd0.' + props.index
            )}
          />
        </View>
      )}
    </View>
  );
};

export default QattaMemberItem;
const styles = (AppStylesV2) =>
  StyleSheet.create({
    mainContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    container: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    underLine: {
      borderBottomColor: AppStylesV2.background_gray_10,
      borderBottomWidth: 2,
      width: Dimensions.get('screen').width * 0.8,
      alignSelf: 'center',
      marginLeft: '10%',
    },
    svgIconContainer: {
      height: 42,
      width: 42,
      borderRadius: 42,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
