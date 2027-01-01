//@flow
import * as React from 'react';
import {StyleSheet, View} from 'react-native';

import {ActivityIndicator} from 'src/components/ActivityIndicator';
import PageContainer, {
  type PageContainerType,
} from 'src/components/PageContainer';
import getTestId from 'src/util/getTestId';

import CardTitle, {type CardTitleProps} from './cardTitle';
import Header, {type HeaderProps} from './header';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import type {ViewStyle} from 'react-native/Libraries/StyleSheet/StyleSheet';
import BottomStickyButton from './bottomStickyButton';

type Props = {
  loading: boolean,
  children: React.Node,
  withBottomStickyButton?: boolean,
  bottomStickyBtn?: BottomStickyButtonProps,
  customHeader: React.Node,
};

type PageContainerT = Pick<
  PageContainerType,
  'withScroll' | 'withPadding' | 'withBottomPadding',
>;

type BottomStickyButtonProps = {
  disabled?: boolean,
  loading?: boolean,
  onPress: () => any,
  label: string,
  children?: React.Node,
  withHorizontalPadding?: boolean,
  withKeyboardHandling?: boolean,
  buttonContainerStyle?: ViewStyle,
};

type MergedProps = Props & HeaderProps & CardTitleProps & PageContainerT;

const Screen = ({loading = false, withScroll = false, withPadding = true, withBottomPadding = false, withHeaderRightIcon = false, withHeaderLeftIcon = true, ...props}: Partial<MergedProps>): React.Node => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const {
    title,
    description,
    titleSpace,
    children,
    headerText,
    onBackPress,
    onCrossPress,
    bottomStickyBtn,
    withBottomStickyButton,
    rightIcon,
    customHeader,
  } = props || {};

  return (
    <View
      {...getTestId('View.168e40d2-f36d-4e1d-975e-ce922322a201')}
      style={style.container}>
      {customHeader ? (
        customHeader
      ) : (
        <Header
          {...getTestId('Header.96acca1f-9096-4933-8d34-751263830af4')}
          headerText={headerText}
          withHeaderRightIcon={withHeaderRightIcon}
          onBackPress={onBackPress}
          onCrossPress={onCrossPress}
          withHeaderLeftIcon={withHeaderLeftIcon}
          rightIcon={rightIcon}
          bgColor={AppStylesV2.background_default}
        />
      )}
      {props?.withToolTip ? props?.withToolTip?.() : null}
      <PageContainer
        {...getTestId('PageContainer.65d97b37-bce8-426f-9f0c-b9be3e74a786')}
        withScroll={withScroll}
        withPadding={withPadding}
        withBottomPadding={withBottomPadding}
        bgColor={AppStylesV2.background_default}
        bounces={false}>
        <CardTitle
          {...getTestId('CardTitle.569ebf6b-6103-4113-b803-62c69505522b')}
          title={title}
          description={description}
          titleSpace={titleSpace}
        />
        {loading ? (
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.38cc7cf6-c22a-4cb1-b89f-2212560a35d9'
            )}
          />
        ) : (
          children
        )}
      </PageContainer>
      {withBottomStickyButton && (
        <BottomStickyButton
          {...getTestId(
            'BottomStickyButton.30546ef6-357b-4e04-a4c4-96d1be4eae7f'
          )}
          label={bottomStickyBtn?.label}
          onPress={bottomStickyBtn?.onPress}
          loading={bottomStickyBtn?.loading}
          disabled={bottomStickyBtn?.disabled}
          withKeyboardHandling={bottomStickyBtn?.withKeyboardHandling}
          withHorizontalPadding={true}
        />
      )}
    </View>
  );
};
const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
    },
  });

export default Screen;
