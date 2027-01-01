import React from 'react';
import {useStyle} from 'src/Theme/useStyle';
import View from 'src/v2/components/atoms/view';
import Loader from 'src/v2/components/atoms/loader';
import EmptyView from 'src/v2/components/molecules/emptyView';
import BeneficiaryFormFields from 'src/v2/features/transfers/components/beneficiaryFormFields';
import type {BeneficiaryField} from 'src/v2/features/transfers/api/BeneficiaryRequiredFields.types';
import styles from '../styles';

interface EditInfoTabProps {
  mtoFields: Record<string, BeneficiaryField[]>;
  loading: boolean;
  countryCode?: string;
  currencyCode?: string;
  deliveryOption?: string;
  disabledFieldNames: string[];
}

const EditInfoTab: React.FC<EditInfoTabProps> = React.memo(
  ({
    mtoFields,
    loading,
    countryCode,
    currencyCode,
    deliveryOption,
    disabledFieldNames,
  }) => {
    const style = useStyle(styles);
    const hasFields = Object.values(mtoFields).flat().length > 0;

    if (loading && !hasFields) {
      return (
        <View style={style.loadingContainer}>
          <Loader size="large" />
        </View>
      );
    }

    if (!hasFields) {
      return (
        <EmptyView
          iconName="RevampUserWorld"
          titleKey={{key: 'General.NoData'}}
        />
      );
    }

    return (
      <View style={style.infoTabContent}>
        <BeneficiaryFormFields
          fields={mtoFields}
          loading={loading}
          countryCode={countryCode}
          currencyCode={currencyCode}
          deliveryOption={deliveryOption}
          disabledFieldNames={disabledFieldNames}
        />
      </View>
    );
  },
);

export default EditInfoTab;
