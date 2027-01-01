import React, { forwardRef, useCallback, useEffect, useRef, useState } from 'react';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import { MUSANED_PAYMENT_STATUS } from '../../constants';
import Button from 'src/v2/components/atoms/button';
import { BottomSheet, BottomSheetRef } from 'src/v2/components/organisms/bottomSheet';
import CheckBox from 'src/v2/components/atoms/checkBox';
import Avatar from 'src/v2/components/atoms/avatar';
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';
import Header from 'src/v2/components/atoms/header';
import CheckView from 'src/v2/components/atoms/checkView';
import CellView from 'src/v2/components/molecules/cellView';
import Link from 'src/v2/components/atoms/link';

interface IScheduledStatusFilterSheetProps {
  selectedStatuses: string[];
  onCancel: () => void;
  onSave: (statuses: string[]) => void;
}

const STATUS_LABELS = {
  [MUSANED_PAYMENT_STATUS.COMPLETED]: { label: { key: 'neoMusaned.FilterStat.Ceckbox2' }, icon: 'TickMark' },
  [MUSANED_PAYMENT_STATUS.CANCELLED]: { label: { key: 'neoMusaned.FilterStat.Ceckbox3' }, icon: 'Close' },
  [MUSANED_PAYMENT_STATUS.ACTIVE]: { label: { key: 'neoMusaned.FilterStat.Ceckbox1' }, icon: 'Trending' },
};

const ScheduledStatusFilterSheet = forwardRef<BottomSheetRef, IScheduledStatusFilterSheetProps>(({
  selectedStatuses,
  onCancel,
  onSave,
}, ref) => {

  const viewStyles = useStyle(styles);
  const [tempSelected, setTempSelected] = useState<string[]>(selectedStatuses);

  useEffect(() => {
    setTempSelected(selectedStatuses);
  }, [selectedStatuses]);


  const toggleTempStatus = (status: string) => {
    setTempSelected((prev) =>
      prev.includes(status)
        ? prev.filter((s) => s !== status)
        : [...prev, status]
    );
  };

  const handleClear = useCallback(() => {
    setTempSelected([]);
  }, []);

  const handleSave = useCallback(() => {
    onSave(tempSelected);
  }, [tempSelected]);

  const handleCancel = useCallback(() => {
    setTempSelected(selectedStatuses);
    onCancel();
  }, [selectedStatuses, onCancel]);


  return (
    <BottomSheet
      ref={ref}
      containerStyle={viewStyles.sheetContainer}
      footerComponent={
        [
          <View style={viewStyles.footerContainer}>
            <Button label={{ key: 'Cancel.Button' }} onPress={handleCancel} appearance='button_large' type='secondary_default' style={{ flex: 0.5 }} />
            <Button label={{ key: 'Save.Button' }} onPress={handleSave} appearance='button_large' style={{ flex: 0.5 }} />
          </View>
        ]
      }
    >
      <View style={[viewStyles.header]}>
        <Header label={{ key: 'neoMusaned.FilterStat.Title' }} headerStyle={'CARD'} />
        <Link label={{ key: 'Clear.Button' }} textSize='M'  onPress={handleClear}/>
      </View>
      {Object.keys(MUSANED_PAYMENT_STATUS).map((statusKey) => {
        const status = MUSANED_PAYMENT_STATUS[statusKey]; 
        return (
          <CellView
            withCheckBox
            avatar={{
              iconName: STATUS_LABELS[status].icon,
              size:'small'
            }}
            title={STATUS_LABELS[status].label}
            checkBox={{
              checked: tempSelected.includes(status),
              onChange: (checked) => {
                  toggleTempStatus(status)
              },
              reverse: true
            }
            }
            id={status}
            key={status}
            contentStyle={{paddingHorizontal:0, marginHorizontal:0}}
          />
        );
      })}
    </BottomSheet>
  );
});

export default React.memo(ScheduledStatusFilterSheet);
