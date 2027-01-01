import {TouchableOpacity} from 'react-native-gesture-handler';
import getTestId from 'src/util/getTestId';
import {Avatar} from 'src/components/Avatar';
import {Util} from 'src/util';
import {ScrollView, View} from 'react-native';
import Text from 'src/components/TextV2';
import {DashboardItemTag} from 'src/container/transfer/component/dashboardItemTag';
import React, {useCallback} from 'react';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';

export default function (props: any) {
  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();

  const onSelect = useCallback(() => {
    props.viewDetailsHandler(props.contactItem);
  }, [props]);
  return (
    <>
      <TouchableOpacity
        {...getTestId(
          'TouchableOpacity.d2163287-1d7a-4ae9-b909-eaed6bc6f08f.' + props.index
        )}
        activeOpacity={0.7}
        onPress={onSelect}
        disabled={props.contactItem.status === 'UNDERREVIEW'}
        style={{
          flexDirection: 'row',
          padding: 8,
          alignItems: 'center',
          gap: 8,
        }}>
        <>
          <Avatar
            type={props.contactItem.img ? 'img' : 'text'}
            name={props.contactItem.accountHolderName}
            size={42}
            bgColor={Util.Functions.GetNameBgColor(
              props.contactItem.accountHolderName
            )}
            secondaryIcon={{
              type: 'flag',
              name: props.contactItem.countryCode,
              borderColor: AppStylesV2.background_default,
            }}
          />
          <View
            {...getTestId(
              'View.163206aa-9f95-4d6b-b934-a55be80eb92c.' + props.index
            )}
            style={{
              flex: 1,
              gap: 4,
              alignItems: 'flex-start',
            }}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <Text
                {...getTestId(
                  'Text.175b7e17-8396-4185-aec0-44ab8269821a.' + props.index
                )}
                size={
                  props.contactItem.accountHolderName?.length >= 26 ? 14 : 16
                }
                weight={'bold'}
                align={'left'}
                numberOfLines={1}
                color={AppStylesV2.content_heading}
                style={{}}>
                {props.contactItem.accountHolderName}
              </Text>
            </ScrollView>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <Text
                numberOfLines={1}
                {...getTestId(
                  'Text.d0133648-8f25-4ff9-829f-ae8196e5544f.' + props.index
                )}
                size="12"
                align={'left'}
                color={AppStylesV2.content_paragraph}
                style={{}}>
                {`${t(
                  Util.Functions.getDeliveryOptionLabel(
                    props.contactItem.deliveryOption
                  ) as string
                )} | ${props.contactItem.receiverCurrency} | ${Util.Functions.getCountryNameFromCode(
                  props.contactItem.countryCode
                )}`}
              </Text>
            </ScrollView>
          </View>
          <DashboardItemTag
            {...getTestId(
              'DashboardItemTag.d0133648-8f25-4ff9-829f-ae8196e5544g.' +
                props.index
            )}
            {...props}
            openAlertModal={() =>
              props.openAlertModal(props.contactItem.beneficiaryId)
            }
          />
        </>
      </TouchableOpacity>
    </>
  );
}
