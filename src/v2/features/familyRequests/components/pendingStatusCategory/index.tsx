import React from 'react';
import View from 'src/v2/components/atoms/view';
import Button from 'src/v2/components/atoms/button';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

type PendingStatusCategoryProps = {
  handleAcceptRequest: () => Promise<void> | void;
  handleReject: () => void;
  handleCancelRequest: () => Promise<void> | void;
  isKidAccount: boolean;
};

const PendingStatusCategory: React.FC<PendingStatusCategoryProps> = ({
  handleAcceptRequest,
  handleReject,
  handleCancelRequest,
  isKidAccount,
}) => {
  const viewStyles = useStyle(styles);

  if (isKidAccount) {
    return (
      <View style={viewStyles.cancelButton}>
        <Button
          label={{key: 'CancelRequest.Button'}}
          onPress={handleCancelRequest}
          type="primary_default"
        />
      </View>
    );
  }

  return (
    <View style={viewStyles.button}>
      <Button
        label={{key: 'Reject.Button'}}
        onPress={handleReject}
        type="secondary_default"
      />
      <View style={viewStyles.spacing} />
      <Button
        label={{key: 'Approve.Button'}}
        onPress={handleAcceptRequest}
        type="primary_default"
      />
    </View>
  );
};

export default React.memo(PendingStatusCategory);
