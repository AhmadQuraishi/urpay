import React, {useMemo} from 'react';
import Screen from 'src/v2/components/templates/screens/screen';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Lottie from 'src/v2/components/atoms/media/lottie';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import useController from './controller';

const UpdateNameLoadingScreen: React.FC = () => {
  const viewStyle = useStyle(styles);
  useController();
  const content = useMemo(() => {
    return (
      <View style={viewStyle.container}>
        <Lottie name="UrpayLoading" style={viewStyle.lottie} />
        <Text label={{key: 'LoginReg.DateUpdate.Title'}} textSize="M" />
      </View>
    );
  }, [viewStyle.container, viewStyle.lottie]);

  return (
    <Screen
      headerProps={{
        type: 'action',
      }}
      screenLoader={false}
      disableBottomPadding
      disableHorizontalPadding>
      {content}
    </Screen>
  );
};

export default React.memo(UpdateNameLoadingScreen);
