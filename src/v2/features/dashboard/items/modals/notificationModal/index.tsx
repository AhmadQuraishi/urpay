import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import { forwardRef, useCallback, useImperativeHandle, useMemo } from 'react';
import useController from './controller';
import { View } from 'react-native';
import ChoiceBar from 'src/v2/components/organisms/choiceBar';
import styles from './styles';

const NotificationModal = forwardRef((props: { onDismiss: () => {} }, ref) => {
  const {
    isOpen,
    loadData,
    canShow,
    show,
    isSelectLang,
    setIsSelectLang,
    enableNotification,
  } = useController();

  useImperativeHandle(ref, () => ({
    loadData: loadData,
    canShow: canShow,
    show: show,
  }));

  const chipsList = useMemo(
    () => [
      {
        label: { key: 'Arabic.Language' },
        payload: { language: 'ar' },
      },
      {
        label: { key: 'English.Language' },
        payload: { language: 'en' },
      },
    ],
    []
  );

  const onChangeLanguage = useCallback(({ language }) => {
    setIsSelectLang(language);
  }, []);

  return (
    <InfoModal
      sheetSize="S"
      isOpen={isOpen}
      icon={{ name: 'RevampBell' }}
      titleLabel={{ key: 'neopDashboard.Language.Title' }}
      messageLabel={{ key: 'neopDashboard.Language.Description' }}
      onClose={props.onDismiss}
      primaryButton={{
        label: { key: 'Save.Button' },
        action: enableNotification,
        type: 'primary_default',
      }}
    >
      <View style={styles.container}>
        <ChoiceBar
          onPress={onChangeLanguage}
          initialIndex={1}
          chipsList={chipsList}
        />
      </View>
    </InfoModal>
  );
});

export default NotificationModal;
