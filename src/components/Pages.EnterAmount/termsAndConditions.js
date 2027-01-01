// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View, Modal, ScrollView} from 'react-native';
import PageContainer from '../PageContainer';
import {AppHeader} from '../AppHeader';
import Text from '../Text';
import Button from '../ButtonV2';

type Props = {
  setValue(name: string, value: string): void,
  show: boolean,
  close(): void,
};
export const EnterAmount_TermsAndConditions = (props: Props) => {
  const accept = () => {
    props.setValue('termsAndConditions', 'true');
    props.close();
  };
  return (
    <Modal
      {...getTestId('Modal.fc50454e-85f8-41d1-9173-142350f66b52')}
      visible={props.show}
      animationType={'slide'}>
      <PageContainer
        {...getTestId('PageContainer.70205d7b-cf10-4575-bff2-cf8532d21c1b')}
        withPadding={false}
        withScroll={false}>
        <AppHeader
          headerText={'Terms & Conditions'}
          leftIcon={{icon: 'Cancel', action: props.close}}
        />
        <PageContainer
          {...getTestId('PageContainer.55f46468-aeba-415e-8bea-36654e987082')}
          withScroll={false}
          withPadding={true}
          style={{flex: 1}}>
          <ScrollView
            {...getTestId('ScrollView.ce23d120-9ba9-472a-9dd5-f0e5d96268ce')}>
            <Text
              {...getTestId('Text.57d44dc5-72cd-40c4-97db-e1c733920842')}
              size={5}
              weight={'light'}
              style={{textAlign: 'center', paddingTop: 20}}>
              hese Terms and Conditions constitute a legally binding agreement
              made between you, whether personally or on behalf of an entity
              (“you”) and [business entity name] (“we,” “us” or “our”),
              concerning your access to and use of the [website name.com]
              website as well as any other media form, media channel, mobile
              website or mobile application related, linked, or otherwise
              connected thereto (collectively, the “Site”). You agree that by
              accessing the Site, you have read, understood, and agree to be
              bound by all of these Terms and Conditions. If you do not agree
              with all of these Terms and Conditions, then you are expressly
              prohibited from using the Site and you must discontinue use
              immediately. Supplemental terms and conditions or documents that
              may be posted on the Site from time to time are hereby expressly
              incorporated herein by reference. We reserve the right, in our
              sole discretion, to make changes or modifications to these Terms
              and Conditions at any time and for any reason. We will alert you
              about any changes by updating the “Last updated” date of these
              Terms and Conditions, and you waive any right to receive specific
              notice of each such change. It is your responsibility to
              periodically review these Terms and Conditions to stay informed of
              updates. You will be subject to, and will be deemed to have been
              made aware of and to have accepted, the changes in any revised
              Terms and Conditions by your continued use of the Site after the
              date such revised Terms and Conditions are posted.
            </Text>
          </ScrollView>
          <View
            {...getTestId('View.675704e8-b0dd-4e67-b1b7-858eff041413')}
            style={{marginBottom: 30}}>
            <Button label={'Accept'} action={accept} />
          </View>
        </PageContainer>
      </PageContainer>
    </Modal>
  );
};
