import {View, StyleSheet} from 'react-native';
import {EmptyView} from 'src/components/emptyView';
import {useTranslation} from 'react-i18next';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';

const ContactListEmptyComponent = ({search = ''}) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();

  const icon = search.length > 0 ? 'Search' : 'ContactIconV2';
  const title =
    search.length > 0 ? t('W2W.NoCon.Title1') : t('W2W.AllCon.Title1');
  const description =
    search.length > 0 ? t('W2W.NoCon.Des1') : t('W2W.AllCon.Des1');

  return (
    <View
      {...getTestId('View.a123b33b-ae7f-4d48-bfa9-be05cd285351')}
      style={styles.containerStyles}>
      <EmptyView
        {...getTestId('EmptyView.45649dfe-1080-4284-aeae-5a683c9f460c')}
        icon={{
          name: icon,
          withBackground: true,
          iconSize: 56,
          fill: AppStylesV2.content_paragraph,
        }}
        title={title}
        description={description}
        containerStyle={styles.emptyViewContainerStyles}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  containerStyles: {
    height: '100%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyViewContainerStyles: {flex: 1, padding: 30, marginTop: 35},
});

export default ContactListEmptyComponent;
