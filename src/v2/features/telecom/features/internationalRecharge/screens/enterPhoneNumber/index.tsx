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
import { useTranslation } from 'react-i18next';
import { Util } from 'src/util';
import { useTheme } from 'src/Theme/useTheme';

const EnterPhoneNumberScreen: React.FC = () => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const contactListSheetRef = useRef<IContactListSheetRef>(null);
  const { t } = useTranslation();

  const {
    formConfig,
    formRef,
    isFormValid,
    isSubmitting,
    isLoading,
    isValidPhoneNumber,
    handleFieldChange,
    handleValidityChange,
    handleSubmittingChange,
    handleOpenContacts,
    handleFormSubmit,
    handleNext,
    handleContactSelection,
  } = useController(contactListSheetRef);

  const headerProps = useMemo(
    () => ({
      headerLabel: { key: 'neoC&P.InterRe.Title1' },
      subTitleLabel: { key: 'neoC&P.InterRe.Des1' },
      closeIndicator: 'POP' as const,
    }),
    [],
  );


  const footerProps = useMemo(
    () => ({
      primaryButton: {
        label: { key: 'beneficiaries.next' },
        onPress: handleNext,
        disabled: !isFormValid || isLoading || !isValidPhoneNumber,
        loading: isSubmitting || isLoading,
      },
    }),
    [isFormValid, isSubmitting, isLoading, handleNext, isValidPhoneNumber],
  );

  return (
    <ScreenWithScroll
      headerProps={headerProps}
      footerProps={footerProps}
      enableKeyboardAvoidance={true}>
      <View style={viewStyle.container}>
        <View style={viewStyle.formContainer}>
          <FormBuilder
            ref={formRef}
            config={formConfig}
            onSubmit={handleFormSubmit}
            onValidityChange={handleValidityChange}
            onSubmittingChange={handleSubmittingChange}
            onFieldChange={handleFieldChange}
          />
        </View>
        <View style={viewStyle.contactButtonContainer}>
          <Button
            type="tertiary_default"
            iconName="People#revamp"
            label={{ key: 'SearchFromContact.Button' }}
            onPress={() => handleOpenContacts()}
          />
        </View>
      </View>
      <ContactListSheet
        ref={contactListSheetRef}
        onContactSelect={(contact: {
          mobile: string;
          fullName: string;
          name?: { ar?: string; en?: string };
          isURPay?: boolean;
          profilePic?: string;
          img?: string;
          [key: string]: any;
        }) => handleContactSelection(contact)}
        providerId=""

        transactionRequestType={
          Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_HOI
        }
        isInternational
      />
    </ScreenWithScroll>
  );
};

export default React.memo(EnterPhoneNumberScreen);
