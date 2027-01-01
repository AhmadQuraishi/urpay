import React from 'react';
import Screen from 'src/v2/components/templates/screens/screen';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {PremiumStackParamList} from 'src/v2/features/premium/routes/types';
import CarouselWithIndicator from 'src/v2/features/marketplace/components/carouselWithIndicator';
import {Util} from 'src/util';
import {getScreenHight, getScreenWidth} from 'src/util/dimensionsUtil';
import {useTheme} from 'src/Theme/useTheme';
import {useCallback, useMemo} from 'react';
import {View} from 'react-native';
import Text from 'src/v2/components/atoms/text';
import {PremiumConfigV2T} from 'src/util/types.remote-config';
import {PremiumWithLogo} from 'src/v2/features/premium/components/premiumWithLogo';
import {useOnboardingController} from 'src/v2/features/premium/screens/onboarding/useController';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import Image from 'src/v2/components/atoms/media/image';

type Props = NativeStackScreenProps<PremiumStackParamList, 'PremiumOnboarding'>;

const PremiumOnboarding: React.FC<Props> = () => {
  const {AppStylesV2} = useTheme();
  const viewStyle = useStyle(styles);

  const {ITEM_WIDTH, start, end} = useMemo(() => {
    return {
      ITEM_WIDTH:
        Util.Functions.GetDeviceDimensions().width -
        AppStylesV2.page_padding * 2,
      start: 0,
      end: AppStylesV2.page_padding * 2,
    };
  }, [AppStylesV2.page_padding]);

  const {onGoPremium, onboarding, onViewBenefits} = useOnboardingController();

  const renderComponent = useCallback(
    ({item}: {item: PremiumConfigV2T['onboarding']['0']}) => {
      return (
        <View
          style={viewStyle.container}>
          <Image
            name={item.lottieUri ? {uri:item.lottieUri} : item.imageUri}
            sourceType={item.lottieUri  ? 'json': 'image'}
            resizeMode={'contain'}
            style={{
              width: getScreenWidth(74),
              height: getScreenHight(40),
            }}
          />
          <Text
            align={'center'}
            label={{key: item.title}}
            textSize={'M'}
            weight={'medium'}
            color={AppStylesV2.content_inverted}
          />
          <Text
            align={'center'}
            label={{key: item.description}}
            textSize={'S'}
            weight={'medium'}
            color={AppStylesV2.content_disabled}
          />
        </View>
      );
    },
    [AppStylesV2]
  );

  const rightComponent = useMemo(() => {
    return <PremiumWithLogo withBG onPress={() => {}} />;
  }, []);

  return (
    <Screen
      style={viewStyle.screen}
      headerProps={{
        type: 'action',
        closeIndicator: 'POP',
        rightComponent,
      }}
      footerProps={{
        style: viewStyle.footer,
        horizontal: true,
        primaryButton: {
          label: {key: 'GoPremium.Button'},
          onPress: onGoPremium,
        },
        secondaryButton: {
          label: {key: 'ViewBenefits.Button'},
          onPress: onViewBenefits,
        },
      }}>
      <View style={{flex: 1, paddingBottom: 50}}>
        <CarouselWithIndicator
          data={onboarding}
          renderItem={renderComponent}
          start={start}
          end={end}
          withPagination={true}
          itemWidth={ITEM_WIDTH}
        />
      </View>
    </Screen>
  );
};

export default PremiumOnboarding;
