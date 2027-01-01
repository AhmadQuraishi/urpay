import React from 'react';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';
import useController from './controller';
import {PreviewSoAModal} from 'src/v2/features/transactions/components/modal/PreviewSoAModal';
import Button from 'src/v2/components/atoms/button';

const AccountStatment = () => {
  const {config, modalRef, pdfLink, isLoading, onSave,  onFieldChange, onSubmit} =
    useController();

  return (
    <>
      <ScreenWithForm
        formConfig={config}
        screenLoader={isLoading}
        onFieldChange={onFieldChange}
        onSubmit={onSubmit}
        submitButtonLabel={{key: 'AccountStatement.Button'}}
        headerProps={{
          headerLabel: {key: 'neopAccDets.AccountDate.Header'},
          subTitleLabel: {key: 'neopAccDets.AccountDate.Description'},
          closeIndicator: 'POP',
        }}/>
      <PreviewSoAModal
        link={pdfLink}
        ref={modalRef}
        withHeader={false}
        panGestureEnabled={true}
        footerComponent={
          <Button
            type="primary_default"
            label={{key: 'Save.Button'}}
            appearance="button_large"
            onPress={onSave}
          />
        }
      />
    </>
  );
};

export default React.memo(AccountStatment);
