import React, { useMemo } from 'react';
import CardWithDetails from 'src/v2/components/organisms/cardDetails';
import { ICellViewProps } from 'src/v2/components/molecules/cellView';
import { getMemberDisplayName } from '../../../../utils/transformers';
import { getAvatarProps } from '../../../../hooks/useQattaAvatar';

export interface Participant {
    mobile: string;
    fullName: string;
    profilePicture?: string;
    isCurrentUser?: boolean;
    isURPay?: boolean;
}

export interface ParticipantsListProps {
    participants: Participant[];
    splitMode: 'equal' | 'custom';
    splitAmounts: Record<string, string>;
    onAmountChange?: (mobile: string, value: string) => void;
}

const ParticipantsList: React.FC<ParticipantsListProps> = ({
    participants,
    splitMode,
    splitAmounts,
    onAmountChange,
}) => {
    const participantsData: ICellViewProps[] = useMemo(() => {
        return participants.map((participant) => ({
            id: participant.mobile,
            avatar: {
                ...getAvatarProps({ type: 'person', name: participant.fullName, profilePicture: participant.profilePicture }),
                badgeIconName: participant.isURPay ? 'UrpayBadge' : undefined,
                badgeSize: 'small' as const,
            },
            title: getMemberDisplayName(participant.fullName, !!participant.isCurrentUser),
            subtitle: participant.mobile,
            amountInput: {
                initialValue: splitAmounts[participant.mobile] || undefined,
                onChangeText: (value) => onAmountChange?.(participant.mobile, value),
                disabled: splitMode === 'equal',
                autoFocus: false,
                isDecimal: true,
                textSize: 'M' as const,
                currencySize: 'M' as const,
            },
            amountInputStyle: {
                borderBottomWidth: splitMode === 'equal' ? 0 : 1,
            },
        }));
    }, [participants, splitMode, splitAmounts, onAmountChange]);

    return (
        <CardWithDetails
            data={participantsData}
            withCard={true}
        />
    );
};

export default React.memo(ParticipantsList);