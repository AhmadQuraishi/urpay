import React, {useContext, useMemo} from 'react';
import {ScratchCard} from 'rn-scratch-card';
import ViewShot from 'react-native-view-shot';
import {Image as NativeImage} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import Screen from 'src/v2/components/templates/screens/screen';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Icon from 'src/v2/components/atoms/media/icon';
import Image from 'src/v2/components/atoms/media/image';
import Lottie from 'src/v2/components/atoms/media/lottie';
import Button from 'src/v2/components/atoms/button';
import {
  BUTTON_APPEARANCE,
  BUTTON_TYPES,
} from 'src/v2/components/atoms/button/constants';
import HowToGetRewardModal from '../howToGetRewardModal';
import {ScratchGameContext} from '../../context';
import useController from './controller';
import styles from './styles';
import { IScreenHeaderProps } from 'src/v2/components/molecules/screenHeader';

const scratchMaskImage = require('../../../../../../../../assets/ScratchHere.png');

const ScratchNWin: React.FC = () => {
  const context = useContext(ScratchGameContext);
  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();
  const viewStyle = useStyle(styles);
  const values = context?.states?.values;
  const onSuccess = context?.states?.onSuccess;
  const {
    viewShotRef,
    uri,
    onScratch,
    onMaskImageLoaded,
    titleLabel,
    descriptionLabel,
    providerLabel,
    providerIconName,
    voucherLabel,
    isNotVoucher,
    isHowToModalOpen,
    openHowToModal,
    closeHowToModal,
    isRevealed,
  } = useController({values, onSuccess});

  const scratchValue = useMemo(() => {
    if (isNotVoucher) {
      return voucherLabel;
    }

    return `${voucherLabel} ${t('general.sar')}`;
  }, [isNotVoucher, t, voucherLabel]);
  const overlayHints = useMemo(() => Array.from({length: 7}), []);

  const headerProps:IScreenHeaderProps = useMemo(
    () => ({
      closeIndicator: 'BOTH' as const,
      headerLabel: {key: 'InteGame.Scratch.Header'},
    }),
    []
  );

  return (
    <Screen headerProps={headerProps}>
      <View style={viewStyle.container}>
        <View style={viewStyle.topSection}>
          <View style={viewStyle.providerContainer}>
            <Text label={providerLabel} textSize="XS" weight="bold" align="center" />
            {providerIconName && (
              <Image
                name={providerIconName}
                width={20}
                height={20}
                style={viewStyle.providerIcon}
              />
            )}
          </View>

          <View style={viewStyle.titleSection}>
            <Text
              label={titleLabel}
              textSize="XXL"
              weight="light"
              align="center"
              color={AppStylesV2.content_heading}
              style={viewStyle.title}
            />

            <Text
              label={descriptionLabel}
              textSize="XL"
              weight="light"
              align="center"
              color={AppStylesV2.content_paragraph}
            />

            {isRevealed && (
              <Button
                label={{key: 'HowToGet.Button'}}
                iconName="Circleinfo"
                iconFill={AppStylesV2.primary}
                type={BUTTON_TYPES.TEXT_ACTION}
                appearance={BUTTON_APPEARANCE.MEDIUM}
                onPress={openHowToModal}
                style={viewStyle.howToButton}
              />
            )}
          </View>
        </View>

        <View style={viewStyle.scratchCardContainer}>
          <View style={viewStyle.card}>
            <View
              style={
                isRevealed ? viewStyle.giftBoxWrapOpened : viewStyle.giftBoxWrapClosed
              }>
              <Icon
                name={isRevealed ? 'GiftBoxOpened' : 'GiftBoxClosed'}
                width={isRevealed ? 108 : 139}
                height={isRevealed ? 88 : 74}
              />
            </View>

            <View style={viewStyle.headerText}>
              <View style={viewStyle.textWrapper}>
                <View style={viewStyle.headerLine} />
                <Text
                  label={{key: 'Scratch&win.Money.Title1'}}
                  textSize="M"
                  align="center"
                  color={AppStylesV2.content_inverted}
                  style={viewStyle.headerLineSpacer}
                />
                <View style={viewStyle.headerLine} />
              </View>
              <Text
                label={{key: 'InteGame.Scratch.Des2'}}
                textSize="XXL"
                align="center"
                color={AppStylesV2.content_inverted}
              />
            </View>

            <View style={viewStyle.divider}>
              <View style={viewStyle.dividerNotchLeft} />
              <View style={viewStyle.dividerLine} />
              <View style={viewStyle.dividerNotchRight} />
            </View>

            <View style={viewStyle.scratchCard}>
              <View style={viewStyle.scratchText}>
                <Text
                  label={scratchValue}
                  weight="light"
                  numberOfLines={1}
                  textSize="L"
                  align="center"
                  color={AppStylesV2.content_paragraph}
                />
              </View>

              {!isRevealed && (
                <>
                  <ViewShot ref={viewShotRef} style={{display: uri ? 'none' : 'flex'}}>
                    <NativeImage
                      source={scratchMaskImage}
                      resizeMode="cover"
                      style={viewStyle.scratchImage}
                      onLoad={onMaskImageLoaded}
                      onLoadEnd={onMaskImageLoaded}
                    />
                    <View style={viewStyle.scratchOverlayContainer}>
                      {overlayHints.map((_, rowIndex) => (
                        <View key={rowIndex} style={viewStyle.scratchOverlayRow}>
                          {overlayHints.map((__, colIndex) => (
                            <Text
                              key={`${rowIndex}-${colIndex}`}
                              label={{key: 'InteGame.Scratch.ImageHint'}}
                              textSize="XXS"
                              color={AppStylesV2.new_color_2}
                              style={viewStyle.scratchOverlayHint}
                            />
                          ))}
                        </View>
                      ))}
                    </View>
                  </ViewShot>

                  {uri && (
                    <ScratchCard
                      source={{uri}}
                      brushWidth={10}
                      onScratch={onScratch}
                      style={viewStyle.scratchLayer}
                    />
                  )}
                </>
              )}
            </View>
          </View>
        </View>

        {isRevealed && (
          <View pointerEvents="none" style={viewStyle.confettiWrapper}>
            <Lottie name="Confetti" style={viewStyle.confetti} />
          </View>
        )}
      </View>

      <HowToGetRewardModal isOpen={isHowToModalOpen} onClose={closeHowToModal} />
    </Screen>
  );
};

export default React.memo(ScratchNWin);
