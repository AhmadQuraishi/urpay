import React, {useMemo} from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import View from 'src/v2/components/atoms/view';
import InputField from 'src/v2/components/atoms/inputField';
import InputFieldHint from 'src/v2/components/atoms/inputFieldHint';
import Text from 'src/v2/components/atoms/text';
import Icon from 'src/v2/components/atoms/media/icon';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import styles from './styles';
import useController from './controller';

const UpdateNameScreen: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const {
    consumerName,
    onUpdate,
    isUpdateDisabled,
    isEligibilityLoading,
  } = useController();

  const headerProps: IScreenHeaderProps = useMemo(() => {
    return {
      headerLabel: {key: 'neopProfile&Settings.UpName.Header'},
      closeIndicator: 'POP',
    };
  }, []);

  const footerProps = useMemo(() => {
    return {
      primaryButton: {
        label: {key: 'general.update'},
        onPress: onUpdate,
        disabled: isUpdateDisabled,
        loading: isEligibilityLoading,
      },
    };
  }, [onUpdate, isUpdateDisabled, isEligibilityLoading]);

  const inputProps = useMemo(() => {
    return {
      placeholder: {key: 'neopProfile&Settings.UpName.Placeholder'},
    };
  }, []);

  return (
    <ScreenWithScroll
      headerProps={headerProps}
      footerProps={footerProps}
      refreshable={false}>
      <View style={viewStyle.container}>
        <View style={viewStyle.inputWrapper}>
          <InputField
            value={consumerName || ''}
            disabled
            {...inputProps}
          />
          <InputFieldHint label={{key: 'neopProfile&Settings.UpName.Hint'}} />
        </View>
        <View style={viewStyle.infoCard}>
          <Icon
            name="CircleInfo"
            width={16}
            height={16}
            fill={AppStylesV2.content_accent}
          />
          <Text
            label={{key: 'neopProfile&Settings.UpName.Hint1'}}
            textSize="S"
            color={AppStylesV2.content_accent}
          />
        </View>
      </View>
    </ScreenWithScroll>
  );
};

export default React.memo(UpdateNameScreen);
