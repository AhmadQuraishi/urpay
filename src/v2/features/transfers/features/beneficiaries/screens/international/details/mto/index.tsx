import React, {useCallback} from 'react';
import {useStyle} from 'src/Theme/useStyle';
import View from 'src/v2/components/atoms/view';
import SegmentControl from 'src/v2/components/molecules/segmentControl';
import VerticalCellView from 'src/v2/components/molecules/verticalCellView';
import ScreenWithFormik from 'src/v2/components/templates/screens/screenWithFormik';
import EditInfoTab from './editInfo';
import DetailsTab from './details';
import styles from './styles';
import useController from './useController';

const MtoDetails = React.memo(function MtoDetails() {
  const style = useStyle(styles);
  const {
    activeTab,
    setActiveTab,
    loading,
    mtoName,
    mtoNameKey,
    mtoIconName,
    mtoDetails,
    mtoOffers,
    cashbackValue,
    // Form data — MTO fields only
    mtoFields,
    mtoInitialValues,
    validationSchema,
    mtoDisabledFieldNames,
    hasEnabledFields,
    handleSubmit,
    // BeneficiaryFormFields params
    countryCode,
    currencyCode,
    deliveryOptionCode,
  } = useController();

  const activeTabIndex = activeTab === 'Info' ? 0 : 1;

  const handleTabChange = useCallback(
    (index: number) => setActiveTab(index === 0 ? 'Info' : 'Details'),
    [setActiveTab],
  );

  return (
    <ScreenWithFormik
      initialValues={mtoInitialValues}
      onSubmit={handleSubmit}
      validationSchema={validationSchema}
      enableReinitialize
      headerProps={{
        headerLabel: mtoNameKey,
        subTitleLabel: {key: 'IntTransfer.TransferDet.Section'},
        closeIndicator: 'POP',
      }}
      footerProps={
        activeTab === 'Info'
          ? {
              primaryButton: {
                label: {key: 'general.save'},
                disabled: !hasEnabledFields,
              },
            }
          : undefined
      }>
      <View style={style.providerLogo}>
        <VerticalCellView
          title={mtoName}
          iconName={mtoIconName}
          iconInCenter={false}
          size="large"
          numberOfLines={1}
          style={style.providerLogo}
        />
      </View>

      <SegmentControl
        selectedIndex={activeTabIndex}
        onSelectionChange={handleTabChange}
        chipsList={[
          {label: {key: 'Info.Button'}, payload: 'Info'},
          {label: {key: 'beneficiaries.details'}, payload: 'Details'},
        ]}
      />

      <View style={style.contentContainer}>
        {activeTab === 'Info' ? (
          <EditInfoTab
            mtoFields={mtoFields}
            loading={loading}
            countryCode={countryCode}
            currencyCode={currencyCode}
            deliveryOption={deliveryOptionCode}
            disabledFieldNames={mtoDisabledFieldNames}
          />
        ) : (
          <DetailsTab
            cashbackValue={cashbackValue}
            mtoDetails={mtoDetails}
            mtoOffers={mtoOffers}
            deliveryOption={deliveryOptionCode}
            loading={loading}
          />
        )}
      </View>
    </ScreenWithFormik>
  );
});

export default MtoDetails;
