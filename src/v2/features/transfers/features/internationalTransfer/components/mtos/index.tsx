// @ts-nocheck
import React, {useMemo, useCallback} from 'react';
import {MTOCard} from '../index';
import {useMTOsController} from './useController';
import Text from 'src/v2/components/atoms/text';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import View from 'src/v2/components/atoms/view';

export interface IMTOsProps {
  label?: {key: string} | string;
}

export {useMTOsController};
export type {IMTOsController} from './useController';

const MTOs: React.FC<IMTOsProps> = ({
  label = {key: 'neopRemitt.FeeSend.Dropdown2'},
}) => {
  const {mtos, selectedMtoId, onSelectMTO, refreshMTO, context, loading} =
    useMTOsController();

  // Handle MTO selection
  const handleSelectMTO = useCallback(
    (mtoId: string) => {
      onSelectMTO(mtoId);
    },
    [onSelectMTO]
  );

  return (
    <View>
      {/* Label */}
      {label && (
        <>
          <Text
            label={label}
            textSize="M"
            weight="medium"
            style={{marginBottom: 8}}
          />
          <PageSpace size={8} />
        </>
      )}

      {/* List of MTO options */}
      {mtos.map((mto) => {
        const option = {
          label: mto.name,
          value: mto.id,
          meta: mto.meta || mto,
          status: mto.status,
          name: mto.name,
        };

        const isSelected = selectedMtoId === mto.id;

        return (
          <View key={mto.id} style={{marginBottom: 12}} skeleton={loading}>
            <MTOCard
            
              option={option}
              selected={isSelected}
              onSelect={(selectedOption) => {
                // MTOCard passes the option object, extract the value
                const mtoId = selectedOption?.value || mto.id;
                handleSelectMTO(mtoId);
              }}
              context={context}
              onRefresh={refreshMTO}
            />
          </View>
        );
      })}
    </View>
  );
};

export default React.memo(MTOs);
