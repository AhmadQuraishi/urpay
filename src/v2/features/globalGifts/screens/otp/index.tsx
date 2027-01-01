import React from 'react';
import ScreenWithOTP from 'src/v2/components/templates/screens/screenWithOTP';
import useController from './controller';

const GlobalGiftsOTP: React.FC = () => {
  const {data, onCompleteOTP, autoGenerate} = useController();

  return (
    <ScreenWithOTP
      secureText={false}
      sms={true}
      data={data}
      autoGenerate={autoGenerate}
      onCompleteOTP={onCompleteOTP}
    />
  );
};

export default React.memo(GlobalGiftsOTP);
