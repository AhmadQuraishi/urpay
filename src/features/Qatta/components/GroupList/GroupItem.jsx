// @flow
import React from 'react';
import {View} from 'react-native';
import Card from 'src/components/CardV2';
import type {Node} from 'react';
import Text from 'src/components/TextV2/TextV2';
import {styles} from './groupItem.style';
import {PageSpace} from 'urpay/components';
import {useTranslation} from 'react-i18next';
import {GroupStatus} from './GroupStatus';
import {useNavigation} from '@react-navigation/core';
import {GROUP_STATUS, QATTA_ROUTES} from '../../constants';
import type {
  GetGroupQattaExpenseResType,
  GroupStatusType,
} from '../../api/splitwise.types';
import {SvgXml} from 'react-native-svg';
import {Util} from 'urpay/utils/index';
import moment from 'moment';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
type Props = {
  backgroundColor?: string,
  withShadow?: boolean,
  disabled?: boolean,
  data: GetGroupQattaExpenseResType,
  icons: {},
  status?: GroupStatusType,
  bgColor?: string,
};

export const GroupItem = ({
  withShadow = true,
  disabled,
  data,
  icons,
  status,
}: Props): Node => {
  const {t} = useTranslation();
  const {navigate} = useNavigation();
  const {AppStylesV2} = useTheme();
  const _styles = useStyle(styles);

  const icon = data.groupIconId ? icons[data.groupIconId] : icons['people'];
  const cardColors = {
    [GROUP_STATUS.ACTIVE]: AppStylesV2.secondary_green_50,
    [GROUP_STATUS.CLOSED]: AppStylesV2.background_light_negative,
    [GROUP_STATUS.TO_BE_CLOSED]: AppStylesV2.secondary_yellow_50,
  };

  const statusViewColors = {
    [GROUP_STATUS.ACTIVE]: AppStylesV2.border_positive,
    [GROUP_STATUS.CLOSED]: AppStylesV2.new_background_color_6,
    [GROUP_STATUS.TO_BE_CLOSED]: AppStylesV2.new_background_color_4,
  };

  return (
    <Card
      withShadow={withShadow}
      backgroundColor={status ? cardColors[status] : undefined}
      style={_styles.container}
      onPress={
        disabled
          ? undefined
          : () => {
              navigate(QATTA_ROUTES.GROUP_DETAILS, {group: data, icons});
            }
      }>
      <View
        style={[
          _styles.svgIconContainer,
          {
            backgroundColor: Util.Functions.GetNameBgColor(
              data.groupIconId || 'people'
            ),
          },
        ]}>
        <SvgXml
          xml={icon?.replace(
            /stroke="#[0-9a-f]{6}"/g,
            `stroke="${AppStylesV2.isDark ? AppStylesV2.dark : AppStylesV2.light}"`
          )}
          width={22}
          height={22}
        />
        {!status && (
          <View
            style={[
              _styles.status,
              {backgroundColor: statusViewColors[data.groupMemberStatus]},
            ]}
          />
        )}
      </View>
      <View style={_styles.content}>
        <Text
          weight="regular"
          size="16"
          color={
            disabled
              ? AppStylesV2.isDark
                ? AppStylesV2.light
                : AppStylesV2.dark
              : AppStylesV2.content_body
          }
          numberOfLines={1}>
          {data.groupName}
        </Text>
        <PageSpace size={5} />
        <Text
          weight="regular"
          size="12"
          color={
            disabled ? AppStylesV2.neutrals_500 : AppStylesV2.content_paragraph
          }
          numberOfLines={1}>
          {disabled
            ? moment(data.groupCreationTimestamp)
                .locale('en')
                .format('DD.MM.YYYY')
            : t(
                data.isGroupOwner
                  ? 'QattaNeUi.QattaDash.Hint1'
                  : 'QattaNeUi.QattaDash.Hint2'
              )}
        </Text>
      </View>
      <View style={_styles.tail}>
        <GroupStatus
          status={status}
          unpaidQattaExists={data.unpaidQattaExists}
        />
      </View>
    </Card>
  );
};
