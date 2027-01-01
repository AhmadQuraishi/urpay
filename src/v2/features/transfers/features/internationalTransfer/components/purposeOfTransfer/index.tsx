// @ts-nocheck
import React, {useMemo} from 'react';
import DropDownListField, {
  IDropDownOption,
} from 'src/v2/components/organisms/form/dropDownListField';
import {usePurposeOfTransferController} from './useController';

export interface IPurposeOfTransferProps {
  label?: {key: string} | string;
  modalTitle?: {key: string} | string;
  modalSubtitle?: {key: string} | string;
}

const PurposeOfTransfer: React.FC<IPurposeOfTransferProps> = ({
  label = {key: 'neopRemitt.Purps.Title1'},
  modalTitle = {key: 'neopRemitt.Purps.Title1'},
  modalSubtitle = {key: 'neopRemitt.Purps.Des1'},
}) => {
  const {
    purposes,
    selectedProvider,
    selectedPurpose,
    onSelectPurpose,
    loading,
  } = usePurposeOfTransferController();

  const options = useMemo(() => {
    return purposes.map((p) => ({
      label: p.name || '',
      value: p.id || '',
    })) as IDropDownOption[];
  }, [purposes]);

  return (
    <DropDownListField
      label={label}
      modalTitle={modalTitle}
      modalSubtitle={modalSubtitle}
      key={`purpose-${selectedProvider || 'none'}`}
      disabled={!selectedProvider || purposes.length === 0 || loading}
      options={options}
      selectedValue={selectedPurpose || undefined}
      onValueChange={(selected) => onSelectPurpose(String(selected))}
      valueKey="value"
    />
  );
};

export default React.memo(PurposeOfTransfer);

export {usePurposeOfTransferController};
export type {IPurposeOfTransferController} from './useController';
