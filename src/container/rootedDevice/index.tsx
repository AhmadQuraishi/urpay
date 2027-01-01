import getTestId from 'urpay/utils/getTestId';
import React from 'react';

import {NewVersionModal} from 'src/components/NewVersionModal/newVersionModal';

const RootedDevice = () => {
  return (
    <NewVersionModal
      {...getTestId('NewVersionModal.83ebeb8c-6c86-4254-af4b-d214cd7c340e')}
      withButton={false}
      imageUrl={require('../../assets/img/RootedIcon.png')}
      description="main.descriptionRootedDevice"
      title="main.titleRootedDevice"
      open={() => {}}
    />
  );
};

export default RootedDevice;
