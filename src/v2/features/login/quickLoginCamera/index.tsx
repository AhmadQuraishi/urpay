import React from 'react';
import {View} from 'react-native';
import {useFocusEffect} from '@react-navigation/native';

// Hooks
import {useController} from './useController';
import {useStyle} from 'src/Theme/useStyle';
import {styles} from './styles';
import Screen from 'src/v2/components/templates/screens/screen';
import Loader from 'src/v2/components/atoms/loader';

const QuickLoginCamera: React.FC = () => {
  // Controller
  const {submitting, navigationProcess, onFocusEffect} = useController();
  const viewStyle = useStyle(styles);

  // Effects
  useFocusEffect(onFocusEffect);

  return (
    <Screen>
      {submitting ||
        (navigationProcess && (
          <View style={viewStyle.loaderContainer}>
            <Loader />
          </View>
        ))}
    </Screen>
  );
};

export default QuickLoginCamera;
