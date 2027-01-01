import React, {useCallback, useMemo} from 'react';
import Button from 'src/v2/components/atoms/button';
import InputField from 'src/v2/components/atoms/inputField';
import View from 'src/v2/components/atoms/view';

type Props = {
  styles: any;
  inputText: string;
  setInputText: (value: string) => void;
  sendMessage: () => void;
  disabled?: boolean;
};

const ConversationComposer = ({
  styles,
  inputText,
  setInputText,
  sendMessage,
  disabled = false,
}: Props) => {
  const isSendDisabled = useMemo(
    () => disabled || !inputText?.trim(),
    [disabled, inputText]
  );

  const onSend = useCallback(() => {
    if (isSendDisabled) {
      return;
    }
    sendMessage();
  }, [isSendDisabled, sendMessage]);

  return (
    <View style={styles.composerWrap}>
      <View style={styles.composerRow}>
        <InputField
          value={inputText}
          onTextChange={setInputText}
          placeholder={{key: 'chatV2.conversation.typeMessage'}}
          disabled={disabled}
          style={styles.composerInput}
        />

        <Button
          appearance="button_medium"
          type={isSendDisabled ? 'primary_disabled' : 'primary_default'}
          label={{key: 'chatV2.common.send'}}
          onPress={onSend}
          disabled={isSendDisabled}
          style={styles.sendBtn}
        />
      </View>
    </View>
  );
};

export default React.memo(ConversationComposer);
