import React, {memo, useMemo} from 'react';

import Avatar from 'src/v2/components/atoms/avatar';
import CellView from 'src/v2/components/molecules/cellView';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

import {style} from './styles';

type AbsherConsentFlowProps = {
  onInstallPress: () => void;
};

const AbsherConsentFlow = ({onInstallPress}: AbsherConsentFlowProps) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);

  const steps = useMemo(
    () => [
      {
        id: 'absher-intro',
        avatar: {
          iconName: 'Absher',
          size: 'medium',
          resizeMode: 'contain',
          backgroundColor: AppStylesV2.eid_solid_white,
          withBorder: true,
          borderColor: AppStylesV2.border_default,
        },
        title: {key: 'neopRegistration.AbsherC.Label1'},
        subtitle: {key: 'neopRegistration.AbsherC.Description1'},
      },
      {
        id: 'absher-install',
        avatar: {
          text: '1',
          textColor: AppStylesV2.content_paragraph,
          size: 'small',
          backgroundColor: AppStylesV2.background_default,
        },
        title: {key: 'neopRegistration.AbsherC.Label2'},
        button: {
          id: 'absher-install-button',
          type: 'secondary_default',
          label: {key: 'Install.Button'},
          onPress: onInstallPress,
        },
      },
      {
        id: 'absher-step-2',
        avatar: {
          text: '2',
          textColor: AppStylesV2.content_paragraph,
          size: 'small',
          backgroundColor: AppStylesV2.background_default,
        },
        title: {key: 'neopRegistration.AbsherC.Label3'},
      },
      {
        id: 'absher-step-3',
        avatar: {
          text: '3',
          textColor: AppStylesV2.content_paragraph,
          size: 'small',
          backgroundColor: AppStylesV2.background_default,
        },
        title: {key: 'neopRegistration.AbsherC.Label4'},
      },
    ],
    [AppStylesV2, onInstallPress]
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

      {steps.map((step) => (
        <CellView key={step.id} id={step.id} {...step} />
      ))}
    </>
  );
};

export default memo(AbsherConsentFlow);
