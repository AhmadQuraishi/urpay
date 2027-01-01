import React from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import Button from 'src/v2/components/atoms/button';
import View from 'src/v2/components/atoms/view';
import SwitchButton from 'src/v2/components/atoms/switchButton';
import ContactListSheet from 'src/v2/components/templates/sheets/contactListSheet';
import FormBuilder from 'src/v2/components/organisms/formBuilder';
import {useStyle} from 'src/Theme/useStyle';
import ReceiverSectionCard from 'src/v2/features/globalGifts/components/ReceiverSectionCard';
import useController from './controller';
import styles from './styles';

const ReceiverDetails: React.FC = () => {
  const viewStyle = useStyle(styles);
  const {
    contactFormConfig,
    addressFormConfig,
    contactInitialValues,
    addressInitialValues,
    contactRef,
    contactsSheetRef,
    handleOpenContacts,
    handleContactSelect,
    addressRef,
    handleFieldChange,
    handleContactValidity,
    handleAddressValidity,

    messageFormConfig,
    messageInitialValues,
    messageRef,
    handleMessageValidity,

    noop,
    headerProps,
    footerProps,
  } = useController();

  return (
    <ScreenWithScroll
      headerProps={headerProps}
      footerProps={footerProps}
      enableKeyboardAvoidance>
      <View style={viewStyle.content}>
        <ReceiverSectionCard
          title={{key: 'neopGlobalGifts.ReceiverDets.Section1'}}
          iconName="GlobalGiftsUser">
          <FormBuilder
            ref={contactRef}
            config={contactFormConfig}
            initialValues={contactInitialValues}
            onSubmit={noop}
            onFieldChange={handleFieldChange}
            onValidityChange={handleContactValidity}
          />
        </ReceiverSectionCard>
        <ReceiverSectionCard
          title={{key: 'neopGlobalGifts.ReceiverDets.Section2'}}
          iconName="GlobalGiftsUserLocationPin">
          <FormBuilder
            ref={addressRef}
            config={addressFormConfig}
            initialValues={addressInitialValues}
            onSubmit={noop}
            onFieldChange={handleFieldChange}
            onValidityChange={handleAddressValidity}
          />
        </ReceiverSectionCard>
        <View style={viewStyle.message}>
      
          
            <View style={viewStyle.messageInput}>
              <FormBuilder
                ref={messageRef}
                config={messageFormConfig}
                initialValues={messageInitialValues}
                onSubmit={noop}
                onFieldChange={handleFieldChange}
                onValidityChange={handleMessageValidity}
              />
            </View>
          
        </View>
      </View>
      <ContactListSheet
        ref={contactsSheetRef}
        onContactSelect={handleContactSelect}
      />
    </ScreenWithScroll>
  );
};

export default React.memo(ReceiverDetails);
