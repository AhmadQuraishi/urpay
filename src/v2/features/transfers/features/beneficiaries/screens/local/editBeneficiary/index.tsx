import React from 'react';
 import useController from './useController';
import LocalBeneficiaryForm from '../../../components/LocalBeneficiaryForm';
 
export default function EditBeneficiary() {
  const {initialValues, detectBankFromIban, handleSave, loading} =
    useController();
  return (
    <LocalBeneficiaryForm
      initialValues={initialValues}
      detectBankFromIban={detectBankFromIban}
      onSubmit={handleSave}
      submitLabel={{ key: 'SaveChanges.Button' }}
      headerLabel={{ key: 'neopLocal.AddLocal.Title' }}
      loading={loading}
      closeIndicator="POP"
    />
  );
}
