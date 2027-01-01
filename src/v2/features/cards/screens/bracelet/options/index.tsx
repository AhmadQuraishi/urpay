import React, {useCallback} from 'react';
import Screen from 'src/v2/components/templates/screens/screen';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import style from './styles';
import useController from './controller';
import Card from 'src/v2/components/atoms/card';
import FastImage from 'react-native-fast-image';
import {ScrollView} from 'react-native-gesture-handler';
import {View} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import Text from 'src/v2/components/atoms/text';

interface ICardIssuanceOptionsProps {}

const BraceletIssuanceOptions: React.FC<ICardIssuanceOptionsProps> = ({}) => {
  const {
    options,
    width,
    onScrollEnd,
    scrollToIndex,
    onSelectColor,
    onLinkBracelet,
    activeIndex,
    scrollRef,
  } = useController();

  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();

  const braceletStyle = useCallback(
    (active: boolean, item: any) => [
      styles.circle,
      active ? styles.active : styles.inactive,
      {backgroundColor: item.colors?.default},
    ],
    [styles]
  );

  return (
    <Screen
      headerProps={{
        headerLabel: {key: 'urpayBracelet.Header'},
        closeIndicator: 'POP',
      }}
      footerProps={{
        horizontal: true,
        primaryButton: {
          label: {key: 'General.Next'},
          onPress: onSelectColor,
        },
        secondaryButton: {
          label: {key: 'LinkBracelet.Button'},
          onPress: onLinkBracelet,
        },
      }}>
      <Card style={[styles.topCard, {width}]}>
        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          style={{width}}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.list}
          onMomentumScrollEnd={onScrollEnd}>
          {options.map((item, index) => (
            <View key={index} style={[styles.option, {width}]}>
              <FastImage
                resizeMode={'cover'}
                source={{uri: item.image}}
                style={styles.image}
              />
            </View>
          ))}
        </ScrollView>
      </Card>
      <Card style={styles.bottomCard}>
        <Text
          label={{key: 'neopC&P.Color.Section'}}
          color={AppStylesV2.content_heading}
          weight={'medium'}
          textSize={'M'}
        />
        <View style={styles.indicator}>
          {options.map((item, i) => {
            const active = i === activeIndex;
            return (
              <View style={styles.selector} key={i}>
                <TouchableOpacity
                  onPress={() => scrollToIndex(i)}
                  activeOpacity={0.7}>
                  <View style={braceletStyle(active, item)} />
                </TouchableOpacity>
              </View>
            );
          })}
        </View>
      </Card>
    </Screen>
  );
};

export default React.memo(BraceletIssuanceOptions);
