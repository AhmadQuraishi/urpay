import React, {memo, useMemo} from 'react';
import {View} from 'react-native';

import Avatar from 'src/v2/components/atoms/avatar';
import Card from 'src/v2/components/atoms/card';
import Text from 'src/v2/components/atoms/text';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

import {style} from './styles';

const AbsherVerificationFlow = () => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  const steps: any[] = useMemo(
    () => [
      {
        id: 'absher-verification-source',
        iconName: 'Absher',
        iconProps: {
          iconInCenter: true,
          size: 'medium',
          resizeMode: 'contain',
          backgroundColor: AppStylesV2.eid_solid_white,
          withBorder: true,
          borderColor: AppStylesV2.border_default,
        },
        label: {key: 'neopRegistration.AbsherVer.Label1'},
      },
      {
        id: 'absher-verification-approved',
        iconName: 'mpCheckV2',
        iconProps: {
          iconInCenter: true,
          size: 'medium',
          backgroundColor: AppStylesV2.background_default,
          fill: AppStylesV2.background_positive,
        },
        label: {key: 'neopRegistration.AbsherVer.Label2'},
      },
      {
        id: 'absher-verification-target',
        iconName: 'URPayLogoCircle',
        iconProps: {
          iconInCenter: false,
          size: 'medium',
        },
        label: {key: 'neopRegistration.AbsherVer.Label3'},
      },
    ],
    [AppStylesV2]
  );

  return (
    <>
      <Avatar
        iconInCenter
        iconName="Absher"
        size="xlarge"
        resizeMode="contain"
        backgroundColor={AppStylesV2.eid_solid_white}
        withBorder={false}
        style={styles.heroAvatar}
      />
      <Card style={styles.container}>
        {steps.map((step) => (
          <View key={step.id} style={styles.item}>
            <Avatar iconName={step.iconName} {...step.iconProps} />
            <Text
              align="center"
              label={step.label}
              weight="regular"
              textSize="M"
              color={AppStylesV2.content_body}
              style={styles.label}
            />
          </View>
        ))}
      </Card>
    </>
  );
};

export default memo(AbsherVerificationFlow);
