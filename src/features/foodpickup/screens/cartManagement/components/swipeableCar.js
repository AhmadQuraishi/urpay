// @flow

import getTestId from 'urpay/utils/getTestId';
import {useNavigation} from '@react-navigation/core';
import React from 'react';
import {useTranslation} from 'react-i18next';
import {FlatList, StyleSheet, TouchableOpacity, View} from 'react-native';
import {useDispatch} from 'react-redux';

import API from 'src/api';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import IconV2 from 'src/components/IconsV2';
import TextV2 from 'src/components/TextV2';
import SwipeableContainer from 'src/components/swipeableContainer';
import {SetToast} from 'urpay/redux/redux.actions';
import {ModalRoutes} from 'src/routes/RoutesList';
import {AppStylesV2} from 'src/AppV2.style';

type Props = {
  setCars?: (cars: any) => {},
  cars?: any[],
  onCarSelect?: (car: any) => {},
  defaultCar?: any,
  onDelete?: (car: any) => {},
};

const SwipeableCars = ({
  cars,
  setCars,
  onCarSelect,
  defaultCar,
  onDelete,
}: Props): any => {
  const dispatch = useDispatch();
  const {t, i18n} = useTranslation();
  const selectedCarIndexRef = React.useRef();
  const modalRef = React.useRef();
  const navigation = useNavigation();
  const defaultCarId = cars.find((car) => car.is_default)?.id || null;
  const [selectedCarId, setSelectedCarId] = React.useState(defaultCarId);
  const [isRunning, setIsRunning] = React.useState(null);
  React.useEffect(() => {
    if (onCarSelect && defaultCarId) {
      onCarSelect(defaultCarId);
    }
  }, []);
  React.useEffect(() => {
    if (defaultCar) {
      setSelectedCarId(defaultCar.id);
    }
  }, [defaultCar]);

  const renderItem = ({item: car, index}) => {
    const handleCarPress = (index, carId) => {
      setSelectedCarId(carId);
      onCarSelect(carId);
    };

    const isSelected =
      selectedCarId !== null ? selectedCarId === car.id : car.is_default;
    return (
      <View
        {...getTestId('View.d2d47c2b-3f9d-42c8-83a6-6abb74009011.' + index)}
        style={styles.carItemContainer}>
        {isRunning === index ? (
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.7128148a-f6b3-492f-a477-2349b7289228.' + index
            )}
            style={styles.spinner}
          />
        ) : null}
        <SwipeableContainer
          text={t('FoodPickup.Cart.DeleteItem')}
          icon="Trash"
          onClick={() => {
            deleteCar(index);
          }}>
          <View
            {...getTestId('View.1f0f8058-8de4-4894-aecf-3c42b6a8cf85.' + index)}
            style={styles.cardContainer}>
            <View
              {...getTestId(
                'View.106d5082-bfe3-40dd-896c-f3b3b6305a4e.' + index
              )}
              style={styles.Card}>
              <View
                {...getTestId(
                  'View.8e3939c0-9f44-4b5b-80fc-f20e4f5420e8.' + index
                )}
                style={styles.details}>
                <TouchableOpacity
                  {...getTestId(
                    'TouchableOpacity.72907b19-75b0-47a0-aba5-3704af85b592.' +
                      index
                  )}
                  activeOpacity={1}
                  style={styles.carNameContainer}
                  onPress={() => handleCarPress(index, car.id)}>
                  <TextV2
                    {...getTestId(
                      'TextV2.1392f3b6-5096-4598-8ea9-7e3ef6f45fc0.' + index
                    )}
                    size={16}
                    weight={400}>
                    {car.name}
                  </TextV2>
                  <IconV2
                    {...getTestId(
                      'IconV2.40e844f2-8a7f-44b9-918c-a1519c4f69ac.' + index
                    )}
                    name={isSelected ? 'CheckBoxChecked' : 'CheckBoxUnchecked'}
                    width={20}
                    height={20}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </SwipeableContainer>
      </View>
    );
  };

  const deleteCar = async (index) => {
    if (isRunning) {
      return;
    }

    setIsRunning(index);

    try {
      const response = await API.API_Calls.NGO.deleteUserCar({
        carId: cars[index].id,
      });

      if (response.withError) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setIsRunning(null);
      } else {
        onDelete(cars[index]);
      }

      const allCars = [...cars];
      allCars?.splice(index, 1);
      setCars(allCars);
    } catch (e) {
      console.error(e);

      if (e?.header?.status) {
        dispatch(SetToast(API.getErrorMessage(e?.header?.status), 'danger'));
      } else {
        dispatch(SetToast(API.getErrorMessage(e?.errorCode), 'danger'));
      }
    } finally {
      setIsRunning(null);
    }
  };

  const openItemDetails = (itemID, cartItemId) => {
    navigation.navigate(ModalRoutes.NGO.ITEM_DETAILS, {
      menu_id: itemID,
      cartItemId,
    });
  };
  /*const removeCar = () => {
    if (!isNaN(selectedCarIndexRef.current)) {
      const allCars = cars;
      allCars.splice(selectedCarIndexRef.current, 1);
      selectedCarIndexRef.current = undefined;
      setCars(allCars);
    }
  };*/

  return (
    <>
      <FlatList
        {...getTestId('FlatList.bfde1b11-9d3c-4f52-9194-3f9961fb7967')}
        data={cars}
        style={styles.flatList}
        horizontal={false}
        renderItem={renderItem}
        keyExtractor={(car) => car.id}
      />
    </>
  );
};

const styles = StyleSheet.create({
  carItemContainer: {
    marginBottom: 8,
  },
  spinner: {
    position: 'absolute',
    top: 50,
    right: '50%',
    zIndex: 100,
  },
  carNameContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    width: '100%',
  },
  flatList: {
    // borderEndColor: AppStylesV2.background_negative,
    // borderEndWidth: 5,
  },
  swipeRightMain: {
    backgroundColor: AppStylesV2.background_negative,
    width: '40%',
    justifyContent: 'center',
    marginBottom: 1,
  },
  swipeRightClick: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  remove: {
    marginHorizontal: AppStylesV2.page_padding,
    fontSize: 15,
    fontWeight: 'bold',
    color: AppStylesV2.content_inverted,
  },
  cardContainer: {
    flexDirection: 'row',
    minHeight: 100,
    alignItems: 'center',
  },
  details: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    flex: 1,
  },
  btn: {
    borderRadius: 100,
    borderColor: AppStylesV2.content_heading,
    backgroundColor: AppStylesV2.secondary_yellow,
    padding: 4,
  },
  btnContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  itemsDivider: {
    marginHorizontal: AppStylesV2.page_padding,
    borderBottomWidth: 1,
    borderBottomColor: AppStylesV2.border_default,
  },
  Card: {
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  addon: {
    backgroundColor: AppStylesV2.background_light,
  },
});
export default SwipeableCars;
