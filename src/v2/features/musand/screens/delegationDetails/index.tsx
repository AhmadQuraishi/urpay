import React, {useCallback} from 'react';
import ScrollContainer from 'src/v2/components/atoms/scrollContainer';
import View from 'src/v2/components/atoms/view';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import Text from 'src/v2/components/atoms/text';
import CellView from 'src/v2/components/molecules/cellView';
import {Util} from 'urpay/utils';
import styles from './styles';
import useController from './useController';
import type {DelegationParticipant} from './types';

export default function DelegationDetails() {
  const {AppStylesV2} = useTheme();
  const viewStyle = useStyle(styles);
  const {
    isToMe,
    detailsLoading,
    payer,
    delegatedTo,
    participants,
    duration,
    footerProps,
    onParticipantPress,
  } = useController();

  const renderPersonRow = useCallback(
    (skeleton?: boolean) => {
      const p = isToMe ? payer : delegatedTo;
      return (
        <CellView
          id="person"
          avatar={{
            imageName: p?.image ?? '',
            size: 'medium',
            text: p?.fullName ?? '',
            badgeIconName: 'UrpayBadge',
            backgroundColor: Util.Functions.GetNameBgColor(p?.fullName ?? ''),
            skeleton,
          }}
          title={p?.fullName ?? ''}
          subtitle={p?.phone ?? ''}
          skeleton={skeleton}
          contentStyle={viewStyle.cellContent}
        />
      );
    },
    [isToMe, payer, delegatedTo]
  );

  const renderEmployeeRow = useCallback(
    (participant: DelegationParticipant, onPress?: () => void) => (
      <CellView
        key={participant.id}
        id={participant.id}
        avatar={{
          imageName: participant.image ?? '',
          size: 'medium',
          text: participant.name,
          badgeIconName: 'UrpayBadge',
          backgroundColor: Util.Functions.GetNameBgColor(participant.name),
        }}
        title={participant.name}
        subtitle={
          participant.occupationNameEn ??
          participant.occupationName ??
          undefined
        }
        amount={Util.Functions.MoneyFormat(participant.payrollAmt, 2)}
        currency="SAR"
        onPress={onPress ? () => onPress() : undefined}
        contentStyle={viewStyle.cellContent}
      />
    ),
    []
  );

  return (
    <ScreenWithScroll
      headerProps={{
        headerLabel: {key: 'neopMusaned.Delegation.Header'},
        closeIndicator: 'POP',
      }}
      footerProps={footerProps}>
      <>
        {/* Person section — always shown during loading */}
        <Text
          label={{
            key: isToMe
              ? 'neopMusaned.Delegation.Section1'
              : 'neopMusaned.DelDetails.Section1',
          }}
          textSize="S"
          weight="regular"
          color={AppStylesV2.content_heading}
          style={viewStyle.sectionTitle}
          skeleton={detailsLoading}
        />
        <View skeleton={detailsLoading} style={viewStyle.card}>
          {renderPersonRow(detailsLoading)}
        </View>

        {/* Participants section — shown when data is available */}
        {participants.length > 0 && (
          <>
            <Text
              label={{key: 'neopMusaned.Delegation.Section2'}}
              textSize="S"
              weight="regular"
              color={AppStylesV2.content_heading}
              style={viewStyle.sectionTitle}
            />
            {isToMe ? (
              <ScrollContainer
                style={
                  participants.length > 3
                    ? viewStyle.toMeEmployeesScroll
                    : undefined
                }
                contentStyle={[viewStyle.card, viewStyle.employeesListStack]}>
                {participants.map((p) => renderEmployeeRow(p))}
              </ScrollContainer>
            ) : (
              <View style={[viewStyle.card, viewStyle.employeesListStack]}>
                {participants.map((p) =>
                  renderEmployeeRow(p, () => onParticipantPress(p))
                )}
              </View>
            )}
          </>
        )}

        {/* Duration section — always shown during loading */}
        <Text
          label={{
            key: isToMe
              ? 'neopMusaned.Delegation.Section3'
              : 'neopMusaned.DelDetails.Section3',
          }}
          textSize="S"
          weight="regular"
          color={AppStylesV2.content_heading}
          style={viewStyle.sectionTitle}
          skeleton={detailsLoading}
        />
        <View style={viewStyle.card} skeleton={detailsLoading}>
          <View style={viewStyle.durationField}>
            <Text
              label={{key: 'neopMusaned.Delegation.Label1'}}
              textSize="XS"
              weight="regular"
              color={AppStylesV2.content_paragraph}
              skeleton={detailsLoading}
            />
            <Text
              label={duration?.startLabel ?? ''}
              textSize="S"
              weight="regular"
              color={AppStylesV2.content_heading}
              skeleton={detailsLoading}
            />
          </View>
          <View style={viewStyle.divider} />
          <View>
            <Text
              label={{key: 'neopMusaned.Delegation.Label2'}}
              textSize="XS"
              weight="regular"
              color={AppStylesV2.content_paragraph}
              skeleton={detailsLoading}
            />
            <Text
              label={duration?.endLabel ?? ''}
              textSize="S"
              weight="regular"
              color={AppStylesV2.content_heading}
              skeleton={detailsLoading}
            />
          </View>
        </View>
      </>
    </ScreenWithScroll>
  );
}
