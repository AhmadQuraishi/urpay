//@flow
import * as React from 'react';
import {StyleSheet} from 'react-native';
import FastImage from 'react-native-fast-image';
import {LanguageT} from 'urpay/utils/types.remote-config';
import getTestId from 'urpay/utils/getTestId';
import InputField from '../../../components/InputFieldsV2/textInput';
import {useTranslation} from 'react-i18next';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  language: LanguageT,
};
const SelectedLanguageView = (props: Props) => {
  const styles = useStyle(style);
  const {t} = useTranslation();

  return (
    <InputField
      name="languages"
      {...getTestId('InputField.9f6acb33-f0a4-4a4e-b499-978aa805bbd7')}
      //options={Util.Constants.RELATION_SHIP_LIST}
      style={{marginTop: 12}}
      inputFieldStyle={{marginLeft: 14}}
      disabled={true}
      label={t('Notification.App.Label')}
      value={props.language?.name}
      labelAsPlaceHolder={false}
      childStyle={{marginTop: 2}}>
      <FastImage
        source={{uri: props.language?.iconUrl}}
        style={styles.icon}
        resizeMode={'cover'}
      />
    </InputField>
  );
};

export default React.memo(SelectedLanguageView);

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      // flex: 1,
      height: 64,
      backgroundColor: AppStylesV2.opacity_grey,
      flexDirection: 'column',
      alignItems: 'center',
      paddingHorizontal: 16,
      marginBottom: 24,
      borderRadius: AppStylesV2.border_radius,
      borderColor: AppStylesV2.border_radius_sharp,
      overflow: 'hidden',
    },
    content: {
      flex: 1,
      height: 64,

      flexDirection: 'row',
      alignItems: 'center',
    },
    icon: {
      width: 24,
      height: 24,
    },
    label: {
      flex: 1,
      marginStart: 8,
    },
  });
