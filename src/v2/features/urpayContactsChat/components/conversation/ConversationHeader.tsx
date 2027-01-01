import React from 'react';
import Avatar from 'src/v2/components/atoms/avatar';
import Text, {LabelTranslationType} from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';

type Props = {
  styles: any;
  contactTitle: LabelTranslationType;
  contactSubtitle: string;
  onlineText: string;
  avatarImageName?: string;
  avatarText: string;
  contentInverted: string;
};

const ConversationHeader = ({
  styles,
  contactTitle,
  contactSubtitle,
  onlineText,
  avatarImageName,
  avatarText,
  contentInverted,
}: Props) => {
  return (
    <View style={styles.headerInfoRow}>
      <Avatar
        text={avatarText}
        imageName={avatarImageName}
        size="medium"
        backgroundColor={contentInverted}
        textColor={styles.headerAvatarText.color}
        style={styles.headerInfoAvatar}
        withBorder={false}
      />
      <View style={styles.headerInfoTextWrap}>
        <Text
          label={contactTitle}
          textSize="L"
          weight="bold"
          color={contentInverted}
          numberOfLines={1}
          style={styles.headerInfoTitle}
        />
        {contactSubtitle ? (
          <Text
            label={contactSubtitle}
            textSize="XS"
            color={contentInverted}
            numberOfLines={1}
            style={[styles.headerInfoSubtitle, {opacity: 0.82}]}
          />
        ) : null}
        <Text
          label={onlineText}
          textSize="XS"
          color={contentInverted}
          numberOfLines={1}
          style={[styles.headerInfoStatus, {opacity: 0.72}]}
        />
      </View>
    </View>
  );
};

export default React.memo(ConversationHeader);
