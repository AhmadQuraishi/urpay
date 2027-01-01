// @flow

import type {Node} from 'react';

import React, {useEffect} from 'react';
import {StyleSheet, View} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import TextV2 from 'src/components/TextV2';
import {Switcher} from 'src/components/InputFieldsV2';
import PepFlowSheet from 'src/components/PepFlowSheet';
import {useSelector} from 'react-redux';
import {
  getPoiNumber,
  getUserConsumerId,
  getUserPoiNumber,
} from 'urpay/redux/redux.selectors';
import usePepFlow from 'src/hooks/usePepFlow';

type Props = {
  disabled?: boolean,
  onBlockChange?: (blocked: boolean) => void,
  onToggleStateChange?: (enabled: boolean) => void,
  source?: 'P' | 'R',
  label?: string,
  infoText?: string,
  initialRelated?: boolean,
};

const PepFlowSection = (props: Props): Node => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(createStyles);

  const userConsumerId: string = useSelector(getUserConsumerId);
  const userPoiNumber: string = useSelector(getUserPoiNumber);
  const loginPoiNumber: string = useSelector(getPoiNumber);

  const flow = usePepFlow({
    userConsumerId,
    userPoiNumber: userPoiNumber || loginPoiNumber,
    source: props.source,
    initialRelated: props.initialRelated,
  });

  useEffect(() => {
    if (typeof props.onBlockChange === 'function') {
      props.onBlockChange(flow.isPoliticalSelectionRequired);
    }
  }, [flow.isPoliticalSelectionRequired, props.onBlockChange]);

  useEffect(() => {
    if (typeof props.onToggleStateChange === 'function') {
      props.onToggleStateChange(flow.isPoliticallyRelated);
    }
  }, [flow.isPoliticallyRelated, props.onToggleStateChange]);

  return (
    <>
      <View style={styles.politicalToggleRow}>
        <TextV2
          size={14}
          align={'left'}
          weight={'light'}
          color={AppStylesV2.content_paragraph}
          style={styles.politicalToggleText}>
          {props.label}
        </TextV2>
        <Switcher
          value={flow.isPoliticallyRelated}
          onChange={flow.onPoliticalToggle}
          disabled={props.disabled}
        />
      </View>

      <PepFlowSheet flow={flow} infoText={props.infoText} />
    </>
  );
};

const createStyles = (AppStylesV2) =>
  StyleSheet.create({
    politicalToggleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 12,
      marginBottom: 24,
    },
    politicalToggleText: {
      flex: 1,
      marginRight: 12,
    },
  });

export default PepFlowSection;
