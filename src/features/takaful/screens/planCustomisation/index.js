import { Field } from 'formik';
import React, { useEffect, useRef } from 'react';
import { FlatList, View } from 'react-native';

import languageUtil from 'urpay/utils/languageUtil';

import { PageSpace } from 'src/components';
import { Form } from 'src/components/Form';
import FormBody from 'src/components/FormBody';
import { HeaderWithSteps } from 'src/components/HeaderWithSteps';
import { SelectInput } from 'src/components/InputFieldsV2/SelectInput';
import { ListItem } from 'src/components/MenuListItem';
import Tags from 'src/components/TagsV2';
import Text from 'src/components/TextV2/TextV2';
import Screen from 'src/features/sadad/components/screen';
import { Util } from 'src/util';

import BackHandlerPopup from '../../components/backHandlerPopup';
import { PLAN_TYPE } from '../../constants';
import AmountSection from './components/amountSection';
import TakafulDriversSection from './components/driversSection';
import RepairType from './components/repairType';
import useController from './useController';

const TakafulPlanCustomization = (props) => {
  const {
    t,
    AppStylesV2,
    styles,
    onAddFeature,
    onPressNext,
    onSelect,
    selectedAdditionalFeatures,
    driversList,
    setDriverList,
    finalAmount,
    pkgName,
    amount,
    productCode,
    benefitsList,
    deductibleAmounts,
    selectedAmount,
    topAmount,
    setTopAmount,
    navigation,
    isLoading,
    isSubmitting,
    quotationResponse,
    getPlans,
    isAmountLoading,
    activeRepairType,
    setActiveRepairType,
    outsideAgencyOnly,
    tabs,
    getDrivers,
    selectedCoveragess,
    setSelectedCoveragess,
    setSelectedAmount,
    isDriverLoading,
  } = useController();

  useEffect(() => {
    const fetchPlans = async () => {
      const a = await getPlans();
      setSelectedCoveragess(a?.planList?.[0]);
    };

    fetchPlans();
  }, [productCode]);

  const renderedComp = ({item}) => {
    const {benefitNameEn, benefitNameAr, amount, benefitCode} = item || {};
    const isSelected = selectedAdditionalFeatures.some(
      (feature) => feature?.benefitCode === benefitCode
    );
    const amountValues = {
      amount: amount,
      amountColor: AppStylesV2.content_body,
    };
    const title = languageUtil.GetVariableTranslation({
      en: benefitNameEn,
      ar: benefitNameAr,
    });
    return (
      <View>
        <ListItem
          isCard
          withLeftCheckBox
          index={benefitCode}
          type="amount"
          text={t(title)}
          onPress={() => onAddFeature(item)}
          amount={amountValues}
          // backgroundColor={backgroundColor}
          textCardColor={AppStylesV2.content_body}
          size={42}
          containerStyle={{paddingVertical: 10}}
          isSelected={isSelected}
          withoutIcon={true}
        />
        <PageSpace size={12} />
      </View>
    );
  };
  const modalRef = useRef(null);

  return (
    <Screen
      bottomStickyBtn={{
        disabled: isLoading,
        loading: isLoading,
        onPress: () => onPressNext(),
        label:
          typeof finalAmount === 'number' && !isNaN(finalAmount)
            ? t('NextValue.Button', {value: finalAmount.toFixed(2)})
            : 'Next.Button',
      }}
      withBottomStickyButton
      headerText={t('TakafulMotorInsurance.Header')}
      withHeaderRightIcon
      withBottomPadding={false}
      withScroll
      onCrossPress={() => {
        modalRef?.current.open();
      }}>
      <BackHandlerPopup modalRef={modalRef} crossPress={true} />
      <HeaderWithSteps
        subTitle={t('Takaful.Custom1.Description')}
        title={t('Takaful.Custom1.Title')}
        withCircularProgress={{
          stepNo: 4,
          numOfSteps: 4,
          text: t('Takaful.InsuDetaiSl.Label1'),
        }}
        isLastStep={true}
      />

      <Form
        initialValues={{
          deductibleAmount: 2000,
          productCode: productCode,
          repairType: outsideAgencyOnly ? 1 : 0,
        }}
        onSubmit={onPressNext}
        validateSchema={Util.FormValidations.customizationPlan}>
        {({setFieldValue}) => {
          Util.Functions.LayoutAnimation('easeInEaseOut');
          return (
            <View>
              <FormBody
                backgroundColor={'transparent'}
                // containerStyle={styles.formBody}
                withScroll={false}
                handleKeyboard={false}
                withBottomPadding={false}
                withPagePadding={false}>
                <AmountSection
                  planName={pkgName}
                  amount={topAmount}
                  isAmountLoading={isAmountLoading}
                />

                <Field
                  name="productCode"
                  component={() => null}
                  value={productCode}
                />
                <View style={{marginTop: 32}}>
                  {productCode !== PLAN_TYPE.TPL && (
                    <>
                      <RepairType
                        setFieldValue={setFieldValue}
                        selectedAmount={selectedAmount}
                        getPlans={getPlans}
                        activeRepairType={activeRepairType}
                        setActiveRepairType={setActiveRepairType}
                        outsideAgencyOnly={outsideAgencyOnly}
                        isAmountLoading={isAmountLoading}
                        productCode={productCode}
                        tabs={tabs}
                      />
                      <PageSpace size={24} />
                    </>
                  )}
                  {productCode !== PLAN_TYPE.TPL && (
                    <>
                      <View style={styles.mainContainer}>
                        <Text size={20} color={AppStylesV2.content_heading}>
                          {t('Takaful.Custom2.Label2')}
                        </Text>
                      </View>
                      <PageSpace size={24} />
                      <Field
                        onValueChange={onSelect}
                        selectedValue={deductibleAmounts.find(
                          (item) => item.value === 2000
                        )}
                        isFirstAutoSelected={true}
                        name={'deductibleAmount'}
                        label={t('Takaful.Custom2.Section2')}
                        header={t('Takaful.Deductible.Title')}
                        options={deductibleAmounts}
                        component={SelectInput}
                        disabled={deductibleAmounts?.length > 1 ? false : true}
                        inputFieldFontStyle={styles.inputFieldFontStyle}
                      />
                    </>
                  )}

                  <PageSpace size={24} />
                  <TakafulDriversSection
                    driverInfo={driversList}
                    setDriverList={setDriverList}
                    selectedAmount={selectedAmount}
                    activeRepairType={activeRepairType}
                    getDrivers={getDrivers}
                    selectedCoveragess={selectedCoveragess}
                    setSelectedAmount={setSelectedAmount}
                    isLoading={isLoading}
                    isDriverLoading={isDriverLoading}
                  />
                  <View style={{marginTop: 24}}>
                    <View style={styles.centerWithBottomSpace}>
                      <Text size={20} color={AppStylesV2.solid_color_9}>
                        {t('Additional featuresTakaful.Custom2.Section4')}
                      </Text>
                      <Tags
                        text={t('Optional.Status')}
                        textSize={12}
                        textColor={AppStylesV2.content_action}
                        bgColor={AppStylesV2.button_secondary}
                      />
                    </View>
                    <View>
                      <FlatList
                        data={benefitsList}
                        renderItem={renderedComp}
                        scrollEnabled={false}
                      />
                    </View>
                    <PageSpace size={110} />
                  </View>
                </View>
              </FormBody>
            </View>
          );
        }}
      </Form>
    </Screen>
  );
};

export default TakafulPlanCustomization;
