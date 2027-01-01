import React, {useCallback, useMemo} from 'react';
import {useNavigation} from '@react-navigation/native';
import View from 'src/v2/components/atoms/view';
import Icon from 'src/v2/components/atoms/media/icon';
import Title from 'src/v2/components/atoms/title';
import SubTitle from 'src/v2/components/atoms/subTitle';
import Screen from 'src/v2/components/templates/screens/screen';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useStyle} from 'src/Theme/useStyle';
import styles from '../styles';

interface IErrorViewProps {
  /** Either a translation key or an already-resolved message from the API. */
  error: string;
}

const ErrorView: React.FC<IErrorViewProps> = ({error}) => {
  const viewStyle = useStyle(styles);
  const navigation = useNavigation();

  // The renewal is a dead end once it fails, so both exits drop the user back
  // on the dashboard rather than into the screen that launched the flow.
  const goToDashboard = useCallback(() => {
    navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD as never);
  }, [navigation]);

  const footerProps = useMemo(
    () => ({
      primaryButton: {
        label: {key: 'general.done'},
        onPress: goToDashboard,
      },
    }),
    [goToDashboard]
  );

  // DISMISS drops the back arrow and shows the standard v2 "Cancel" action.
  const headerProps = useMemo(
    () => ({closeIndicator: 'DISMISS' as const, onDismiss: goToDashboard}),
    [goToDashboard]
  );

  return (
    <Screen headerProps={headerProps} footerProps={footerProps}>
      <View style={viewStyle.errorContent}>
        <Icon name="errorSVG" width={180} height={180} />
        <Title
          label={{key: 'profile.sorry'}}
          align="center"
          style={viewStyle.errorTitle}
        />
        <SubTitle
          label={{key: error}}
          align="center"
          style={viewStyle.errorMessage}
        />
      </View>
    </Screen>
  );
};

export default React.memo(ErrorView);
