import React, { useCallback, useRef, useEffect } from 'react';
import { BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import SheetWithSectionList from 'src/v2/components/templates/sheets/sheetWithSectionList';
import { LabelTranslationType } from 'src/v2/components/atoms/text';
import CellView from 'src/v2/components/molecules/cellView';
import { ESimNetworkType } from '../../types';
import languageUtil from 'urpay/utils/languageUtil';
import { AppStylesV2 } from 'src/AppV2.style';

/** Flat item representing a single operator within a country */
type NetworkOperatorItem = {
  countryCode: string;
  operatorName: string;
};

export interface INetworkBottomSheetProps {
  networks: ESimNetworkType[];
  isVisible: boolean;
  onClose: () => void;
  withDragHandle?: boolean;
  title?: LabelTranslationType;
  subtitle?: LabelTranslationType;
  closeButton?: boolean;
}

const NetworkBottomSheet: React.FC<INetworkBottomSheetProps> = ({
  networks,
  isVisible,
  onClose,
  withDragHandle = true,
  title,
  subtitle,
  closeButton = true,
}) => {
  const bottomSheetRef = useRef<BottomSheetRef>(null);

  // Open / close bottom sheet when visibility changes
  useEffect(() => {
    if (isVisible) {
      bottomSheetRef.current?.open();
    } else {
      bottomSheetRef.current?.close();
    }
  }, [isVisible]);

  /**
   * Flatten ESimNetworkType[] into NetworkOperatorItem[] and
   * group them by country code into sections.
   */
  const groupingFunction = useCallback(
    (data: NetworkOperatorItem[]) => {
      const grouped: Record<string, NetworkOperatorItem[]> = {};

      data.forEach((item) => {
        if (!grouped[item.countryCode]) {
          grouped[item.countryCode] = [];
        }
        grouped[item.countryCode].push(item);
      });

      return Object.keys(grouped).map((code, index) => ({
        title: {
          key: languageUtil.GetCountryValue(code, code) || code,
        },
        data: grouped[code],
        index,
      }));
    },
    [],
  );

  /** Convert the grouped API data into flat items for the section list */
  const fetchData = useCallback(async () => {
    const items: NetworkOperatorItem[] = networks.flatMap((network) =>
      network.operators.map((op) => ({
        countryCode: network.countryCode,
        operatorName: op,
      })),
    );
    return { data: items as any };
  }, [networks]);

  const keyExtractor = useCallback(
    (item: NetworkOperatorItem) => `${item.countryCode}-${item.operatorName}`,
    [],
  );

  const renderItem = useCallback((item: NetworkOperatorItem) => {
    return (
      <CellView
        id={`${item.countryCode}-${item.operatorName}`}
        title={{ key: item.operatorName }}
        avatar={{ iconName: 'esimV2', size: 'small' }}
        
      />
    );
  }, []);

  return (
    <SheetWithSectionList<NetworkOperatorItem>
      ref={bottomSheetRef}
      onClose={onClose}
      fetchData={fetchData}
      groupingFunction={groupingFunction}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      headerProps={{
        headerLabel: title,
        subTitleLabel: subtitle,
      }}
      closeButton={closeButton}
      withDragHandle={withDragHandle}
      skeletonNumber={0}
    />
  );
};

export default NetworkBottomSheet;

