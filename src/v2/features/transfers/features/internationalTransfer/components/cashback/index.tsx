import React, {useRef, useCallback, useMemo} from 'react';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import Card from 'src/v2/components/atoms/card';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import {
  BUTTON_TYPES,
  BUTTON_APPEARANCE,
} from 'src/v2/components/atoms/button/constants';
import View from 'src/v2/components/atoms/view';
import {styles} from './styles';
import {useController} from './useController';
import CashbackDetailsModal, {
  ICashbackDetailsModalRef,
} from './cashbackDetailsModal';
import Loader from 'src/v2/components/atoms/loader';
import {CARD_SHADOW_STYLES} from 'src/v2/components/atoms/card/constants';
import Icon from 'src/v2/components/atoms/media/icon';
import {isSmallDevice} from 'src/util/dimensionsUtil';

export interface ICashbackProps {
  style?: Record<string, unknown>;
}

const Cashback: React.FC<ICashbackProps> = ({style}) => {
  const {AppStylesV2} = useTheme();
  const viewStyle = useStyle(styles);
  const detailsModalRef = useRef<ICashbackDetailsModalRef>(null);

  const {
    cashbackResponse,
    loading,
    parsedData,
    achievedCashback,
    amountCashback,
    isPercentCashback,
    cashbackPercentage,
  } = useController();

  const handleMoreDetails = useCallback(() => {
    detailsModalRef.current?.open();
  }, []);

  const modalData = useMemo(() => {
    return parsedData;
  }, [parsedData]);

  const cardStyle = useMemo(
    () => ({
      ...viewStyle.card,
      marginTop: isSmallDevice ? 4 : 24,
    }),
    [viewStyle.card]
  );

  if (!cashbackResponse || parsedData.length === 0) {
    return null;
  }

  return (
    <>
      <Card style={[cardStyle, style]} type={CARD_SHADOW_STYLES.M}>
        <View style={viewStyle.content} skeleton={loading}>
          <Icon
            name="gift#Revamp"
            width={20}
            height={20}
            fill={AppStylesV2.softOrange}
          />
          {/* <View style={viewStyle.textContainer}> */}
          <Text
            label={{
              key: 'InTrans.CashBF.Title1',
            }}
            textSize="S"
            weight="regular"
            color={AppStylesV2.content_heading}
            style={viewStyle.hintText}
          />
          <Button
            label={{key: 'MoreDetails.Button'}}
            onPress={handleMoreDetails}
            type={BUTTON_TYPES.SECONDARY_DEFAULT}
            appearance={BUTTON_APPEARANCE.SMALL}
          />
        </View>
      </Card>
      <CashbackDetailsModal
        ref={detailsModalRef}
        data={modalData}
        achievedCashback={achievedCashback}
        amountCashback={amountCashback}
        isPercentCashback={isPercentCashback}
        cashbackPercentage={cashbackPercentage}
      />
    </>
  );
};

export default React.memo(Cashback);
