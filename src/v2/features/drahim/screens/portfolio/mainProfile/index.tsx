import React, { useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import languageUtil from 'urpay/utils/languageUtil';
import ScreenWithListView from '../../../../../components/templates/screens/screenWithListView';
import View from '../../../../../components/atoms/view';
import Card from '../../../../../components/atoms/card';
import Text from '../../../../../components/atoms/text';
import Icon from '../../../../../components/atoms/media/icon';
import AmountLabel from '../../../../../components/atoms/amountLabel';
import Button from '../../../../../components/atoms/button';
import { BUTTON_TYPES } from '../../../../../components/atoms/button/constants';
import Badge from 'src/v2/features/drahim/components/badge';
import { PrivateRoutes } from '../../../../../routes/RoutesList';
import { RISK_LEVEL_CONFIG } from '../../../utils/helper';
import styles from './styles';
import useMainProfileController from './controller';
import type { AccountResource } from '../../../api/drahim.types';

const DrahimMainProfile: React.FC = () => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const navigation = useNavigation<any>();
  const { fetchAccounts, hasError, retryVersion, onRetry, onBack } = useMainProfileController();

  const emptyViewProps = useMemo(
    () =>
      hasError
        ? {
            iconName: 'Info',
            titleKey: { key: 'neopMusaned.Technical.Title' },
            subTitleKey: { key: 'IntTransfer.TransferOptions.ErrorMessage' },
            style: viewStyle.emptyState,
            cta: { label: { key: 'TryAgain.Button' }, onPress: onRetry },
          }
        : {
            iconName: 'Info',
            titleKey: { key: 'neopWallet&Vas.OwnedPortf.Title2' },
            subTitleKey: { key: 'neopWallet&Vas.OwnedPortf.Description' },
            style: viewStyle.emptyState,
          },
    [hasError, onRetry, viewStyle.emptyState]
  );

  const renderItem = (item: AccountResource) => {
    const riskConfig = RISK_LEVEL_CONFIG[item.portfolio?.risk_level ?? ''] ?? RISK_LEVEL_CONFIG.BALANCED;
    const name = languageUtil.translate({ en: item.portfolio?.name?.en, ar: item.portfolio?.name?.ar });
    const changePercentage = item.change_percentage ?? 0;
    const isPositive = changePercentage >= 0;
    return (
      <Card
        style={viewStyle.card}
        onPress={() => navigation.navigate(PrivateRoutes.DRAHIM.PORTFOLIO_PERFORMANCE, { accountId: item.id })}
      >
        <View style={viewStyle.topRow}>
          <Badge
            label={{ key: riskConfig.labelKey }}
            iconName={riskConfig.iconName}
            backgroundColor={AppStylesV2[riskConfig.backgroundKey]}
            contentColor={AppStylesV2[riskConfig.contentKey]}
          />
          <View style={viewStyle.trend}>
            <Icon
              name="Trending"
              width={12}
              height={12}
              fill={isPositive ? AppStylesV2.content_positive : AppStylesV2.content_negative}
              style={!isPositive && viewStyle.trendIconDown}
            />
            <Text
              label={`${Math.abs(changePercentage)}%`}
              textSize="XS"
              weight="medium"
              color={isPositive ? AppStylesV2.content_positive : AppStylesV2.content_negative}
            />
          </View>
        </View>

        <View style={viewStyle.nameRow}>
         <View style={viewStyle.nameRowTitle}>

           <Text label={name} textSize="M" weight="medium" />
        <AmountLabel
          amount={item.balance ?? 0}
          amountSize="S"
          currencySize="XS"
          decimalSize="XS"
          textColor={AppStylesV2.content_paragraph}
        />
          </View>
          <Icon
            name="RightArrow"
            width={20}
            height={20}
            fill={AppStylesV2.content_action}
            style={viewStyle.nameRowIcon}
          />
        </View>

      </Card>
    );
  };

  return (
    <ScreenWithListView<AccountResource>
      headerProps={{
        closeIndicator: 'CUSTOM',
        leftComponent: (
          <Button
            onPress={onBack}
            iconName="ArrowLeft"
            type={BUTTON_TYPES.HEADER_DEFAULT_ICON}
            appearance="button_small"
            iconFill={AppStylesV2.dark}
          />
        ),
        headerLabel: { key: 'neopWallet&Vas.OwnedPortf.Header' },
        subTitleLabel: { key: 'neopWallet&Vas.OwnedPortf.Title1' },
      }}
      footerProps={{
        primaryButton: {
          label: { key: 'AddNewPortfolio.Button' },
          onPress: () => navigation.navigate(PrivateRoutes.DRAHIM.SELECT_PORTFOLIO),
        },
      }}
      fetchData={fetchAccounts}
      renderItem={renderItem}
      emptyViewProps={emptyViewProps}
      refreshable
      version={String(retryVersion)}
    />
  );
};

export default React.memo(DrahimMainProfile);
