import React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {Field} from 'formik';

import {Tabs} from 'src/components/TabsV2/tabs';
import Tags from 'src/components/TagsV2';
import TextV2 from 'src/components/TextV2/TextV2';
import {PLAN_TYPE} from 'src/features/takaful/constants';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

import style from '../style';
const RepairType = (props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();

  const styles = useStyle(style);

  const isComprehensive = props.productCode === PLAN_TYPE.COMPREHENSIVE;
  const isFixedRepairType = !isComprehensive || props.outsideAgencyOnly;
  return (
    <View>
      <View style={styles.mainContainer}>
        <TextV2 size={24} align={'left'}>
          {t('Takaful.Custom1.Section2')}
        </TextV2>
      </View>
      <View style={isComprehensive ? null : {opacity: 0.5}}>
        <Field
          component={isFixedRepairType ? Tags : Tabs}
          value={props.activeRepairType}
          name={'repairType'}
          label={t('Takaful.TailerValue.Label2')}
          activeTab={props.activeRepairType}
          onPress={(index) => {
            if (isFixedRepairType) {
              return;
            }
            props.getPlans(
              index,
              props?.selectedAmount?.deductibleAmount || 2000
            );
            props.setActiveRepairType(index);
            props.setFieldValue('repairType', index);
          }}
          height={38}
          items={props?.tabs}
          type={'wrap'}
          {...(isFixedRepairType && {
            index: 0,
            text: props?.tabs?.[0].text,
            type: 'blue',
            bgColor: AppStylesV2.content_action,
            textColor: AppStylesV2.content_inverted,
            style: {width: 120, marginTop: 16, paddingVertical: 12},
          })}
        />
      </View>
    </View>
  );
};

export default RepairType;
