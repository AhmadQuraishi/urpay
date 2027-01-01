import getTestId from 'urpay/utils/getTestId';
import React, {useContext, useMemo} from 'react';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import {PrivateRoutes} from '../../../../routes/RoutesList';
import {SuccessScreenV2} from 'src/components/SuccessScreen';
import {View} from 'react-native';

type Props = {
  beneficiaryId: string,
};

export const IVR_Result = () => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const multiStepContext = useContext(MultiStepFlowContext);

  const goDashboard = () => {
    multiStepContext.refreshBeneficiaries?.();
    multiStepContext.close?.();
  };

  const name = multiStepContext.values?.beneficiaryDetails?.accountHolderName || multiStepContext.values?.beneficiaryDetails?.fullName || multiStepContext.values?.beneficiaryDetails?.firstName;

  const description = useMemo(() => {
    return t('IntTransfer.NewBenef.Description', {
      fullName: name,
    }).split(name);
  }, [name]);

  return (
    //     <View
    //   style={{
    //     backgroundColor: AppStylesV2.background_action, height: '100%', alignItems: 'center',
    //   }}>
    //   <AppHeader
    //     bgColor={AppStylesV2.primary}
    //     statusBarStyle={'light-content'}
    //     headerText={''}
    //   />
    //   <Icon
    //     name={'Success'}
    //     width={180}
    //     height={180}
    //     style={{
    //       marginTop: 42,
    //     }}
    //   />
    //   <Text
    //     size='42'
    //     color={AppStylesV2.content_inverted}
    //     weight={'bolder'}
    //     style={{marginTop: 32}}>
    //     {t('SuccessMsg.Title')}
    //   </Text>
    //   <Text
    //     align={'center'}
    //     weight={'bold'}
    //     size={'16'}
    //     color={AppStylesV2.content_inverted}
    //     style={{
    //       marginTop: 24, paddingHorizontal: 16,
    //     }}>
    //     {description[0]}
    //     <Text weight={'bold'} size={'16'} color={AppStylesV2.primary}>
    //       {' ' + name}
    //     </Text>
    //     {description[1]}
    //   </Text>
    //
    //   <View
    //     style={{
    //       width: '100%', alignItems: 'center', flex: 0, position: 'absolute', bottom: Platform.select({
    //         ios: 24, android: 0,
    //       }), paddingHorizontal: 16,
    //     }}>
    //     <Button
    //       type={'secondary'}
    //       label={t('TransferNow.Button')}
    //       // TODO : handle transfer flow
    //       action={() => {
    //         navigation.goBack();
    //         navigation.navigate(PrivateRoutes.DASHBOARD.SEND_MONEY_TO_INTERNATIONAL_BENEFICIARY, {
    //           beneficiaryId: multiStepContext.values.beneficiaryDetails.beneficiaryId,
    //         });
    //       }}
    //       containerStyle={{width: '100%'}}
    //     />
    //     <Button
    //       label={t('General.Done')}
    //       action={goDashboard}
    //       containerStyle={{width: '100%', marginTop: 8}}
    //     />
    //   </View>
    // </View>


    <View style={{width: '100%', height: '100%'}}>
      <SuccessScreenV2
        {...getTestId('SuccessScreen.9a83f7c9-22ac-44fd-a240-e57256835d66')}
        title={t('SuccessMsg.Title')}
        description={{text: description[0], text2: description[1], highlightedText: name, highlightMiddleText: true}}
        btn={{label: t('General.Done'), action: goDashboard}}
        secondaryButton={{
          label: t('TransferNow.Button'), action: () => {
            navigation.goBack();
            navigation.navigate(PrivateRoutes.DASHBOARD.SEND_MONEY_TO_INTERNATIONAL_BENEFICIARY_TRANSFER, {
              beneficiaryId: multiStepContext.values.beneficiaryDetails.beneficiaryId,
            });
          },
        }}
      />
    </View>

  );
};

//todo:delete
// <SuccessScreenV2
//     title={t('SuccessMsg.Title')}
//     description={{text:t('IntTransfer.NewBenef.Description', {
//         fullName: name,
//       })}}
//     btn={{label: t('General.Done'), action: goDashboard}}
//     secondaryButton={{label: t('ShareTransaction.Button'), action: () => {
//                 navigation.goBack();
//                 navigation.navigate(PrivateRoutes.DASHBOARD.SEND_MONEY_TO_INTERNATIONAL_BENEFICIARY, {
//                   beneficiaryId: multiStepContext.values.beneficiaryDetails.beneficiaryId,
//                 });
//               }}}
// />

{/*<View>*/
}
{/*  <Text*/
}
{/*      align={'center'}*/
}
{/*      weight={'bold'}*/
}
{/*      size={'16'}*/
}
{/*      color={AppStylesV2.content_inverted}*/
}
{/*      style={{}}>*/
}
{/*    {description[0]}*/
}
{/*    <Text weight={'bold'} size={'16'} color={AppStylesV2.primary}>*/
}
{/*      {' ' + name}*/
}
{/*    </Text>*/
}
{/*    {description[1]}*/
}
{/*  </Text>*/
}
{/*</View>*/
}
