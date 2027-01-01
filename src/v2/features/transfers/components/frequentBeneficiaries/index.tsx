import React, { useCallback } from 'react';
import { FlatList } from 'react-native';
import { useStyle } from 'src/Theme/useStyle';
import Card from 'src/v2/components/atoms/card';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import { BENEFICIARIES_TYPE, TBeneficiary } from '../../features/beneficiaries/util/constant';
import FrequentBeneficiaryItem from '../frequentBeneficiaryItem';
import styles from './styles';
import useController from './useController';
import Carousel from 'src/v2/components/atoms/carousel';
import { getScreenWidth } from 'urpay/utils/dimensionsUtil';
import EmptyView from 'src/v2/components/molecules/emptyView';

interface IFrequentBeneficiariesProps {
  activeFilter?: TBeneficiary;
  hasContactsPermission?: boolean;
}

const FrequentBeneficiaries: React.FC<IFrequentBeneficiariesProps> = ({
  activeFilter,
  hasContactsPermission,
}) => {
  const viewStyle = useStyle(styles);
  const { filteredBeneficiaries, loading } = useController({ activeFilter });

  const renderItem = useCallback(
    ({ item }: { item: any }) => (
      <FrequentBeneficiaryItem item={item} activeFilter={activeFilter} />
    ),
    [activeFilter]
  );

  // Hide frequent beneficiaries for wallet tab when no contact permission
  const isWalletSelected = activeFilter === BENEFICIARIES_TYPE.CONTACT;
  if (isWalletSelected && !hasContactsPermission) {
    return null;
  }

  if (!loading && (!filteredBeneficiaries || filteredBeneficiaries.length === 0)) {
    return null;
  }

  return (
    <View style={viewStyle.container}  >
      <Text
        // skeleton={loading}
        label={{ key: 'neopCards.TransTT.Section3' }}
        textSize="L"
        weight="bold"
        style={viewStyle.headerText}
      />
      <Card style={{ paddingHorizontal: 8, minHeight: 100 }} skeleton={loading}>
        
          <Carousel
    
            data={filteredBeneficiaries}
            renderItem={renderItem}
            itemWidth={getScreenWidth(33) - 64 / 3}
            // @ts-ignore
            width={getScreenWidth()}
            height={76}
            gap={8}
            end={getScreenWidth(16)}
          />
        
      </Card>
    </View>
  );
};

export default React.memo(FrequentBeneficiaries);
