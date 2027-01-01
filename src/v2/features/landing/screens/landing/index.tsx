import React from 'react';
import {useController} from './useController';
import {styles} from './styles';
import Screen from 'src/v2/components/templates/screens/screen';
import Icon from 'src/v2/components/atoms/media/icon';
import View from 'src/v2/components/atoms/view';
import {useStyle} from 'src/Theme/useStyle';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useTheme} from 'src/Theme/useTheme';
import Text from 'src/v2/components/atoms/text';
import LinearGradient from 'react-native-linear-gradient';
import Button from 'src/v2/components/atoms/button';

const LandingScreen: React.FC = () => {
  const {login, register} = useController();
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);
  const insets = useSafeAreaInsets();

  return (
    <Screen
      style={style.container}
      contentStyle={style.contentContainer}
      headerProps={{type: 'default'}}
      footerProps={{
        style: {paddingBottom: 0},
      }}
      skipScreenPaddingTop>
      <Icon
        name="TopLeftL#revamp"
        width={270}
        height={350}
        style={style.topLeftL}
      />
      <Icon
        name="BottomRightL#revamp"
        width={270}
        height={350}
        style={style.bottomLeft}
      />
      <View style={style.logoContainer}>
        <Icon name={'UrpayLogo'} width={240} height={100} />
        <Text
          label={{key: 'LoginReg.Registration.Slogan.A'}}
          style={style.title}
          textSize="XL"
          color={AppStylesV2.content_inverted}
        />
      </View>
      <LinearGradient
        style={[style.gradient,]}
        colors={[
          AppStylesV2.background_action,
          `${AppStylesV2.background_action}CC`,
          `${AppStylesV2.background_action}CC`,
          `${AppStylesV2.background_action}BF`,
        ]}>

          <View style={[style.buttonContainer, {marginBottom: insets.bottom}]}>
      <Button
        appearance="button_large"
        type="secondary_default"
        label={{key: 'LoginReg.First.SecondaryButton'}}
        onPress={login}
        style={style.loginButton}
      />

      <Button
        appearance="button_large"
        type="primary_default"
        label={{key: 'LoginReg.First.PrimaryButton'}}
        onPress={register}
        style={[style.loginButton]}
      />
          </View>
      </LinearGradient>
    </Screen>
  );
};

export default LandingScreen;
