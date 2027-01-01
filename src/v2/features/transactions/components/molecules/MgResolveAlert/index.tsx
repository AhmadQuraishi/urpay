import React from 'react';
import {useStyle} from 'src/Theme/useStyle';
import View from 'src/v2/components/atoms/view';
import Icon from 'src/v2/components/atoms/media/icon';
import Text from 'src/v2/components/atoms/text';
import styles from './style';
import {AppStylesV2} from 'src/AppV2.style';
import ButtonBase from 'src/v2/components/atoms/base/buttonBase';

type IMgResolveAlertProps = {
  openResolve: () => void;
};

export const MgResolveAlert = (props: IMgResolveAlertProps) => {
  const viewStyle = useStyle(styles);

  return (
    <View style={viewStyle.container}>
      <View style={viewStyle.iconContainer}>
        <Icon
          name="ResolveAlertTransactionDetail"
          width={20}
          height={20}
          fill={viewStyle.content_warning}
        />
      </View>
      <View style={viewStyle.textContainer}>
        <Text
          weight="medium"
          textSize="S"
          style={viewStyle.messageText}
          color={AppStylesV2.content_warning}
          label={{key: 'neopRemitt.WWU.Hint1'}}
        />
        <ButtonBase action={props.openResolve}>
          <Text
            textSize="S"
            weight="medium"
            color={AppStylesV2.content_warning}
            label={{key: 'transactions.tabHere'}}
            style={viewStyle.linkText}
          />
        </ButtonBase>
      </View>
    </View>
  );
};

export default React.memo(MgResolveAlert);
