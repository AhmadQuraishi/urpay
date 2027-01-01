import {t} from 'i18next';
import { memo } from 'react';
import {StyleSheet, View} from 'react-native';
import Button from 'src/components/ButtonV2';
import Text from 'src/components/TextV2/TextV2';
import {useStyle} from 'src/Theme/useStyle';


type Props = {
    title?: string;
    viewAll?: () => void;
  };

const SectionHeader = (props : Props) => {
  const style = useStyle(styles);
  return (
    <View style={style.container}>
      {props.title && (
        <Text size={24} weight="regular" style={style.sectionTitle}>
          {props.title}
        </Text>
      )}

      {props.viewAll && (
        <Button
          action={props.viewAll}
          type="secondary"
          cornerRadius={8}
          label={t('Home.ActionButton')}
          fontStyle={{fontSize: 12}}
          size={'medium'}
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

export default  memo(SectionHeader);
