import React from 'react';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';
import ConfirmSheet from 'src/v2/components/templates/sheets/confirmSheet';

const KidSettings = () => {
  const viewStyle = useStyle(styles);

  const {
    formConfig,
    initialValues,
    handleSubmit,
    onFieldChange,
    loading,
    confirmSheetRef,
    screenRef,
    handleFreezeConfirm,
    handleFreezeCancel,
    // userName,
  } = useController();

  return (
    <>
      <ScreenWithForm
        ref={screenRef}
        headerLabel={{key: 'FWNew.Spending.Header'}}
        pageCloseIndicator="POP"
        formConfig={formConfig}
        initialValues={initialValues}
        onSubmit={handleSubmit}
        onFieldChange={onFieldChange}
        submitButtonLabel={{key: 'Save.Button'}}
        screenLoader={loading}/>

      <ConfirmSheet
        ref={confirmSheetRef}
        onConfirm={handleFreezeConfirm}
        onCancel={handleFreezeCancel}
        titleLabel={{key: 'parentKidProfile.frozenTitle'}}
        descriptionLabel={{key: 'parentKidProfile.frozenDesc'}}
        confirmButtonLabel={{key: 'parentKidProfile.frozenButton'}}
        cancelButtonLabel={{key: 'general.cancel'}}
        iconName="freeze_revamp"
      />
    </>
  );
};

export default React.memo(KidSettings);
