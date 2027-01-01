import React from 'react';
import View from 'src/v2/components/atoms/view';
import ScreenWithSuccess from 'src/v2/components/templates/screens/screenWithSuccess';
import Text from 'src/v2/components/atoms/text';
import Avatar from 'src/v2/components/atoms/avatar';
import styles from './styles';
import useController from './useController';

export default function Success() {
  const {
    AppStylesV2,
    selectedContact,
    selectedEmployees,
    startLabel,
    endLabel,
    onDone,
  } = useController();

  return (
    <ScreenWithSuccess
      titleLabel={{key: 'SuccessMsg.Title'}}
      messageLabel={{key: 'neopMusaned.DelComplete.SuccessMsg'}}
      primaryButton={{label: {key: 'General.Done'}, onPress: onDone}}
      withDivider
      fitContent
      tight
      dividerOffsetY={256}>
      <View style={styles.content}>
        {selectedContact && (
          <View style={styles.row}>
            <Avatar size="small" text={selectedContact.fullName} />
            <View style={styles.rowText}>
              <Text
                label={{key: 'neopMusaned.DelConfirm.Section2'}}
                textSize="XS"
                weight="regular"
                color={AppStylesV2.content_paragraph}
              />
              <Text
                label={selectedContact.fullName}
                textSize="S"
                weight="medium"
                color={AppStylesV2.content_heading}
                numberOfLines={1}
              />
            </View>
          </View>
        )}

        <View style={styles.infoRow}>
          <Text
            label={{key: 'neopMusaned.DelConfirm.Section1'}}
            textSize="XS"
            weight="regular"
            color={AppStylesV2.content_paragraph}
          />
          <Text
            label={{
              key: 'neopMusaned.DelConfirm.Label',
              interpolationMap: {value: selectedEmployees.length},
            }}
            textSize="S"
            weight="medium"
            color={AppStylesV2.content_heading}
          />
        </View>

        <View style={styles.durationRow}>
          <View style={styles.durationCell}>
            <Text
              label={{key: 'neopMusaned.Delegation.Label1'}}
              textSize="XS"
              weight="regular"
              color={AppStylesV2.content_paragraph}
            />
            <Text
              label={startLabel}
              textSize="S"
              weight="medium"
              color={AppStylesV2.content_heading}
            />
          </View>
          <View style={styles.durationCell}>
            <Text
              label={{key: 'neopMusaned.Delegation.Label2'}}
              textSize="XS"
              weight="regular"
              color={AppStylesV2.content_paragraph}
            />
            <Text
              label={endLabel}
              textSize="S"
              weight="medium"
              color={AppStylesV2.content_heading}
            />
          </View>
        </View>
      </View>
    </ScreenWithSuccess>
  );
}
