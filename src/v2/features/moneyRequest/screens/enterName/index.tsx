import React, {useRef, useEffect, useMemo} from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import InputField from 'src/v2/components/atoms/inputField';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';
import {useTranslation} from 'react-i18next';
import useController from './useController';

const EnterNameScreen: React.FC = () => {
  const {t} = useTranslation();
  const inputRef = useRef<any>(null);
  const {contactName, handleNameChange, handleSubmit, loading} =
    useController();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      headerLabel: {key: 'neopRemit.ToTran.Title2'},
      subTitleLabel: {key: 'neopRemit.ToTran.Des2'},
      closeIndicator: 'POP',
    }),
    []
  );

  const footerProps: IScreenFooterProps = useMemo(
    () => ({
      primaryButton: {
        label: {key: 'Add.Button'},
        onPress: handleSubmit,
        disabled: !contactName?.trim() || contactName.trim().length === 0,
        loading,
      },
    }),
    [handleSubmit, contactName, loading]
  );

  return (
    <ScreenWithScroll headerProps={headerProps} footerProps={footerProps}>
      <InputField
        ref={inputRef}
        placeholder={t('QattaN.ContactName.Title')}
        value={contactName}
        onTextChange={handleNameChange}
      />
    </ScreenWithScroll>
  );
};

export default React.memo(EnterNameScreen);
