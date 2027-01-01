//@flow
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import { useNavigation } from '@react-navigation/native';

import styles from './styles';
import { PageSpace } from 'src/components';
import { Util } from 'src/util';
import getTestId from 'src/util/getTestId';

import { AmountCurrency } from 'src/components/AmountCurrency';
import { AppHeader } from 'src/components/AppHeaderV2';
import { Avatar } from 'src/components/Avatar';
import Text from 'src/components/TextV2';
import { useTheme } from 'src/Theme/useTheme';

export type HeaderProps = {
  ...AppHeaderProps,
  onBackPress?: () => any,
  onCrossPress?: () => any,
  onPressEdit?: () => any,
  withHeaderLeftIcon?: boolean,
  withHeaderRightIcon?: boolean,
};

type Props = {
  withEditIcon?: boolean,
  loading?: boolean,
  amount?: string | number,
  title?: string,
  ...HeaderProps,
};

const ConfirmationHeader = ({
  withHeaderRightIcon = true,
  withHeaderLeftIcon = true,
  ...props
}: Props): React.Node => {
  const { AppStylesV2 } = useTheme();
  const { t } = useTranslation();
  const navigation = useNavigation();

  const { loading, withEditIcon, amount, headerText, title } = props;
  const skeletonWidth = withEditIcon ? 220 : 200;

  const onCrossPress = () => {
    if (typeof props.onCrossPress === 'function') {
      props.onCrossPress();
    } else {
      navigation.popToTop();
      navigation.goBack();
    }
  };

  const onBackPress = () => {
    if (typeof props.onBackPress === 'function') {
      props.onBackPress();
    } else {
      navigation.goBack();
    }
  };

  const onPressEdit = () => {
    if (typeof props.onPressEdit === 'function') {
      props.onPressEdit();
    } else {
      navigation.goBack();
    }
  };

  const headerRightIcon = withHeaderRightIcon
    ? [
        {
          icon: 'CrossV3',
          action: onCrossPress,
          fill: AppStylesV2.background_light,
        },
      ]
    : props.rightIcon;

  const headerLeftIcon = withHeaderLeftIcon
    ? {
        icon: 'ArrowLeft',
        action: onBackPress,
        fill: AppStylesV2.background_light,
      }
    : props.leftIcon;

  return (
    <View
      {...getTestId('View.3d160132-6a9d-4d19-983d-b29273516015')}
      style={styles.confirmationHeaderRoot}
    >
      <AppHeader
        headerText={headerText || t('Confirmation.Header')}
        leftIcon={headerLeftIcon}
        rightIcon={headerRightIcon}
        type="ACTION"
      />
      <PageSpace
        {...getTestId('PageSpace.16f6fc0f-0473-44ad-8a72-66c9d9ec529e')}
        size={34}
      />
      <View
        {...getTestId('View.confirmation-header-content')}
        style={styles.confirmationHeaderContent}
      >
        {loading ? (
          <View
            style={[
              styles.confirmationHeaderSkeletonBox,
              { width: skeletonWidth },
            ]}
          >
            <SkeletonPlaceholder
              borderRadius={8}
              backgroundColor={AppStylesV2.background_light_30}
              highlightColor={AppStylesV2.background_light_30}
            >
              <SkeletonPlaceholder.Item
                alignItems="center"
                width={skeletonWidth}
              >
                <SkeletonPlaceholder.Item
                  width={120}
                  height={14}
                  borderRadius={4}
                  marginBottom={8}
                />
                <SkeletonPlaceholder.Item
                  width={skeletonWidth}
                  height={42}
                  borderRadius={8}
                />
              </SkeletonPlaceholder.Item>
            </SkeletonPlaceholder>
          </View>
        ) : (
          <>
            <Text
              {...getTestId('Text.983909c1-3566-4421-a65d-8b5969127496')}
              color={AppStylesV2.background_light_60}
              weight={'regular'}
              size={12}
              align={'center'}
            >
              {title || t('Confirmation.Title')}
            </Text>
            <PageSpace
              {...getTestId('PageSpace.c42e7a02-8ac1-41f4-b548-9137951083c0')}
              size={8}
            />
            <View
              {...getTestId('View.e8a8e664-7f47-4725-abcf-aaa44d9349c9')}
              style={styles.confirmationHeaderAmountRow}
            >
              <AmountCurrency
                {...getTestId(
                  'AmountCurrency.473fc820-00f4-4f83-9f8c-3af93f6e0ee5'
                )}
                amount={amount}
                currency={t('general.sar')}
                amountColor={AppStylesV2.content_inverted}
                currencyColor={AppStylesV2.content_inverted}
                amountSize={42}
                currencySize={24}
                currencyStyle={{ marginBottom: 3.5 }}
              />
              {!!withEditIcon && (
                <>
                  <PageSpace
                    {...getTestId(
                      'PageSpace.bb3e63b7-813c-47ff-b9db-f1a1841971b5'
                    )}
                    size={8}
                    isHorizontal
                  />
                  <Avatar
                    color={'transparent'}
                    onPress={onPressEdit}
                    size={34}
                    bgColor={`rgba(${Util.Functions.HexToRgb(
                      AppStylesV2.button_tertiary
                    )},0.1)`}
                    name={'UnderLineEdit'}
                  />
                </>
              )}
            </View>
          </>
        )}
      </View>
    </View>
  );
};

export default ConfirmationHeader;
