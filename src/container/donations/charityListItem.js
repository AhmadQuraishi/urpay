// @flow

import getTestId from 'urpay/utils/getTestId';
import {useNavigation} from '@react-navigation/native';
import * as React from 'react';
import {Image, View, StyleSheet} from 'react-native';
import {useSelector} from 'react-redux';
import Text from '../../components/TextV2';
import {ModalRoutes} from '../../routes/RoutesList';

import CardV2 from '../../components/CardV2';
import {getStrapiToken} from 'urpay/redux/redux.selectors';
import languageUtil from 'urpay/utils/languageUtil';
import {useTheme} from 'src/Theme/useTheme';

export const CharityListItem = (props) => {
  const {AppStylesV2} = useTheme();
  const navigation = useNavigation();
  const strapiToken = useSelector(getStrapiToken);

  return (
    <CardV2
      index={props.index}
      {...getTestId(
        'CardV2.e60c045f-19f4-444f-8200-a95bf66a5f60.' + props.index
      )}
      withShadow={true}
      style={styles.container}
      borderRadius={15}
      onPress={() => {
        navigation.navigate(ModalRoutes.PAYMENTS.JOOD_ESKAN, {
          charity: props.charity,
        });
      }}>
      <Image
        {...getTestId(
          'Image.2a73424b-a3c0-42f3-87c9-95bba64a7b4c.' + props.index
        )}
        source={{
          uri: props.charity.charityImageUrl,
          headers: {
            strapi_token: JSON.stringify(strapiToken),
          },
        }}
        resizeMode={'stretch'}
        style={{
          width: 85,
          height: 100,
          borderRadius: 8,
          // margin: 15,
        }}
      />

      <View
        {...getTestId(
          'View.548fa032-0da0-4090-8510-7b37d284e314.' + props.index
        )}
        style={{marginStart: 10}}>
        <Text
          {...getTestId(
            'Text.eebc1f7b-ef91-40f0-b74d-a398585fef4f.' + props.index
          )}
          size={'16'}
          style={{paddingBottom: 4}}
          weight="bold"
          align={'left'}
          numberOfLines={2}>
          {languageUtil.translate({
            ar: props.charity.charityNameAr,
            en: props.charity.charityNameEn,
          })}
        </Text>
        <Text
          {...getTestId(
            'Text.55370eb4-27eb-4402-8bea-9525a037183a.' + props.index
          )}
          size="12"
          style={styles.description}
          color={AppStylesV2.content_paragraph}
          numberOfLines={3}
          align={'left'}>
          {languageUtil.translate({
            ar: props.charity?.donationTypesList[0]?.descriptionAr,
            en: props.charity?.donationTypesList[0]?.descriptionEn,
          })}
        </Text>
      </View>
    </CardV2>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
    paddingVertical: 3,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 5,
  },
  description: {
    lineHeight: 17,
    marginEnd: 80,
    // textAlignVertical: ''
  },
});

export default CharityListItem;
