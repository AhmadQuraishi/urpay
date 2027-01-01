// @flow

import getTestId from 'urpay/utils/getTestId';
import {useNavigation} from '@react-navigation/core';
import {Field} from 'formik';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {ScrollView, View, StyleSheet} from 'react-native';
import {useDispatch} from 'react-redux';
import {AppStylesV2} from 'src/AppV2.style';
import API from 'src/api';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {AppHeader} from 'src/components/AppHeaderV2';
import Button from 'src/components/ButtonV2';
import {Form} from 'src/components/Form';
import FormBody from 'src/components/FormBody';
import {SelectInput as SelectInput2} from 'src/components/InputFieldsV2/SelectInput';
import Switcher from 'src/components/InputFieldsV2/Switcher';
import InputField2 from 'src/components/InputFieldsV2/textInput';
import PageContainer from 'src/components/PageContainer';
import Text from 'src/components/TextV2';
import i18n from 'src/i18next/i18n';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils';

export const CarManagement = ({route}, props: Props) => {
  const {onCarAdded} = route.params;
  const dispatch = useDispatch();
  const [loading, setLoader] = React.useState(false);
  const [isDefault, setIsDefault] = React.useState();
  const [carBrand, setCarBrand] = React.useState();
  const [carType, setCarType] = React.useState();
  const [carColor, setCarColor] = React.useState();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const {t} = useTranslation();
  const navigation = useNavigation();

  React.useEffect(() => {
    getCarInfo().then();
  }, []);

  const getCarInfo = async () => {
    try {
      const res = await API.API_Calls.NGO.getCarAssets({});

      if (res.withError === true) {
        dispatch(SetToast(API.getErrorMessage(res.errorCode), 'danger'));
      } else {
        const carBrands = [];
        const carTypes = [];
        const carColors = [];
        res.body.makes.map((brand) => {
          carBrands.push({
            label: i18n.language === 'ar' ? brand?.name_ar : brand?.name,
            value: brand?.id,
            img: brand?.image,
          });
        });
        res.body.types.map((type) => {
          carTypes.push({
            label: i18n.language === 'ar' ? type?.name_ar : type?.name,
            value: type?.id,
            img: type?.image,
          });
        });
        res.body.colors.map((color) => {
          carColors.push({
            label: i18n.language === 'ar' ? color?.name_ar : color?.name,
            value: color?.id,
            color: color?.color,
          });
        });
        setCarBrand(carBrands);
        setCarColor(carColors);
        setCarType(carTypes);
      }
    } catch (e) {
      if (e?.header?.status) {
        dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    }
  };

  const onSubmit = async (values) => {
    try {
      const response = await API.API_Calls.NGO.addUserCar({
        car_make_id: values.carBrand.toString(),
        car_type_id: values.carType.toString(),
        car_color_id: values.carColor.toString(),
        name: values.nickName,
        plate: values.digitsField + '-' + values.lettersField,
        is_default: values.isDefault ? JSON.parse(values.isDefault) : false,
      });

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        if (onCarAdded) {
          await onCarAdded();
        }

        navigation.goBack();
      }
    } catch (e) {
      if (e?.header?.status) {
        dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    }
  };

  const goBack = () => {
    navigation.goBack();
  };

  return (
    <>
      <View
        {...getTestId('View.db774099-f998-4f99-ac59-e76b82319d70')}
        style={styles.container}>
        <AppHeader
          headerText={t('FoodPickup.NewCar.Title')}
          leftIcon={{
            icon: 'ArrowLeft',
            action: goBack,
          }}
        />

        <PageContainer
          {...getTestId('PageContainer.deafdc62-ab3e-4db1-bfa4-21c5db7aa2b6')}
          bgColor={'#F9FAFC'}
          style={styles.pageContainer}
          withPadding={false}
          withScroll={false}
          withBottomPadding={true}>
          {loading === true ? (
            <View
              {...getTestId('View.c3a08737-e2fc-4b5e-b8c1-4c5ce99258c6')}
              style={styles.loader}>
              <ActivityIndicator
                {...getTestId(
                  'ActivityIndicator.2b7a8caf-0820-4853-a9f2-527359787032'
                )}
                size={'small'}
              />
            </View>
          ) : (
            <ScrollView
              {...getTestId('ScrollView.201b5bf6-fdfb-4cdd-a674-f37dc3d2e529')}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                //paddingBottom: 20,
                paddingHorizontal: 15,
              }}>
              <View
                {...getTestId('View.026ac1fa-a24d-47bc-b788-db523a436966')}
                style={styles.titleDescription}>
                <View
                  {...getTestId('View.6e52c0f2-a514-4086-95b4-847ae8b83fe2')}
                  style={styles.title}>
                  <Text
                    {...getTestId('Text.51be6814-1e6f-4ab5-adc5-8bf4a641f7a1')}
                    style={styles.titleText}>
                    {t('FoodPickup.NewCar.Title')}
                  </Text>
                </View>
                <View
                  {...getTestId('View.61b181e5-0c9d-4e0f-80ba-dedf730127df')}
                  style={styles.description}>
                  <Text
                    {...getTestId('Text.bfd5effd-ec48-47b2-9f8b-c1e84a5492a1')}
                    style={styles.descriptionText}>
                    {t('FoodPickup.NewCar.Description')}
                  </Text>
                </View>
              </View>
              <Form
                {...getTestId('Form.3cc03cb5-8c6e-42b2-b046-84c90ecf35b2')}
                initialValues={{}}
                validateSchema={Util.FormValidations.addCarValidation}
                onSubmit={onSubmit}>
                {({handleSubmit, isSubmitting}) => (
                  <FormBody
                    {...getTestId(
                      'FormBody.7d061350-8d60-4ec4-bbdf-e615a1304961'
                    )}
                    handleKeyboard={true}
                    handlebackgroundColor={false}
                    backgroundColor={'#F9FAFC'}
                    containerStyle={{
                      paddingHorizontal: 0,
                    }}>
                    <View
                      {...getTestId(
                        'View.6c2a8a21-6ae3-4312-a511-28c2248cd0f9'
                      )}
                      style={styles.formContent}>
                      <Field
                        {...getTestId(
                          'Field.dfe40152-c157-4dfd-8dab-5021069aed66'
                        )}
                        name={'carBrand'}
                        type={'searchable'}
                        header={t('FoodPickup.CarBrand.Title')}
                        subHeader={t('FoodPickup.CarBrand.Description')}
                        placeholder={t('FoodPickup.CarBrand.Search')}
                        searchPlaceholder={t('FoodPickup.Car.Search')}
                        options={carBrand}
                        withIcon={true}
                        withImgInField={true}
                        listHeader={t('FoodPickup.CarBrand.Section')}
                        label={t('FoodPickup.NewCar.Label1')}
                        component={SelectInput2}
                        style={styles.carBrand}
                        disabled={carBrand === null}
                      />
                      <Field
                        {...getTestId(
                          'Field.033bc220-9f46-435b-b72e-53adb1da9d56'
                        )}
                        name={'carType'}
                        type={'searchable'}
                        header={t('FoodPickup.CarType.Title')}
                        subHeader={t('FoodPickup.CarType.Description')}
                        placeholder={t('FoodPickup.CarType.Search')}
                        searchPlaceholder={t('FoodPickup.CarType.Search')}
                        options={carType}
                        listHeader={t('FoodPickup.CarType.Section')}
                        label={t('FoodPickup.NewCar.Label2')}
                        component={SelectInput2}
                        style={styles.carType}
                      />
                      <Field
                        {...getTestId(
                          'Field.b1ea5b63-6ef2-4961-8a7b-ed68a3c35b1e'
                        )}
                        name={'carColor'}
                        type={'searchable'}
                        header={t('FoodPickup.CarColor.Title')}
                        subHeader={t('FoodPickup.CarColor.Description')}
                        placeholder={t('FoodPickup.CarColor.Search')}
                        searchPlaceholder={t('FoodPickup.CarColor.Search')}
                        options={carColor}
                        listHeader={t('FoodPickup.CarColor.Section')}
                        label={t('FoodPickup.NewCar.Label3')}
                        component={SelectInput2}
                        style={styles.carColor}
                      />
                      <View
                        {...getTestId(
                          'View.b062314e-9e6d-4024-b063-e51efbb02c8d'
                        )}
                        style={styles.plateNumberContainer}>
                        <Field
                          {...getTestId(
                            'Field.c752a9cf-98fe-4929-828c-65fb08e72120'
                          )}
                          name={'digitsField'}
                          placeholder={t(
                            'FoodPickup.NewCar.Plate.Hint1',
                            '1 2 3 4'
                          )}
                          type={'string'}
                          label={t('FoodPickup.NewCar.Label4')}
                          component={InputField2}
                          fieldFormatter={(newValue, prevValue) => {
                            const newValueWithSpaces = newValue
                              .split('')
                              .filter((char) => char !== ' ')
                              .join(' ');

                            if (prevValue.length < newValueWithSpaces.length) {
                              return newValueWithSpaces.trim();
                            }

                            return newValue.trim();
                          }}
                          inputContainerStyle={styles.inputContainerStyle}
                          style={styles.plateNumberField}
                        />
                        <Field
                          {...getTestId(
                            'Field.33f4aa45-ba7f-4962-a4d1-4fba9e0a5810'
                          )}
                          name={'lettersField'}
                          placeholder={t(
                            'FoodPickup.NewCar.Plate.Hint2',
                            'A A A'
                          )}
                          label={t('FoodPickup.NewCar.PlateLetters')}
                          type={'string'}
                          component={InputField2}
                          fieldFormatter={(newValue, prevValue) => {
                            const newValueWithSpaces = newValue
                              .split('')
                              .filter((char) => char !== ' ')
                              .join(' ');

                            if (prevValue.length < newValueWithSpaces.length) {
                              return newValueWithSpaces.trim().toUpperCase();
                            }

                            return newValue.trim().toUpperCase();
                          }}
                          inputContainerStyle={styles.inputContainerStyle}
                          style={styles.letterField}
                        />
                      </View>
                      <Field
                        {...getTestId(
                          'Field.d0bab246-b02b-432c-b6b9-429fb46100cc'
                        )}
                        name={'nickName'}
                        placeholder={t('FoodPickup.NewCar.Hint2')}
                        type={'string'}
                        label={t('FoodPickup.NewCar.Label5')}
                        component={InputField2}
                        style={styles.nickName}
                      />
                      <View
                        {...getTestId(
                          'View.cca0f1fd-9339-4869-a6d3-864db17e7efc'
                        )}
                        style={styles.toggle}>
                        <Text
                          {...getTestId(
                            'Text.7d7d4788-07a1-47ec-a764-3ba1d46f8aca'
                          )}
                          size={14}
                          weight={510}
                          color={AppStylesV2.content_paragraph}
                          style={styles.toggleText}>
                          {t('FoodPickup.NewCar.Toggle')}
                        </Text>
                        <Field
                          {...getTestId(
                            'Field.fdef7bf2-3bac-48b3-98eb-4caa546207b4'
                          )}
                          name={'isDefault'}
                          component={Switcher}
                        />
                      </View>
                    </View>
                    <Button
                      label={t('Save.Button')}
                      action={handleSubmit}
                      loading={isSubmitting}
                      disabled={isSubmitting}
                      style={styles.button}
                    />
                  </FormBody>
                )}
              </Form>
            </ScrollView>
          )}
        </PageContainer>
      </View>
    </>
  );
};
const styles = StyleSheet.create({
  plateNumberContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    width: '100%',
  },
  plateNumberField: {
    minWidth: '100%',
    width: '100%',
    marginTop: 10,
  },
  inputContainerStyle: {
    minWidth: '46%',
    maxWidth: '46%',
    marginTop: 10,
  },
  letterField: {
    minWidth: '100%',
    width: '100%',
    marginTop: 10,
  },
  container: {
    backgroundColor: '#F9FAFC',
    height: '100%',
  },
  pageContainer: {
    paddingBottom: 0,
  },
  loader: {
    alignItems: 'center',
    flex: 1,
    marginTop: 20,
  },
  titleDescription: {
    marginTop: 32,
  },
  title: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  titleText: {
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    color: AppStylesV2.content_heading,
  },
  description: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  descriptionText: {
    width: '100%',
    fontSize: 14,
    color: AppStylesV2.content_paragraph,
    opacity: 0.6,
    marginTop: 10,
  },
  formContent: {
    justifyContent: 'space-between',
    width: '100%',
  },
  carBrand: {
    width: '100%',
    marginTop: 30,
  },
  carType: {
    width: '100%',
    marginTop: 10,
  },
  carColor: {
    width: '100%',
    marginTop: 10,
  },
  plateNumber: {
    width: '100%',
    marginTop: 10,
  },
  nickName: {
    width: '100%',
    marginTop: 10,
  },
  toggle: {
    marginBottom: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  toggleText: {
    marginTop: 9,
  },
  button: {
    marginTop: 20,
  },
});
