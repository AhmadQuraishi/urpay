import React, { useCallback, useMemo } from 'react';
import { useNavigation } from '@react-navigation/core';
import { useStyle } from 'src/Theme/useStyle';
import { useTheme } from 'src/Theme/useTheme';
import Card from 'src/v2/components/atoms/card';
import Icon from 'src/v2/components/atoms/media/icon';
import Image from 'src/v2/components/atoms/media/image';
import Text from 'src/v2/components/atoms/text';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import View from 'src/v2/components/atoms/view';
import Loader from 'src/v2/components/atoms/loader';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import VCashUtils from '../../utils';
import type { VCashServiceIDType } from '../../types';
import MilestoneRow from '../milestoneRow';
import styles from './styles';
import { useJourneyService } from '../../hooks/useJourneyService';

export interface VCashMilestoneCardProps {
  serviceId: VCashServiceIDType;
  mtoId?: string;
}

const VCashMilestoneCardContent = ({
  serviceId,
}: VCashMilestoneCardProps) => {
  const viewStyle = useStyle(styles);
  const { AppStylesV2 } = useTheme();
  const navigation = useNavigation<any>();
  const { service, loading, errorProps } = useJourneyService(serviceId);
  const { currentMilestoneRow: milestones } = useMemo(
    () => VCashUtils.GetMilestones(service?.milestones),
    [service?.milestones]
  );

  const openProgress = useCallback(() => {
    navigation.navigate(PrivateRoutes.V_CASH.ROOT, {
      screen: PrivateRoutes.V_CASH.PROGRESS_DETAILS,
      params: { serviceId },
    });
  }, [navigation, serviceId]);

  if (errorProps) {
    return null;
  }

  return (
    <Card style={viewStyle.card}>
      {loading ? (
        <Loader />
      ) : (
        service && (
          <>
            <View style={viewStyle.watermark}>
              <Image
                name="VCashRulesAvatar"
                width={90}
                height={94}
                resizeMode="cover"
              />
            </View>
            <TouchableOpacity onPress={openProgress} style={viewStyle.heading}>
              <Text
                label={{ key: service.labelKey }}
                textSize="M"
                weight="medium"
                color={AppStylesV2.content_heading}
                style={viewStyle.title}
              />
              {/*<View style={viewStyle.arrowContainer}>*/}
              {/*  <Icon*/}
              {/*    name="ArrowRight2"*/}
              {/*    width={7}*/}
              {/*    height={14}*/}
              {/*    fill={AppStylesV2.content_heading}*/}
              {/*    style={viewStyle.arrow}*/}
              {/*  />*/}
              {/*</View>*/}
            </TouchableOpacity>
            <MilestoneRow milestones={milestones} />
          </>
        )
      )}
    </Card>
  );
};

const VCashMilestoneCard = (props: VCashMilestoneCardProps) => {
  if (!VCashUtils.IsServiceEnabled(props.serviceId, props.mtoId)) {
    return null;
  }

  return <VCashMilestoneCardContent {...props} />;
};

export default React.memo(VCashMilestoneCard);
