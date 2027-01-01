import {Field} from 'formik';
import {useTranslation} from 'react-i18next';
import {StyleSheet} from 'react-native';
import InputField from 'src/components/InputFieldsV2/textInput';
import getTestId from 'urpay/utils/getTestId';
import remoteConfig from 'urpay/utils/remoteConfig';

const HelpDescription = () => {
  const {helpAndSupport} = remoteConfig.getGeneralConfig();

  const {t} = useTranslation();
  return (
    <Field
      {...getTestId('Field.cee5c38e-2ba9-4872-8840-0de86db19e1f')}
      name={'description'}
      label={t('Help.Note.Label')}
      component={InputField}
      keyboardType={'default'}
      multiline={true}
      numberOfLines={10}
      minLength={helpAndSupport?.descriptionMinLength ?? 1}
      maxLength={helpAndSupport?.descriptionLength ?? 500}
      showLength={true}
      style={styles.messageInputArea}
      inputFieldStyle={styles.messageInput}
    />
  );
};

export default HelpDescription;

const styles = StyleSheet.create({
  messageInputArea: {
    height: 140,
  },
  messageInput: {
    height: 120,
  },
});
