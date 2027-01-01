import React, { useMemo } from 'react';

import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import Image from 'src/v2/components/atoms/media/image';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import type { IScreenFooterProps } from 'src/v2/components/molecules/screenFooter';
import type { IScreenHeaderProps } from 'src/v2/components/molecules/screenHeader';
import Screen from 'src/v2/components/templates/screens/screen';

import useController from './controller';
import styles from './styles';

const UpdateIdScreen: React.FC = () => {
  const { isIdValid, expiryDate, startIdUpdate } = useController();
  const { AppStylesV2 } = useTheme();
  const viewStyle = useStyle(styles);

  const headerProps = useMemo<IScreenHeaderProps>(
    () => ({
      headerLabel: { key: 'neopProfile&Settings.UpId.Header' },
      closeIndicator: 'POP',
    }),
    []
  );

  const titleLabel = useMemo(
    () => ({
      key: isIdValid
        ? 'neopProfile&Settings.ExpID.Title'
        : 'neopProfile&Settings.UpId.Title',
    }),
    [isIdValid]
  );

  const descriptionLabel = useMemo(() => {
    if (!isIdValid) {
      return { key: 'neopProfile&Settings.UpId.Description' };
    }

    return {
      key: 'neopProfile&Settings.ExpID.Description',
      interpolationMap: { date: expiryDate },
    };
  }, [isIdValid, expiryDate]);

  const footerProps = useMemo<IScreenFooterProps>(
    () => ({
      primaryButton: {
        label: { key: 'Update.Button' },
        onPress: startIdUpdate,
        disabled: isIdValid,
      },
    }),
    [isIdValid, startIdUpdate]
  );

  return (
    <Screen headerProps={headerProps} footerProps={footerProps}>
      <View style={viewStyle.content}>
        <View style={viewStyle.illustration}>
          <Image
            name={isIdValid ? 'ThumbsUp' : 'updateIdIllustration'}
            width={256}
            height={256}
            resizeMode="contain"
          />
        </View>
        <View style={viewStyle.message}>
          <Text
            label={titleLabel}
            textSize="XXL"
            weight="bold"
            align="center"
            color={AppStylesV2.content_heading}
          />
          <Text
            label={descriptionLabel}
            textSize="M"
            align="center"
            color={AppStylesV2.content_paragraph}
            style={viewStyle.description}
          />
        </View>
      </View>
    </Screen>
  );
};

export default React.memo(UpdateIdScreen);
