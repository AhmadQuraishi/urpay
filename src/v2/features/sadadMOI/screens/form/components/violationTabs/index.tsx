import React from 'react';
import {memo, useCallback, useEffect, useMemo} from 'react';
import {useNavigation} from '@react-navigation/core';
import {RouteProp, useRoute} from '@react-navigation/native';
import {Field, useFormikContext} from 'formik';

import Title from 'src/v2/components/atoms/title';
import ChoiceBar, {
  IChoiceChipProps,
} from 'src/v2/components/organisms/choiceBar';
import {
  MOINavigationProp,
  MOIStackParamList,
} from 'src/v2/features/sadadMOI/routes/types';
import MOIUtils, {MOI_SERVICES} from 'src/v2/features/sadadMOI/util';
import {MOIFormValuesT} from 'src/v2/features/sadadMOI/util/types';
import type {SadadMOIServiceItemType} from 'src/v2/features/sadadMOI/api/moi.types';
import languageUtil from 'src/util/languageUtil';
import View from 'src/v2/components/atoms/view';
import styles from './styles';
import { useStyle } from 'src/Theme/useStyle';

const ViolationTabs: React.FC = () => {
  const {values} = useFormikContext<MOIFormValuesT>();
  const viewStyle = useStyle(styles);

  const navigation = useNavigation<MOINavigationProp>();
  const route = useRoute<RouteProp<MOIStackParamList, 'SadadMOIForm'>>();
  const {services, mode} = route.params || {};

  const onGetFields = useCallback(
    async (service: SadadMOIServiceItemType) => {
      const response = await MOIUtils.onGetServiceFields(
        service.serviceId,
        mode
      );
      navigation.setParams({fields: response.fields || []});
    },
    [mode, navigation]
  );

  useEffect(() => {
    navigation.setParams({fields: []});
    onGetFields(values.service);
  }, [values.service]);

  const list: IChoiceChipProps<SadadMOIServiceItemType>[] = useMemo(() => {
    return services!.map((service) => {
      const label = {
        [MOI_SERVICES.VIOLATOR_ID]: 'ViolatorID.Tab',
        [MOI_SERVICES.VIOLATION_ID]: 'ViolationID.Tab',
      }[service.serviceId];
      return {
        payload: service,
        label: label
          ? {key: label}
          : languageUtil.GetVariableTranslation({
              en: service.serviceNameEn,
              ar: service.serviceNameAr,
            }),
      };
    });
  }, [services]);

  return (
    <View style={viewStyle.container}>
      <Title label={{key: 'neoC&P.GovSVio.Title1'}} />
      <Field component={ChoiceBar} name={'service'} chipsList={list} />
    </View>
  );
};

export default memo(ViolationTabs);
