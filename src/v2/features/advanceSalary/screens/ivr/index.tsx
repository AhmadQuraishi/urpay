import React from 'react';
import Screen from 'src/v2/components/templates/screens/screen';
import IVRCall from 'src/v2/components/organisms/iVRCall';
import useController from './controller';
import View from 'src/v2/components/atoms/view';

const AdvanceSalaryIVR: React.FC = () => {
  const {onFinish, popScreen} = useController();

  return (
    <Screen
      headerProps={{
        closeIndicator: 'NONE',
      }}
      contentStyle={{alignItems: 'center', justifyContent: 'center'}}
      footerProps={{
        primaryButton: {label: {key: 'Close.Button'}, onPress: popScreen},
      }}>
      <View>
        <IVRCall
          resendCodeProps={{
            timer: 3 * 60,
            onTimerFinish: onFinish,
            buttonLabel: '',
          }}
          subTitle={{
            label: {key: 'AdvEmkanIVR.confirmMsg'},
            textSize: 'M',
            align: 'center',
          }}
        />
      </View>
    </Screen>
  );
};

export default React.memo(AdvanceSalaryIVR);
