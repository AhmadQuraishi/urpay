import React, { memo } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import View from '../../../../components/atoms/view';
import Loader from '../../../../components/atoms/loader';
import useLandingController from './controller';
import styles from './styles';

const DrahimLanding: React.FC = () => {
  useLandingController();
  const viewStyle = useStyle(styles);

  return (
    <View style={viewStyle.container}>
      <Loader size="large" />
    </View>
  );
};

export default memo(DrahimLanding);
