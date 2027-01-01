import React from 'react';
import useController from 'src/v2/features/cards/screens/issuance/address/controller';
import ManualAddressScreen from 'src/v2/features/profile/features/nationalAddress/screens/manualAddress';
import {AddressField} from "src/v2/features/profile/features/nationalAddress/screens/manualAddress/constants.ts";

const content = {
  header: { key: 'neopC&P.DelivAdd.Header' },
  subtitle: { key: 'neopC&P.DelivAdd.Description' },
  button: { key: 'General.Next' },
};

const omittedFields = [AddressField.UnitNo]

const CardsNationalAddress: React.FC = (props) => {
  const { handleSubmit } = useController();

  return (
    <ManualAddressScreen
      {...props}
      omittedFields={omittedFields}
      content={content}
      onClickSubmit={handleSubmit}
    />
  );
};

export default React.memo(CardsNationalAddress);
