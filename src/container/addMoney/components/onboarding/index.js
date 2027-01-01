// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {memo, useEffect, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Animated, I18nManager, TouchableOpacity, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Screen from 'src/features/sadad/components/screen';

import {TextV2} from 'urpay/components';

import ButtonV2 from 'src/components/ButtonV2';
import Icon from 'src/components/Icons';
import languageUtil from 'src/util/languageUtil';

import style from './styles';
import Images from 'src/components/images';
import FastImage from 'react-native-fast-image';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

export type OnboardingItemT = {
  title: string,
  backgroundColor: string,
  imageAr: string,
  imageEn: string,
  backPressed:?number
};

type Props = {
  header?: string,
  headerText?: string,
  onDone?: () => any,
  tutorialData: Array<OnboardingItemT>,
  arrowColor?: string,
};

function Onboarding(props: Props): React.Node {
  const [activeTab, setActiveTab] = useState(0);

  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  const {t} = useTranslation();

  const {bottom = 0} = useSafeAreaInsets();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const {tutorialData, header} = props;
  const focusedTab = tutorialData[activeTab];
  const imageName = languageUtil.GetVariableTranslation({
    en: focusedTab?.imageEn,
    ar: focusedTab?.imageAr,
  });
  const isNetworkImage =
    typeof imageName === 'string' &&
    (imageName.startsWith('http://') || imageName.startsWith('https://'));

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
    if (props?.setActiveStep) {
      props?.setActiveStep(activeTab);
    }
  }, [activeTab]);

  useEffect(() => {
    if (props?.backPressed && props?.backPressed != 0) {
      setActiveTab((prev) => prev - 1);
    }
  }, [props?.backPressed]);

  const onPressBottom = async () => {
    if (activeTab === tutorialData.length - 1) {
      if (typeof props.onDone === 'function') {
        props.onDone();
      }
    } else {
      fadeAnim.setValue(0);
      setActiveTab((prev) => prev + 1);
    }
  };

  const onBackPress = () => {
    setActiveTab((prev) => prev - 1);
  };

  return (
    <Screen
      withHeaderRightIcon
      withHeaderLeftIcon={activeTab > 0}
      onBackPress={onBackPress}
      onCrossPress={props.onDone}
      headerText={props.headerText}>
      <View {...getTestId('View.ZTcyZTE2M2QtZjJh')} style={styles.topContainer}>
        <TextV2
          {...getTestId('TextV2.NTM3MTg3ZGMtZGYy')}
          size={25}
          align={'center'}
          style={styles.header}>
          {header}
        </TextV2>
        <Animated.View
          {...getTestId('Animated.View.OWNhODJlMWEtZDRi')}
          style={{
            width: '100%',
            height: '60%',
            opacity: fadeAnim,
          }}>
          {isNetworkImage ? (
            <FastImage
              style={{width: '100%', height: '100%'}}
              source={{uri: imageName}}
              resizeMode={FastImage.resizeMode.contain}
            />
          ) : (
            <Images
              {...getTestId('Images.Y2I2MmQ0NmYtZDBi')}
              style={{width: '100%', height: '100%'}}
              resizeMode={'contain'}
              name={imageName}
            />
          )}
        </Animated.View>
        <View
          {...getTestId('View.OGQ1YzEwOTEtNDRm')}
          style={styles.buttonsContainer}>
          {tutorialData.map((item, index) => {
            const isBefore = index <= activeTab;
            return (
              <>
                <View
                  {...getTestId('View.OTFhMWVlY2UtZWNh')}
                  style={styles.singleView}>
                  <TouchableOpacity
                    {...getTestId('TouchableOpacity.ZDg3MzFmMzctNjdi')}
                    disabled
                    style={[
                      styles.button,
                      {
                        opacity: isBefore ? 1 : 0.2,
                        backgroundColor: isBefore
                          ? item.backgroundColor
                          : AppStylesV2.content_disabled,
                      },
                    ]}>
                    <TextV2
                      {...getTestId('TextV2.ZjJlMDM5NjEtZmNm')}
                      size={15}
                      weight={'bold'}
                      color={
                        isBefore
                          ? AppStylesV2.content_inverted
                          : AppStylesV2.content_heading
                      }>
                      {index + 1}
                    </TextV2>
                  </TouchableOpacity>
                  <TextV2
                    {...getTestId('TextV2.MzViZmRlMzMtMGZh')}
                    size={13}
                    weight={'light'}
                    align={'center'}
                    color={
                      isBefore
                        ? AppStylesV2.content_paragraph
                        : AppStylesV2.content_disabled
                    }
                    style={{marginTop: 5}}>
                    {item.title}
                  </TextV2>
                </View>
                {index < tutorialData.length - 1 && (
                  <View
                    {...getTestId('View.YzhjYjc4ZTMtNDZk')}
                    style={[
                      styles.arrow,
                      {
                        ...(I18nManager.isRTL && {
                          transform: [{rotate: '180deg'}],
                        }),
                      },
                    ]}>
                    <Icon
                      {...getTestId('Icon.ZTE3NjBiOTYtNWQ1')}
                      name={'LessThanIcon'}
                      width={20}
                      height={20}
                      fill={
                        activeTab > index
                          ? props.arrowColor ||AppStylesV2.button_primary
                          : AppStylesV2.content_disabled
                      }
                    />
                  </View>
                )}
              </>
            );
          })}
        </View>
      </View>
      <ButtonV2
        {...getTestId('ButtonV2.MDQ3YWYwMjMtZmFm')}
        label={
          activeTab === tutorialData.length - 1
            ? t('GotIt.Button')
            : t('General.Next')
        }
        action={onPressBottom}
        containerStyle={{marginBottom: bottom || 10}}
      />
    </Screen>
  );
}

export default memo(Onboarding);
