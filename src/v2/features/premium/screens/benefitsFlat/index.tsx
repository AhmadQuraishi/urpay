import React from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {PremiumStackParamList} from 'src/v2/features/premium/routes/types';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {useFlatBenefits} from 'src/v2/features/premium/hooks/useFlatBenefits';

type Props = NativeStackScreenProps<
  PremiumStackParamList,
  'PremiumBenefitsFlat'
>;

const PremiumBenefitsFlat: React.FC<Props> = () => {
  const benefitsData = useFlatBenefits();

  return (
    <ScreenWithScroll
      isRefresh={false}
      headerProps={{
        headerLabel: {key: 'neopPrem.SubDet.Section2'},
        closeIndicator: 'BOTH',
      }}>
      <CardDetails
        data={benefitsData}
      />
    </ScreenWithScroll>
  );
};
export default PremiumBenefitsFlat;
