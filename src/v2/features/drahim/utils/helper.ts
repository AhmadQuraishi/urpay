import languageUtil from 'urpay/utils/languageUtil';
import type { AccountTypeResource, PortfolioWeightResource } from '../api/drahim.types';

export const ASSET_CLASS_ICONS: Record<string, string> = {
  SAUDI_STOCKS: 'saudiStocks',
  INTERNATIONAL_STOCKS: 'internationalStocks',
  BONDS: 'bonds',
  MIXED: 'mixed',
  COMMODITIES: 'commodities',
  MONEY_MARKET_FUNDS: 'moneyMarketFunds',
};

export const RISK_LEVEL_CONFIG: Record<string, { labelKey: string; iconName?: string; backgroundKey: string; contentKey: string }> = {
  VERY_LOW: { labelKey: 'LowRisk.Tag', backgroundKey: 'background_light_positive', contentKey: 'content_positive' },
  CONSERVATIVE: { labelKey: 'LowRisk.Tag', backgroundKey: 'background_light_positive', contentKey: 'content_positive' },
  BALANCED: { labelKey: 'MediumRisk.Tag', backgroundKey: 'background_light_warning', contentKey: 'content_warning' },
  AGGRESSIVE: { labelKey: 'HightRisk.Tag', backgroundKey: 'background_light_negative', contentKey: 'content_negative' },
  VERY_HIGH: { labelKey: 'HightRisk.Tag', backgroundKey: 'background_light_negative', contentKey: 'content_negative' },
};

export type PortfolioWeightItem = {
  id: string;
  assetClassId?: string;
  name: string;
  category: string;
  percentage: string;
  colorHex?: string;
  iconName?: string;
};

export const sortOptionsByLabel = <T extends { label: string }>(options: T[]): T[] =>
  [...options].sort((a, b) => a.label.localeCompare(b.label));

export const safeJsonParse = <T>(json: string | undefined, fallback: T = {} as T): T => {
  if (!json) return fallback;

  try {
    const parsed = JSON.parse(json);
    if (parsed === null || parsed === undefined) return fallback;
    if (Array.isArray(fallback) !== Array.isArray(parsed)) return fallback;
    return parsed;
  } catch {
    return fallback;
  }
};

const parsePortfolioWeights = (portfolio?: AccountTypeResource): PortfolioWeightResource[] =>
  safeJsonParse(portfolio?.weights, []);

export const getPortfolioWeightItems = (portfolio?: AccountTypeResource): PortfolioWeightItem[] => {
  const weights = parsePortfolioWeights(portfolio);

  return (
    weights?.map?.((weight, index) => {
      const assetClass = weight.symbol?.asset_class;
      return {
        id: weight.symbol?.id ?? String(index),
        assetClassId: assetClass?.id,
        name: languageUtil.translate({ en: weight.symbol?.label?.en, ar: weight.symbol?.label?.ar }),
        category: languageUtil.translate({ en: assetClass?.label?.en, ar: assetClass?.label?.ar }),
        percentage: `${Math.round((weight.percent ?? 0) * 100)}%`,
        colorHex: assetClass?.color_hex,
        iconName: assetClass?.id ? ASSET_CLASS_ICONS[assetClass.id] : undefined,
      };
    }) ?? []
  );
};
