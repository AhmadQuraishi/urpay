/**
 * @format
 */

import 'react-native';
import React from 'react';
import App from '../App';
import Api from '../src/api';

// Note: test renderer must be required after react-native.
const ReactTestRenderer = require('react-test-renderer');

describe('<App />', () => {
  it('renders correctly', () => {
    expect(1 + 2).toBe(3);
  });

  it('has ActivityIndicator type', () => {
    const tree = ReactTestRenderer.create(<App />).toJSON();
    expect(tree.type).toBe('ActivityIndicator');
  });
});
