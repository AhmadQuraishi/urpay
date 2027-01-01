import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const styles = (AppStylesV2 ) => {
  const insets = useSafeAreaInsets();
    return StyleSheet.create({
        container: {
            backgroundColor: AppStylesV2.background_light,
            paddingBottom:insets.bottom+AppStylesV2.page_padding,
        },
        navigationContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-around',
            position: 'relative',
            paddingHorizontal: 24,
        },
        

    });
};

export default styles;