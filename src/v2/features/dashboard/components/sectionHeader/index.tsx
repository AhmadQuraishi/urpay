import {t} from 'i18next';
import {memo} from 'react';
import {StyleSheet, View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import Button from 'src/v2/components/atoms/button';
import Header from 'src/v2/components/atoms/header';

type Props = {
  title?: string;
  viewAll?: () => void;
};

const SectionHeader = (props: Props) => {
  const style = useStyle(styles);
  return (
    <View style={style.container}>
      {props.title && (
        <Header
          label={{key: props.title}}
          headerStyle="CARD"
          style={style.sectionTitle}
        />
      )}

      {props.viewAll && (
        <Button
          type="secondary_default"
          onPress={props.viewAll}
          label={t('Home.ActionButton')}
          style={style.sectionButton}
        />
      )}
    </View>
  );
};

const styles = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginHorizontal: 15,
    },
    sectionTitle: {
      color: AppStylesV2.content_heading,
    },
    sectionButton: {height: 34, padding: 10},
  });

export default memo(SectionHeader);
