import React from 'react';
import { useController } from './useController';
import ScreenWithContactList from 'src/v2/components/templates/screens/screenWithContactList';

const UrpayContactsChatContacts = () => {
  const { openConversation } = useController();

  return (
    <ScreenWithContactList
      headerProps={{
        headerLabel: { key: 'chatV2.contacts.title' },
        closeIndicator: 'POP',
      }}
      onSelectContact={openConversation}
    />
  );
};

export default UrpayContactsChatContacts;
