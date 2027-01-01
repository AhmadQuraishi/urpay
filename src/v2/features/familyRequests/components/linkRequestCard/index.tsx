import React, {useCallback, useMemo, useState} from 'react';
import {useSelector} from 'react-redux';
import {getUserTierCode} from 'urpay/redux/redux.selectors';
import View from 'src/v2/components/atoms/view';
import Text from 'src/v2/components/atoms/text';
import Button from 'src/v2/components/atoms/button';
import IconButton from 'src/v2/components/atoms/iconButton';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {FamilyRequestItem} from '../../api/types';
import {actionsList} from '../../utils/actionList';
import {getStatusColor} from '../../utils/getStatusColor';
import {requestDetails} from '../../utils/requestDetails';
import {formatRequestDate} from '../../utils/formatRequestTime';
import DetailItem from '../detailItem';
import styles from './styles';

type LinkRequestCardProps = {
  item: FamilyRequestItem;
  onApprovePress: () => void;
  onRejectPress: () => void;
  onCancelPress: () => void;
  isReceiver: boolean;
  activeTabIndex: number;
};

const LinkRequestCard: React.FC<LinkRequestCardProps> = ({
  item,
  isReceiver,
  onApprovePress,
  onCancelPress,
  onRejectPress,
  activeTabIndex,
}) => {
  const viewStyles = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const [isViewDetails, setViewDetails] = useState(false);
  const tierCode = useSelector(getUserTierCode);

  const listData = useMemo(
    () =>
      actionsList(
        item,
        isReceiver,
        onApprovePress,
        onRejectPress,
        onCancelPress,
      ),
    [item, isReceiver, onApprovePress, onRejectPress, onCancelPress],
  );

  const isCancelRequest = useMemo(
    () => item.status === 'PENDING' || item.status === 'APPROVED',
    [item.status],
  );

  const {status, color} = useMemo(
    () => ({
      status:
        item.type === 'LINK_TO_FAMILY'
          ? `family.${item.status}`
          : `family.DELINK.${item.status}`,
      color:
        activeTabIndex === 0
          ? AppStylesV2.content_paragraph
          : getStatusColor(item.status, AppStylesV2),
    }),
    [item.status, item.type, activeTabIndex, AppStylesV2],
  );

  const onViewDetailsPress = useCallback(() => setViewDetails(c => !c), []);

  const requestDetailsData = useMemo(() => requestDetails(item), [item]);

  return (
    <View style={viewStyles.container}>
      <View style={viewStyles.headerContainer}>
        <View>
          <Text
            label={item.requesterFirstNameAr}
            textSize="M"
            color={AppStylesV2.content_heading}
            style={viewStyles.status}
          />
          <Text
            label={{
              key: 'RequestDaate.Hnt',
              interpolationMap: {date: formatRequestDate(item.createDateTime)},
            }}
            textSize="XS"
            color={AppStylesV2.content_paragraph}
            style={viewStyles.status}
          />
        </View>
        <Text label={{key: status}} textSize="S" color={color} style={viewStyles.status} />
      </View>
      <View style={viewStyles.bottomContainer}>
        {isCancelRequest && tierCode === 'FAMILY' ? (
          <View style={viewStyles.buttonContainer}>
            <Button
              onPress={onCancelPress}
              type="primary_default"
              appearance="button_medium"
              label={{key: 'CancelRequest.Button'}}
            />
          </View>
        ) : null}
        <View style={viewStyles.buttonContainer}>
          <Button
            onPress={onViewDetailsPress}
            type="secondary_default"
            appearance="button_medium"
            label={{key: 'ViewDetails.Button'}}
          />
        </View>
      </View>
      {isViewDetails ? (
        <View style={viewStyles.detailsContainer}>
          {requestDetailsData.map((row, index) =>
            row.label === 'line' ? (
              <View key={`line-${index}`} style={viewStyles.separator} />
            ) : (
              <DetailItem
                key={`row-${index}`}
                label={row.label}
                value={row.value}
                pageSpace={0}
              />
            ),
          )}
          <View style={viewStyles.actionsContainer}>
            {listData.map((action, index) => (
              <IconButton
                key={`action-${index}`}
                iconName={action.icon}
                label={action.label}
                onPress={action.action}
                style={viewStyles.actionCard}
              />
            ))}
          </View>
        </View>
      ) : null}
    </View>
  );
};

export default React.memo(LinkRequestCard);
