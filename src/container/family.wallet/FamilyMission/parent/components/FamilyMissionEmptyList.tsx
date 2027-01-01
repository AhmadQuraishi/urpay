import getTestId from 'urpay/utils/getTestId';
import {FC} from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import IconsV2 from '../../../../../components/IconsV2';
import Text from '../../../../../components/TextV2';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  selectedTab: number;
};
export const FamilyMissionEmptyList: FC<Props> = ({selectedTab}) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  return (
    <View
      {...getTestId('View.db6e7bdc-48a0-4790-aec6-e289f60eab96')}
      style={styles.container}>
      <IconsV2
        {...getTestId('IconsV2.14bdea32-80c3-44e2-951f-6d292ccc655c')}
        name="FamilyMissionEmptyList"
        width={120}
        height={120}
      />
      <Text
        {...getTestId('Text.1f68bd24-71f6-41eb-b9e1-3b8c5a8486cd')}
        color={AppStylesV2.content_paragraph}
        size="24"
        weight="regular"
        style={{marginTop: 20}}
        align={'center'}>
        {t(selectedTab ? 'FW.MissionsClosed.Title' : 'FW.MissionList.Title1')}
      </Text>
      <Text
        {...getTestId('Text.54c6f13e-db98-4375-96b0-528f914f3f61')}
        color={AppStylesV2.content_paragraph}
        size="14"
        weight="light"
        style={{marginTop: 5}}
        align={'center'}>
        {t(selectedTab ? 'FW.MissionsClosed.Des' : 'FW.MissionList.Des1')}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    marginTop: 100,
  },
});
