import React, {useEffect} from 'react';
import View from 'src/v2/components/atoms/view';
import Lottie from 'src/v2/components/atoms/media/lottie';
import Title from 'src/v2/components/atoms/title';
import Screen from 'src/v2/components/templates/screens/screen';
import {useStyle} from 'src/Theme/useStyle';
import styles from '../styles';

interface ILoadingViewProps {
  /** Fires once on mount — this is what kicks off the renewal request. */
  onMount: () => void | Promise<void>;
}

const LoadingView: React.FC<ILoadingViewProps> = ({onMount}) => {
  const viewStyle = useStyle(styles);

  useEffect(() => {
    (async () => {
      try {
        await onMount();
      } catch (e) {
        console.error('Error in onMount:', e);
      }
    })();
  }, []);

  return (
    <Screen>
      <View style={viewStyle.centeredContent}>
        <Lottie name="UrpayLoading" style={viewStyle.lottie} />
        <Title
          label={{key: 'LoginReg.DateUpdate.Title'}}
          align="center"
          style={viewStyle.loadingTitle}
        />
      </View>
    </Screen>
  );
};

export default React.memo(LoadingView);
