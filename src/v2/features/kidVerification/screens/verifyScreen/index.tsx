import React, {useMemo} from 'react';
import {View} from 'react-native';
import {styles} from './styles';
import Screen from 'src/v2/components/templates/screens/screen';
import {useStyle} from 'src/Theme/useStyle';
import Icon from 'src/v2/components/atoms/media/icon';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';
import {useController} from './useController';

const VerifyScreen: React.FC = () => {
  const style = useStyle(styles);
  const {onSubmit, isLoading} = useController();

  const footerProps: IScreenFooterProps = useMemo(
    () => ({
      primaryButton: {
        label: {key: 'Verify.Button'},
        onPress: onSubmit,
        loading: isLoading,
      },
    }),
    [onSubmit, isLoading]
  );

  return (
    <Screen
      contentStyle={style.container}
      skipScreenPaddingTop={true}
      footerProps={footerProps}>
      <View style={style.IconContainer}>
        <Icon name={'policyUser'} height={80} width={80} />
      </View>

      <Title
        label={{key: 'neopRegistration.AllSet.Title'}}
        align="center"
      />
      <PageSpace size={8} />
      <SubTitle
        label={{key: 'neopRegistration.AllSet.Description2'}}
        align="center"
      />
    </Screen>
  );
};

export default VerifyScreen;
