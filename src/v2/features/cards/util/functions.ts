import FastImage from 'react-native-fast-image';

import API from 'src/api';
import { Util } from 'src/util';

import { CardUtils } from './index';
import { CARD_STATUS } from 'src/v2/features/cards/util/constants';
import { CardConfig, CardsConfigT } from 'src/v2/features/cards/types';

export const formatDate = (date) => {
  var d = new Date(date),
    month = '' + (d.getMonth() + 1),
    day = '' + d.getDate(),
    year = d.getFullYear();

  if (month.length < 2) {
    month = '0' + month;
  }
  if (day.length < 2) {
    day = '0' + day;
  }
  let l = [year, month, day].join('-');

  return l;
};

export class Functions {
  Config: CardsConfigT | undefined;
  SPayConfig;

  GetSPayConfig() {
    if (!this.SPayConfig) {
      this.SPayConfig = Util.RemoteConfig.getSPayConfig();
    }
    return this.SPayConfig || {};
  }

  GetAllCardCodes() {
    this.GetCardsConfig();
    return Object.keys(this.Config!);
  }

  CardBackground(
    productCode: string,
    cardStatus?: boolean | string,
    cardDesign?: string
  ): string {
    const images = this.GetCardImages(productCode, cardDesign);
    const keyWithSuffix = `cardUrl${cardDesign}`;
    return images[keyWithSuffix] ? images[keyWithSuffix] : images.cardUrl;
  }

  GetCardStatues(cardStatus, AppStylesV2) {
    if (
      cardStatus === CARD_STATUS.PENDING_ACTIVATION ||
      cardStatus === CARD_STATUS.PENDING_ISSUANCE
    ) {
      return {
        label: { key: 'Cards.MadaDigital.Hint' },
        color: AppStylesV2.content_negative,
        backgroundColor: AppStylesV2.background_light_negative,
      };
    } else if (cardStatus === CARD_STATUS.PREMIUM_DEACTIVATED) {
      return {
        label: { key: 'Deactivated.Status' },
        color: AppStylesV2.content_inverted,
        backgroundColor: AppStylesV2.background_light_negative,
      };
    } else if (cardStatus === CARD_STATUS.PIN_TRIES_EXCEEDED) {
      return {
        label: { key: 'Blocked.Status' },
        color: AppStylesV2.content_negative,
        backgroundColor: AppStylesV2.background_light_negative,
      };
    } else if (cardStatus === CARD_STATUS.TEMPORARY_BLOCK) {
      return {
        label: { key: 'cards.temporaryBlock' },
        color: AppStylesV2.secondary_yellow,
        backgroundColor: AppStylesV2.background_light_negative,
      };
    } else {
      return {
        label: { key: 'cards.activate' },
        color: AppStylesV2.new_color_38,
        backgroundColor: AppStylesV2.background_light_positive,
      };
    }
  }

  GetCardsConfig(): CardsConfigT {
    if (!this.Config) {
      const config = Util.RemoteConfig.getCardsConfigV2() || {};

      this.Config = Object.entries(config).reduce((acu, [key, cur]) => {
        if (
          Util.Functions.IsItemEntitled((cur as CardConfig).pageKey).entitled
        ) {
          acu[key] = cur as CardConfig;
        }
        return acu;
      }, {} as CardsConfigT);
    }
    return this.Config || {};
  }

  /**
   * Card configs are keyed by `${productCode}${cardDesign}` (e.g. `0003STA`),
   * with the plain product code holding the default design (e.g. `0003`).
   */
  GetCardKey(productCode?: string, cardDesign?: string): string {
    return `${productCode || ''}${cardDesign || ''}`;
  }

  /**
   * Resolves the config against the dynamic key first and falls back to the
   * product code when no design specific object is configured.
   */
  GetCardConfig(productCode?: string, cardDesign?: string): CardConfig {
    if (!productCode) {
      return {} as CardConfig;
    }
    const cfg = this.GetCardsConfig();
    const designKey = this.GetCardKey(productCode, cardDesign);

    return cfg[designKey] || cfg[productCode] || ({} as CardConfig);
  }

  GetSupportedCardTypes(
    productCode?: string,
    cardDesign?: string
  ): CardConfig['supportedCardTypes'] {
    return this.GetCardConfig(productCode, cardDesign).supportedCardTypes || [];
  }

  GetCardImages(
    productCode?: string,
    cardDesign?: string
  ): CardConfig['images'] {
    const config = this.GetCardConfig(productCode, cardDesign);
    // Return empty object if card type is not configured
    if (!Object.keys(config).length) {
      console.warn(
        `⚠️ Card '${this.GetCardKey(
          productCode,
          cardDesign
        )}' not found in card config`
      );
      return {} as CardConfig['images'];
    }

    return config.images || {};
  }

  PrefetchImages(urlKeys = [], productCodes) {
    try {
      const toFetch: any = [];
      const forCards = productCodes || this.GetAllCardCodes();
      for (let code of forCards) {
        for (let key of urlKeys) {
          const uri = this.GetCardImages(code)[key];
          uri && toFetch.push({ uri });
        }
      }
      FastImage.preload(toFetch);
    } catch (e: any) {
      console.error({ PrefetchImagesError: e, message: e?.message });
    }
  }

  async EncryptPin(pin) {
    if (!pin) {
      return pin;
    }
    const randomKey = Util.Functions.GenerateRandomKey(16);
    const encryptedData = await Util.Functions.RSAEncryption(
      randomKey.base64Key,
      'cardsEncryption'
    );
    const encryptedPin = Util.Functions.AESEncryption(
      pin,
      randomKey.base64Key,
      false
    );
    API.setHeaderData({ cardEncryption: encryptedData });
    return encryptedPin;
  }

  IsFeatureEnabled(status = '', featureId = '') {
    const CARD_STATUS = CardUtils.Constants.CARD_STATUS;

    switch (String(status)) {
      case CARD_STATUS.NORMAL:
        return (
          [
            'lockCard',
            'viewCardNumber',
            'cancelCard',
            'enableAtmEcom',
            'changePin',
            'cardBenefits',
            'cardRenewal',
            'cardLimits',
            'cardSetting',
            'cardReplacement',
            'cardSubscription',
            'PHYSICAL_CARD',
          ].indexOf(featureId) > -1
        );
      case CARD_STATUS.PIN_TRIES_EXCEEDED:
        return (
          [
            'lockCard',
            'viewCardNumber',
            'cardBenefits',
            'cancelCard',
            'enableAtmEcom',
            'changePin',
            'cardRenewal',
            'cardLimits',
            'cardSetting',
            'PHYSICAL_CARD',
          ].indexOf(featureId) > -1
        );
      case CARD_STATUS.CARD_EXPIRED:
        return (
          [
            'viewCardNumber',
            'cardLimits',
            'cardBenefits',
            'cardRenewal',
          ].indexOf(featureId) > -1
        );
      case CARD_STATUS.LOST:
        return (
          [
            'viewCardNumber',
            'cardLimits',
            'cardBenefits',
            'enableAtmEcom',
            'cardReplacement',
            'cardSetting',
          ].indexOf(featureId) > -1
        );
      case CARD_STATUS.STOLEN:
        return (
          [
            'viewCardNumber',
            'cardLimits',
            'cardBenefits',
            'enableAtmEcom',
            'cardReplacement',
          ].indexOf(featureId) > -1
        );
      case CARD_STATUS.CUSTOMER_CLOSE:
        return ['cardReplacement'].indexOf(featureId) > -1;
      case [CARD_STATUS.BANK_CANCELLED]:
        return [].indexOf(featureId) > -1;
      case CARD_STATUS.FRAUD:
        return (
          [
            'viewCardNumber',
            'cardLimits',
            'cancelCard',
            'cardBenefits',
            'changePin',
            'cardRenewal',
            'cardSetting',
            'PHYSICAL_CARD',
          ].indexOf(featureId) > -1
        );
      case CARD_STATUS.DAMAGED:
        return (
          [
            'viewCardNumber',
            'cancelCard',
            'enableAtmEcom',
            'changePin',
            'cardBenefits',
            'cardRenewal',
            'cardLimits',
            'cardSetting',
            'PHYSICAL_CARD',
          ].indexOf(featureId) > -1
        );
      case CARD_STATUS.PENDING_ISSUANCE:
        return ['cardLimits', 'cardBenefits'].indexOf(featureId) > -1;
      case CARD_STATUS.EXTRACTION_FAILED:
        return [].indexOf(featureId) > -1;
      case CARD_STATUS.PENDING_ACTIVATION:
      case CARD_STATUS.PREMIUM_DEACTIVATED:
        return ['cardBenefits'].indexOf(featureId) > -1;
      case CARD_STATUS.SAFE_BLOCK:
        return (
          [
            'lockCard',
            'viewCardNumber',
            'cardBenefits',
            'cancelCard',
            'cardLimits',
            'changePin',
            'cardSetting',
            'PHYSICAL_CARD',
          ].indexOf(featureId) > -1
        );
      case CARD_STATUS.TEMPORARY_BLOCK:
        return (
          [
            'lockCard',
            'cancelCard',
            'cardBenefits',
            'cardLimits',
            'changePin',
            'PHYSICAL_CARD',
          ].indexOf(featureId) > -1
        );
    }
  }
}
