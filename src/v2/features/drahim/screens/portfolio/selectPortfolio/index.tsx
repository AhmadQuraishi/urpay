import React, { memo } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import ScreenWithListView from '../../../../../components/templates/screens/screenWithListView';
import View from '../../../../../components/atoms/view';
import Card from '../../../../../components/atoms/card';
import Title from '../../../../../components/atoms/title';
import Text from '../../../../../components/atoms/text';
import Icon from '../../../../../components/atoms/media/icon';
import Divider from '../../../../../components/atoms/divider';
import { DIVIDER_TYPES } from '../../../../../components/atoms/divider/constants';
import languageUtil from 'urpay/utils/languageUtil';
import Badge from 'src/v2/features/drahim/components/badge';
import useSelectPortfolioController, { RISK_LEVEL_CONFIG, getPortfolioCategoryTags } from './controller';
import styles from './styles';
import type { AccountTypeResource } from '../../../api/drahim.types';

const DrahimSelectPortfolio: React.FC = () => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const { onSelectPortfolio, fetchPortfolios, bestMatchPortfolioId, retryVersion, emptyViewProps } =
    useSelectPortfolioController();

  const renderItem = (portfolio: AccountTypeResource) => {
    const isSelected = !!portfolio.id && portfolio.id === bestMatchPortfolioId;
    const riskConfig = RISK_LEVEL_CONFIG[portfolio.riskLevel ?? ''] ?? RISK_LEVEL_CONFIG.BALANCED;
    const name = languageUtil.translate({ en: portfolio.name?.en, ar: portfolio.name?.ar });
    const categoryTags = getPortfolioCategoryTags(portfolio);
    return (
      <Card
        style={[viewStyle.card, isSelected && viewStyle.cardSelected]}
        onPress={() => onSelectPortfolio(portfolio)}
      >
        <Badge
          label={{ key: riskConfig.labelKey }}
          iconName={riskConfig.iconName}
          backgroundColor={AppStylesV2[riskConfig.backgroundKey]}
          contentColor={AppStylesV2[riskConfig.contentKey]}
        />

        <View style={viewStyle.titleRow}>
          <Title label={name} textSize="XL" weight="medium" />
          <Icon name="RightArrow" width={20} height={20} fill={AppStylesV2.content_action} />
        </View>

        <View style={viewStyle.returnsRow}>
          <Text label={{key:"neopWallet&Vas.SelectPortf.Label"}} textSize="S" color={AppStylesV2.content_paragraph} />
          <View style={viewStyle.trend}>
            <Icon name="upProfit" width={15} height={9} />
            <Text label={`${portfolio.averageAnnualReturn}%`} textSize="S" weight="medium" color={AppStylesV2.content_positive} />
          </View>
        </View>

        <Divider type={DIVIDER_TYPES.CELL_DIVIDER} />

        <View style={viewStyle.tagsRow}>
          {categoryTags.map((tag) => (
            <Badge
              key={tag.assetClassId ?? tag.id}
              label={tag.category}
              iconName={tag.iconName}
              backgroundColor={tag.colorHex ?? AppStylesV2.neutrals_1000}
              contentColor={AppStylesV2.content_inverted}
            />
          ))}
        </View>
      </Card>
    );
  };

  return (
    <ScreenWithListView<AccountTypeResource>
      headerProps={{
        closeIndicator: 'POP',
        headerLabel: {key:"neopWallet&Vas.SelectPortf.Header"},
      }}
      fetchData={fetchPortfolios}
      renderItem={renderItem}
      emptyViewProps={emptyViewProps}
      refreshable
      version={String(retryVersion)}
    />
  );
};

export default memo(DrahimSelectPortfolio);
