// @flow
import * as React from 'react';
import {View} from 'react-native';

import {HeaderWithSteps} from 'src/components/HeaderWithSteps';
import {Tabs} from 'src/components/TabsV2/tabs';
import Screen from 'src/features/sadad/components/screen';
import getTestId from 'src/util/getTestId';
import type {TTabs} from 'src/features/takaful/screens/vehicleForm/types';

import useController from './useController';
import CustomsCardForm from './components/customsCardForm';
import RegistrationCardForm from './components/registrationCardForm';

function TakafulVehicleForm(): React.Node {
  const [activeTab, setActiveTab] = React.useState<number>(0);

  const {
    t,
    styles,
    // tabs,
    FormComponents,
    onSubmit,
  } = useController(activeTab);

  const tabs = React.useMemo(
    (): TTabs => [
      {text: t('Takaful.SecStep.Tab1')},
      {text: t('Takaful.SecStep.Tab2')},
    ],
    [t]
  );

  const formRefs = {
    registration: React.useRef(null),
    customs: React.useRef(null),
  };
  return (
    <Screen
      headerText={t('TakafulMotorInsurance.Header')}
      withHeaderRightIcon
      withPadding={true}>
      <View
        {...getTestId('View.28c2dfab-a7da-47cd-814d-2715585a6177')}
        style={styles.container}>
        <HeaderWithSteps
          {...getTestId('HeaderWithSteps.78adff48-66e2-4658-901a-32e39fdfe1ca')}
          subTitle={''}
          title={t('Takaful.VehicleD.Title1')}
          containerStyle={styles.headerContainer}
          withCircularProgress={{
            stepNo: 2,
            numOfSteps: 4,
            text: t('Takaful.SecStep.Hint1'),
          }}
        />
        <Tabs
          {...getTestId('Tabs.d34a5832-52e2-4d49-a8c5-e18a16ba2795')}
          activeTab={activeTab}
          onPress={setActiveTab}
          items={tabs}
          // onPress={setActiveTab}
          height={42}
          type={'wrap'}
        />
        <View style={{flex: 1}}>
          <View style={{flex: 1, display: activeTab === 0 ? 'flex' : 'none'}}>
            <FormComponents.registration
              formRef={formRefs.registration}
              onSubmit={onSubmit.registration}
            />
          </View>

          <View style={{flex: 1, display: activeTab === 1 ? 'flex' : 'none'}}>
            <FormComponents.customs
              formRef={formRefs.customs}
              onSubmit={onSubmit.customs}
            />
          </View>
        </View>
      </View>
    </Screen>
  );
}

export default TakafulVehicleForm;
