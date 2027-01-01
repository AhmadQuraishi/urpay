import React from 'react';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';

const MemberKYC = () => {
  const {options, initialValues, onSubmit, submitting} = useController();
  const viewStyle = useStyle(styles);
  return (
    <ScreenWithForm
      headerProps={{
        closeIndicator: 'BOTH',
        headerLabel: {key: 'neopFamilyWallet.KidNerif.Header'},
      }}
      onSubmit={onSubmit}
      initialValues={initialValues}
      formConfig={{
        id: 'kyc',
        sections: [
          {
            name: 'kyc',
            order: 1,
            fields: [
              {
                type: 'select',
                name: 'status',
                label: {key: 'neopFamilyWallet.KidNerif.Placeholder1'},
                options: options.status,
                disabled: true,
              },
              {
                type: 'select',
                name: 'incomeSource',
                label: {key: 'neopFamilyWallet.KidNerif.Placeholder2'},
                options: options.incomeSource,
              },
              {
                type: 'select',
                name: 'incomeRange',
                label: {key: 'neopFamilyWallet.KidNerif.Placeholder3'},
                options: options.incomeRange,
              }
            ],
          },
        ],
      }}/>
  );
};

export default React.memo(MemberKYC);
