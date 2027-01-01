import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View, TouchableOpacity, StyleSheet, Dimensions} from 'react-native';
import Icons from '../../components/Icons';
import ImageViewer from '../../components/ImageView';
import {useNavigation} from '@react-navigation/native';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {useDispatch} from 'react-redux';
import {useTheme} from 'src/Theme/useTheme';

const ProofViewModal = (props) => {
  const {AppStylesV2} = useTheme();

  const dispatch = useDispatch();
  const navigation = useNavigation();
  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  });
  return (
    <View
      {...getTestId('View.3dd1089c-9906-4ad6-a6e3-7c7bf4d6680e')}
      style={styles.container}>
      <View
        {...getTestId('View.75c5eba2-51dc-4a98-b51d-ff89079f6059')}
        style={styles.image}>
        <ImageViewer
          {...getTestId('ImageViewer.6db5a52c-df93-4a1d-a95e-e789aa1aeeee')}
          imageUrl={`data:image/png;base64,${props?.route?.params?.imageUrl}`}
          style={styles.image}
        />
      </View>

      <TouchableOpacity
        {...getTestId('TouchableOpacity.2eb100d3-fb2a-4db1-80e3-6068a083a0ed')}
        style={styles.closeButton}
        onPress={() => navigation.goBack()}>
        <Icons
          {...getTestId('Icons.86f4cc84-fcda-4ced-9e85-7e8bcde7714a')}
          name={'Cancel'}
          width={18}
          height={18}
          fill={AppStylesV2.secondary_yellow}
        />
      </TouchableOpacity>
    </View>
  );
};

export default ProofViewModal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    height: '100%',
    width: '100%',
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
    left: 0,
  },
  closeButton: {
    position: 'absolute',
    top: Dimensions.get('screen').height * 0.05,
    left: Dimensions.get('screen').height * 0.025,
    elevation: 2,
  },
});
