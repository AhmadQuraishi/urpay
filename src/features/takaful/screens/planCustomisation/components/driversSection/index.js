import {React, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import Tags from 'src/components/TagsV2';
import Text from 'src/components/TextV2/TextV2';
import AdditionDriverSection from './additionDriverSection';
import DriverComponent from './driverComponent';
import styles from './style';
import {ActivityIndicator} from 'src/components/ActivityIndicator';
import {PageSpace} from 'urpay/components';
const TakafulDriversSection = (props) => {
  const {t} = useTranslation();
  const {
    driverInfo,
    setDriverList,
    selectedAmount,
    activeRepairType,
    getDrivers,
    setSelectedAmount,
    isDriverLoading,
    isLoading,
  } = props || {};

  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();

  return (
    <View style={style.wrapper}>
      <View style={style.headerContainer}>
        <Text size={20} color={AppStylesV2.solid_color_9}>
          {t('Takaful.Custom2.Section3')}
        </Text>
        <Tags
          text={t('OptionalValue.Status', {value: 2})}
          textSize={12}
          textColor={AppStylesV2.content_action}
          bgColor={AppStylesV2.button_secondary}
        />
      </View>

      {driverInfo?.length > 0 &&
        driverInfo.map((item, ind) => {
          return (
            <DriverComponent
              driverInfo={item}
              setDriverList={setDriverList}
              selectedAmount={selectedAmount}
              activeRepairType={activeRepairType}
              getDrivers={getDrivers}
              setSelectedAmount={setSelectedAmount}
              isLoading={isLoading}
              key={ind}
            />
          );
        })}

      {isDriverLoading && (
        <>
          <PageSpace />
          <ActivityIndicator />
        </>
      )}
      {driverInfo?.length < 2 && (
        <AdditionDriverSection
          selectedAmount={selectedAmount}
          activeRepairType={activeRepairType}
        />
      )}
    </View>
  );
};

export default TakafulDriversSection;
