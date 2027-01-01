//@flow
import * as React from 'react';
import {useState} from 'react';
import {useTranslation} from 'react-i18next';
import {ScrollView, View} from 'react-native';

import {PageSpace, TextV2 as Text} from 'src/components';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import languageUtil from 'src/util/languageUtil';
import type {TakafulPlanType} from 'src/features/takaful/api/takaful.types';

import Bullet from '../../../components/bullet/bullet';
import {PLAN_DETAILS} from '../../../constants';
import style from '../styles';

type Props = {
  plan: TakafulPlanType,
  itemWidth: number,
  itemHeight: number,
};

const PlanItem = (props: Props): React.Node => {
  const styles = useStyle(style);
  const {AppStylesV2} = useTheme();
  const [textHight, setTextHight] = useState(0);

  const {plan, itemWidth, itemHeight} = props;
  const {productCode, shortNameAr, shortNameEn, longName, benefits} = plan;

  const {t} = useTranslation();

  const scrolledHight = itemHeight - 25 * 3 - 30;

  const renderBenefit = (benefit, index) => {
    const {benefitNameAr, benefitNameEn} = benefit || {};
    return (
      <View style={styles.listItem} key={index}>
        <Bullet />
        <Text
          onLayout={(event) => {
            setTextHight(event.nativeEvent.layout.height);
          }}
          size={16}
          color={AppStylesV2.content_inverted}
          weight={'regular'}
          style={styles.listText}>
          {languageUtil.GetVariableTranslation({
            en: benefitNameEn,
            ar: benefitNameAr,
          })}
        </Text>
      </View>
    );
  };
  return (
    <View
      style={[
        styles.mainContainer,
        {
          backgroundColor: PLAN_DETAILS[productCode]?.colors,
          width: itemWidth - AppStylesV2.page_padding,
          height: itemHeight,
        },
      ]}>
      <Text color={AppStylesV2.content_inverted} size={24} weight={'regular'}>
        {languageUtil.GetVariableTranslation({
          en: shortNameEn,
          ar: shortNameAr,
        })}
      </Text>
      <PageSpace size={5} />
      <Text color={AppStylesV2.neutrals_50} size={14} weight={'light'}>
        {t(PLAN_DETAILS[productCode]?.desc)}
      </Text>
      <PageSpace size={5} />
      {benefits?.length >= parseInt(scrolledHight / (textHight + 30)) ? (
        <ScrollView
          style={styles.listContainer}
          showsVerticalScrollIndicator={false}
          overScrollMode="never">
          {benefits.map(renderBenefit)}
        </ScrollView>
      ) : (
        <View style={styles.listContainer}>{benefits.map(renderBenefit)}</View>
      )}
    </View>
  );
};

export default PlanItem;
