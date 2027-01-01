import React, { useMemo, useRef } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import FormBuilder from 'src/v2/components/organisms/formBuilder';
import Button from 'src/v2/components/atoms/button';
import View from 'src/v2/components/atoms/view';
import styles from './styles';
import useController from './controller';
import ContactListSheet, {
  IContactListSheetRef,
} from 'src/v2/components/templates/sheets/contactListSheet';

const TelecomLocalMobile: React.FC = () => {
  const viewStyle = useStyle(styles);
  const contactListSheetRef = useRef<IContactListSheetRef>(null);
  const {
    formConfig,
    formRef,
    isFormValid,
    isSubmitting,
    handleValidityChange,
    handleSubmittingChange,
    handleOpenContacts,
    handleFormSubmit,
    handleNext,
    provider,
    product,
  } = useController(contactListSheetRef);

  const headerProps = useMemo(
    () => ({
      headerLabel: { key: 'neoC&P.MobilyNum.Title1' },
      subTitleLabel: { key: 'neoC&P.MobilyNum.Des1' },
      closeIndicator: 'POP' as const,
    }),
    []
  );

  const footerProps = useMemo(
    () => ({
      primaryButton: {
        label: { key: 'Next.Button' },
        onPress: handleNext,
        loading: isSubmitting,
      },
    }),
    [isFormValid, isSubmitting, handleNext]
  );

  return (
    <ScreenWithScroll
      headerProps={headerProps}
      footerProps={footerProps}
      enableKeyboardAvoidance={true}
    >
      <View style={viewStyle.container}>
        <View style={viewStyle.formContainer}>
          <FormBuilder
            ref={formRef}
            config={formConfig}
            onSubmit={handleFormSubmit}
            onValidityChange={handleValidityChange}
            onSubmittingChange={handleSubmittingChange}
          />
        </View>
        <View style={viewStyle.contactButtonContainer}>
          <Button
            type="tertiary_default"
            iconName="People#revamp"
            label={{ key: 'SelectFromContactList.Button' }}
            onPress={() => handleOpenContacts(null)}
          />
        </View>
      </View>
      <ContactListSheet
        ref={contactListSheetRef}
        onContactSelect={handleOpenContacts}
        providerId={String(provider?.id || '')}
        transactionRequestType={product?.transactionRequestType}
        isInternational={false}
      />
    </ScreenWithScroll>
  );
};

export default React.memo(TelecomLocalMobile);
