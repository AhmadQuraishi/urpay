import React from 'react';
import {ActivityIndicator} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import View from 'src/v2/components/atoms/view';
import Card from 'src/v2/components/atoms/card';
import Avatar from 'src/v2/components/atoms/avatar';
import Text from 'src/v2/components/atoms/text';
import SubTitle from 'src/v2/components/atoms/subTitle';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import Icon from 'src/v2/components/atoms/media/icon';
import ProgressPill from '../../../../components/progressBar';
import {PrivateRoutes as PRV_Routes} from 'src/v2/routes/RoutesList';
import {getTranslatedSalaryType} from '../../../../utils/utils';
import DuePaymentItem from '../DuePaymentItem';
import useController from './useController';
import styles from './styles';
import {ScheduledPaymentCardProps} from './types';

const ScheduledPaymentCard = ({
  item,
  getFormattedScheduledStatus,
  navigation,
}: ScheduledPaymentCardProps) => {
  const {
    expanded,
    loadingDue,
    duePayments,
    payDetails,
    status,
    pillColors,
    canExpand,
    onToggle,
    AppStylesV2,
  } = useController(item, getFormattedScheduledStatus);

  return (
    <Card style={styles.card}>
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() =>
          navigation.navigate(PRV_Routes.MUSAND.SCHEDULED_SALARY_DETAILS, {
            details: item,
          })
        }>
        <View style={styles.header}>
          <Avatar
            text={payDetails?.laborName}
            size="small"
            badgeIconName="UrpayBadge"
          />
          <View style={styles.info}>
            <View style={styles.nameRow}>
              <Text
                label={payDetails?.laborName ?? ''}
                textSize="S"
                style={styles.name}
                numberOfLines={1}
              />
            </View>
            <View style={styles.subtitleRow}>
              <SubTitle
                label={getTranslatedSalaryType(payDetails?.salaryType)}
                textSize="XXS"
              />
              <SubTitle label=" • " />
              <SubTitle
                label={{key: status?.key ?? ''}}
                color={status?.color}
                textSize="XXS"
              />
            </View>
          </View>
          <View style={styles.amountCol}>
            <AmountLabel
              amount={item?.amount ?? 0}
              amountSize="M"
              currencySize="XS"
              decimalSize="XS"
            />
            <Text
              label={{key: 'UiMusaned.Scheduled.Label2'}}
              textSize="XXS"
              color={AppStylesV2.content_paragraph}
            />
          </View>
        </View>
      </TouchableOpacity>

      <ProgressPill
        value={item?.successDuePaymentsCount ?? 0}
        total={item?.totalPayments ?? 0}
        fillColor={pillColors.fill}
        trackColor={pillColors.track}
        textColor={pillColors.textColor}
        style={styles.pill}
      />

      {expanded && (
        <View style={styles.dueSection}>
          <Text
            label={{key: 'Musaned.SchedSal.Title1'}}
            textSize="L"
            style={styles.dueTitle}
          />
          {loadingDue ? (
            <ActivityIndicator
              size="small"
              color={AppStylesV2.content_paragraph}
              style={styles.loader}
            />
          ) : (
            duePayments.map((payment, idx) => (
              <DuePaymentItem
                key={idx}
                payment={payment}
                payDetails={payDetails}
                navigation={navigation}
              />
            ))
          )}
        </View>
      )}
      {canExpand && (
        <TouchableOpacity
          onPress={onToggle}
          activeOpacity={0.7}
          style={styles.chevron}>
          <Icon
            name={expanded ? 'UpArrow' : 'DownArrow'}
            width={20}
            height={20}
            fill={AppStylesV2.content_paragraph}
          />
        </TouchableOpacity>
      )}
    </Card>
  );
};

export default ScheduledPaymentCard;
