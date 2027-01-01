import React, {useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {useStyle} from 'src/Theme/useStyle';
import {dateFormatter} from 'src/util/dateUtil';
import styles from './style';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Card from 'src/v2/components/atoms/card';
import Icon from 'src/v2/components/atoms/media/icon';
import {Util} from 'src/util';
import Loader from 'src/v2/components/atoms/loader';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import {Tag} from './tag';
import {SvgXml} from 'react-native-svg';

interface IPQattaMemberItemrops {
  index?: number;
  withUrPayLogo?: boolean;
  title?: string;
  subTitle?: string;
  avatar?: {
    color: string;
    type: 'img' | 'icon' | 'text';
    bgColor: string;
    disabled: boolean;
    size: number;
    name?: string;
    secondaryIcon?: {
      type: 'img' | 'icon' | 'text';
      name: string;
      borderColor: string;
      height: number;
      width: number;
    };
  };
  onClickAction?: () => void;
  dateLeft?: string;
  dateRight?: string;
  status?: string;
  mobile?: string;
  amount?: number;
  withUnderLine?: boolean;
  showSvgIcon?: boolean;
  expenseIconId?: string;
  hideAmount?: boolean;
  tags?: {
    style?: any;
    text: string;
    textColor: string;
    bgColor: string;
  };
  qattaType?: 'individual' | 'groups';
  qattaIcons?: Record<string, any>;
  qattaIconsLoading?: boolean;
}

export const QattaMemberItem = (props: IPQattaMemberItemrops) => {
  const {t} = useTranslation();
  const viewStyle = useStyle(styles);

  const statusLabel = useMemo(
    () => ({
      UNSETTLED: {
        label: t('QattaStatus.Unpaid'),
        color: viewStyle.content_warning,
      },
      SETTLED: {
        label: t('QattaStatus.Paid'),
        color: viewStyle.content_success,
      },
      REJECTED: {
        label: t('QattaStatus.Rejected'),
        color: viewStyle.content_negative,
      },
      UNSETTLED_INITIATED: {
        label: t('QattaStatus.InProgress'),
        color: viewStyle.content_warning,
      },
      SETTLED_PAID: {
        label: t('QattaStatus.Paid'),
        color: viewStyle.content_success,
      },
      UNSETTLED_FAILED: {
        label: t('Failed.Status'),
        color: viewStyle.content_negative,
      },
    }),
    [t, viewStyle]
  );

  const getIconName = useMemo(() => {
    if (props.expenseIconId) {
      return props.expenseIconId;
    }
    return props.qattaType === 'groups' ? 'people' : 'receiptItem';
  }, [props.expenseIconId, props.qattaType]);

  const getIconColor = useMemo(() => {
    return Util.Functions.GetNameBgColor(getIconName);
  }, [getIconName]);

  const getSvgXml = useMemo(() => {
    if (!props.qattaIcons || !props.qattaType) {
      return null;
    }

    let xml = '';

    if (props.expenseIconId) {
      xml = props.qattaIcons[props.qattaType]?.[props.expenseIconId];
    } else if (props.qattaType === 'groups') {
      xml = props.qattaIcons.groups?.people;
    } else {
      xml = props.qattaIcons.individual?.receiptItem;
    }

    // Replace stroke colors with inverted color
    if (xml && viewStyle.content_inverted) {
      xml = xml.replace(
        /stroke="#[0-9a-f]{6}"/gi,
        `stroke="${viewStyle.content_inverted}"`
      );
    }

    return xml;
  }, [
    props.qattaIcons,
    props.qattaType,
    props.expenseIconId,
    viewStyle.content_inverted,
  ]);

  const BodyContent = useMemo(() => {
    return (
      <View style={viewStyle.mainContainer}>
        <View style={viewStyle.container}>
          {props.showSvgIcon ? (
            <View
              style={[
                viewStyle.svgIconContainer,
                {backgroundColor: getIconColor},
              ]}>
              {props.qattaIconsLoading ? (
                <Loader size="small" />
              ) : getSvgXml ? (
                <SvgXml xml={getSvgXml} width={22} height={22} />
              ) : (
                <Icon
                  name={getIconName}
                  width={22}
                  height={22}
                  fill={viewStyle.content_body}
                />
              )}
            </View>
          ) : (
            <View style={viewStyle.avatarContainer}>
              {/* Replace with new Avatar component if available in v2 */}
              <View
                style={[
                  viewStyle.avatar,
                  {backgroundColor: props.avatar?.bgColor},
                ]}>
                <Text
                  color={viewStyle.content_inverted}
                  weight="medium"
                  label={props.title?.charAt(0) || ''}
                />
              </View>
              {props.withUrPayLogo && (
                <View style={viewStyle.logoBadge}>
                  <Icon
                    name="urpay-logo"
                    width={16}
                    height={16}
                    fill={viewStyle.content_inverted}
                  />
                </View>
              )}
            </View>
          )}

          <View style={viewStyle.textContainer}>
            <Text
              weight="regular"
              numberOfLines={3}
              textSize="M"
              style={viewStyle.title}
              label={props.title || ''}
            />

            {props.subTitle && (
              <>
                <View style={viewStyle.subTitleSpacer} />
                <Text
                  weight="regular"
                  numberOfLines={2}
                  textSize="XS"
                  color={viewStyle.content_body}
                  style={viewStyle.subTitle}
                  label={props.subTitle}
                />
              </>
            )}
          </View>
        </View>

        {props.hideAmount ? (
          <View style={viewStyle.tagsContainer}>
            {props.tags && (
              <Tag
                text={props.tags.text}
                textColor={props.tags.textColor}
                bgColor={props.tags.bgColor}
                style={props.tags.style}
              />
            )}
          </View>
        ) : (
          <View style={viewStyle.amountContainer}>
            {props.amount !== undefined && (
              <AmountLabel
                amount={props.amount}
                currency={'sar'}
                amountSize="L"
                currencySize="XS"
                textColor={viewStyle.content_body}
              />
            )}

            {(props.status || props.dateRight) && (
              <>
                <View style={viewStyle.dateSpacer} />
                <Text
                  weight="regular"
                  align="end"
                  textSize="XXS"
                  numberOfLines={2}
                  color={
                    props.dateRight
                      ? viewStyle.content_body
                      : (props.status && statusLabel[props.status]?.color) ||
                        viewStyle.content_body
                  }
                  style={viewStyle.statusText}
                  label={
                    props.dateRight
                      ? dateFormatter(props.dateRight, false)
                      : (props.status && statusLabel[props.status]?.label) || ''
                  }
                />
              </>
            )}
          </View>
        )}
      </View>
    );
  }, [
    viewStyle,
    props.showSvgIcon,
    getIconColor,
    props.qattaIconsLoading,
    getSvgXml,
    getIconName,
    props.avatar?.bgColor,
    props.title,
    props.withUrPayLogo,
    props.subTitle,
    props.hideAmount,
    props.tags,
    props.amount,
    props.status,
    props.dateRight,
    statusLabel,
  ]);

  if (props.onClickAction) {
    return (
      <View style={viewStyle.itemContainer}>
        <Card
          onPress={props.onClickAction}
          style={viewStyle.card}
          analyticsLabel="QattaGroupItem">

          {BodyContent}
        </Card>
      </View>
    );
  }

  return (
    <View style={viewStyle.itemContainer}>
      {BodyContent}
      <View style={viewStyle.spacer} />
      {props.withUnderLine && <View style={viewStyle.underLine} />}
      <View style={viewStyle.spacer} />
    </View>
  );
};

export default React.memo(QattaMemberItem);
