import React, { useCallback } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import { useThemeBackground } from 'src/Theme/useThemeBackground';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Title from 'src/v2/components/atoms/title';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Image from 'src/v2/components/atoms/media/image';
import Icon from 'src/v2/components/atoms/media/icon';
import CellView from 'src/v2/components/molecules/cellView';
import ServiceProgress from '../../components/serviceProgress';
import ErrorView from 'src/v2/components/molecules/errorView';
import type { VCashServiceProgress } from '../../types';
import useController from './controller';
import styles from './styles';

const VCashDashboard = () => {
  const {
    services,
    totalBalance,
    openRules,
    openProgress,
    loading,
    refreshing,
    errorProps,
    refresh,
  } = useController();
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const background = useThemeBackground();

  const renderService = useCallback(
    (service: VCashServiceProgress) => (
      <ServiceProgress
        key={service.id}
        service={service}
        onPress={openProgress}
      />
    ),
    [openProgress]
  );

  return (
    <ScreenWithScroll
      screenLoader={loading}
      refreshable
      isRefresh={refreshing}
      onRefresh={refresh}
      style={viewStyle.content}
      backgroundProps={{
        lottieProps: { name: background, withGradient: true },
      }}
      headerProps={{
        closeIndicator: 'POP',
        type: 'action',
        statusBarBackground: 'transparent',
        headerLabel: { key: 'neopVirtualMoney.Service.Header' },
        subTitleProp: {
          label: { key: 'neopVirtualMoney.Service.Description1' },
          color: AppStylesV2.content_inverted,
          textSize: 'S',
          style: viewStyle.subtitle,
        },
        bottomComponent: (
          <Image
            name="VCashHero"
            width={236}
            height={157}
            resizeMode="contain"
          />
        ),
        bottomComponentContainerStyle: viewStyle.heroContainer,
      }}
    >
      {errorProps ? (
        <ErrorView {...errorProps} />
      ) : (
        totalBalance !== undefined && (
          <>
            <View style={viewStyle.summary}>
              <View style={viewStyle.balance}>
                <Text
                  label={{ key: 'neopVirtualMoney.Service.Hint1' }}
                  textSize="S"
                  align="center"
                  color={AppStylesV2.content_paragraph}
                />
                <AmountLabel
                  amount={totalBalance}
                  amountSize="XXXXL"
                  currencySize="XXXXL"
                  decimalSize="XXL"
                  enableInputMode
                />
                <View style={viewStyle.note}>
                  <Icon
                    name="squareWarning_revamp"
                    width={14}
                    height={14}
                    fill={AppStylesV2.content_action}
                  />
                  <Text
                    label={{ key: 'neopVirtualMoney.Service.Hint2' }}
                    textSize="XS"
                    align="center"
                    color={AppStylesV2.content_action}
                    style={viewStyle.noteText}
                  />
                </View>
              </View>
              <CellView
                id="rules"
                title={{ key: 'neopVirtualMoney.Service.Section1' }}
                subtitle={{ key: 'neopVirtualMoney.Service.Description2' }}
                avatar={{
                  imageName: 'VCashRulesAvatar',
                  withBgColor: false,
                  imageResizeMode: 'contain',
                }}
                cellViewStyle={viewStyle.rules}
                onPress={openRules}
                withArrow
              />
            </View>
            <View style={viewStyle.progress}>
              <Title
                color={AppStylesV2.content_inverted}
                label={{ key: 'neopVirtualMoney.Service.Section2' }}
                textSize="XL"
                style={viewStyle.progressTitle}
              />
              {services.map(renderService)}
            </View>
          </>
        )
      )}
    </ScreenWithScroll>
  );
};

export default React.memo(VCashDashboard);
