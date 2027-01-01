import languageUtil from 'src/util/languageUtil';
import {Pressable, StyleSheet} from 'react-native';
import * as React from 'react';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'src/util';
import i18n from 'src/i18next/i18n';
import Icon from 'src/v2/components/atoms/media/icon';

type Props = {
  onPress?: () => void;
  withBG?: boolean;
  scale?: number;
};

export const PremiumWithLogo: React.FC<Props> = (props) => {
  const {AppStylesV2} = useTheme();

  const {withBG, onPress} = props;

  return (
    <Pressable
      onPress={onPress}
      disabled={typeof onPress !== 'function'}
      style={[
        styles.container,
        withBG && {
          backgroundColor: AppStylesV2.light + '19',
        },
      ]}>
      <Icon height={24} width={20} name={'PremiumLogo'} />
      <Icon
        fill={AppStylesV2.content_inverted}
        {...languageUtil.GetVariableTranslation({
          en: {width: 64, height: 10, name: 'PremiumEn'},
          ar: {width: 55, height: 10, name: 'PremiumAr'},
        })}
        style={{
          right: Util.Functions.IsIOS() || i18n.language == 'en' ? 0 : 10,
        }}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: 3,
    marginTop: 4,
    borderRadius: 8,
    paddingRight: 8,
    alignSelf: 'flex-start',
  },
});
