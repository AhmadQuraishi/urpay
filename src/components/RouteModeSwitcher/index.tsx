import React, { useState, useCallback } from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  DeviceEventEmitter,
} from 'react-native';
import Env from '../../../env';
import AppContext from 'urpay/utils/AppContext';

export const ROUTE_MODE_KEY = 'ROUTE_MODE';
export const ROUTE_MODE_CHANGED_EVENT = 'ROUTE_MODE_CHANGED';

export type RouteMode = 'legacy' | 'v2';

export const getRouteMode = (): RouteMode => {
  const mode = AppContext.get(ROUTE_MODE_KEY, true);
  return mode === 'v2' ? 'v2' : 'legacy';
};

export const setRouteMode = (mode: RouteMode) => {
  AppContext.put(ROUTE_MODE_KEY, mode, true);
  DeviceEventEmitter.emit(ROUTE_MODE_CHANGED_EVENT, mode);
};

const RouteModeSwitcher = () => {
  const isSit = Env?.environmentValue?.toLowerCase() === 'sit';
  if (!isSit) {
    return null;
  }

  const [selected, setSelected] = useState<RouteMode>(getRouteMode());
  const [expanded, setExpanded] = useState(false);

  const onSelect = useCallback((mode: RouteMode) => {
    setSelected(mode);
    AppContext.put(ROUTE_MODE_KEY, mode, true);
    setExpanded(false);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Route Mode:</Text>
      <TouchableOpacity
        style={styles.dropdown}
        onPress={() => setExpanded(!expanded)}
      >
        <Text style={styles.dropdownText}>
          {selected === 'v2' ? 'Revamp (v2)' : 'Legacy (old)'}
        </Text>
        <Text style={styles.arrow}>{expanded ? '▲' : '▼'}</Text>
      </TouchableOpacity>
      {expanded && (
        <View style={styles.menu}>
          <TouchableOpacity
            style={[
              styles.option,
              selected === 'legacy' && styles.optionActive,
            ]}
            onPress={() => onSelect('legacy')}
          >
            <Text style={styles.optionText}>Legacy (urpay/routes)</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.option, selected === 'v2' && styles.optionActive]}
            onPress={() => onSelect('v2')}
          >
            <Text style={styles.optionText}>Revamp (v2/routes)</Text>
          </TouchableOpacity>
        </View>
      )}
      <Text style={styles.hint}>Restart required after change</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
    marginHorizontal: 16,
    marginVertical: 8,
    backgroundColor: '#1a1a2e',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e94560',
  },
  label: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 6,
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#16213e',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 6,
  },
  dropdownText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  arrow: {
    color: '#e94560',
    fontSize: 12,
  },
  menu: {
    marginTop: 4,
    backgroundColor: '#16213e',
    borderRadius: 6,
    overflow: 'hidden',
  },
  option: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  optionActive: {
    backgroundColor: '#0f3460',
  },
  optionText: {
    color: '#fff',
    fontSize: 13,
  },
  hint: {
    color: '#888',
    fontSize: 10,
    marginTop: 6,
    textAlign: 'center',
  },
});

export default RouteModeSwitcher;
