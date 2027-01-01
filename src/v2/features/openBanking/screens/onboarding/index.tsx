import * as React from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import OnboardingLayout from '../../components/onboardingLayout';
import {useStyle} from 'src/Theme/useStyle';
import {useController} from './controller';
import styles from './styles';

const OnboardingScreen: React.FC = () => {
  const {labels, onBack, onGetStarted} = useController();
  const viewStyle = useStyle(styles);

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {key: 'OB.Onboarding.Header'},
        headerWeight: 'bolder',
        closeIndicator: 'POP',
        onDismiss: onBack,
      }}
      footerProps={{
        primaryButton: {
          label: {key: 'GetStarted.Button'},
          onPress: onGetStarted,
        },
      }}
      style={viewStyle.content}>
      <OnboardingLayout
        illustrationName="ObDashboard#Revamp"
        title={{key: 'OB.Onboarding.Title'}}
        labels={labels}
        bulletVariant="dot"
      />
    </ScreenWithScroll>
  );
};

export default React.memo(OnboardingScreen);
