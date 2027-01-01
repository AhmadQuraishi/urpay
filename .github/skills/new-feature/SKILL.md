---
name: new-feature
description: "Scaffold a new feature folder with the standard structure: api, components, routes, screens, utils, and types. Use when creating a new feature module under src/v2/features/."
argument-hint: "Feature name in camelCase (e.g. moneyTransfer)"
---

# Scaffold New Feature

Creates a complete feature folder under `src/v2/features/{featureName}/` following project conventions.

## When to Use

- Starting a new feature from scratch
- Need the full folder structure with a default screen

## Procedure

1. **Ask** the user for:
   - Feature name (camelCase, e.g. `moneyTransfer`)
   - First screen name (camelCase, e.g. `transferDashboard`)
   - Which screen template to use (default: `Screen`)

2. **Create the folder structure:**

```
src/v2/features/{featureName}/
├── api/
│   └── index.ts
├── components/
│   └── (empty — feature-specific components go here)
├── routes/
│   └── routes.{featureName}.tsx
├── screens/
│   └── {screenName}/
│       ├── index.tsx
│       ├── controller.ts
│       └── styles.ts
├── utils/
│   └── index.ts
└── types/
    └── index.ts
```

3. **Generate files with these templates:**

### `api/index.ts`
```typescript
// API service calls for {featureName}
```

### `types/index.ts`
```typescript
// TypeScript interfaces for {featureName}
```

### `utils/index.ts`
```typescript
// Utility functions for {featureName}
```

### `screens/{screenName}/controller.ts`
```typescript
import {useCallback} from 'react';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

const useController = () => {
  const navigation = useNavigation<any>();

  return {};
};

export default useController;
```

### `screens/{screenName}/styles.ts`
```typescript
import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: appStylesV2.background_default,
      padding: appStylesV2.page_padding,
    },
  });

export default styles;
```

### `screens/{screenName}/index.tsx`
```typescript
import React from 'react';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import Screen from 'src/v2/components/templates/screens/screen';
// Replace Screen with the chosen template

const {ScreenName} = () => {
  const {} = useController();
  const viewStyle = useStyle(styles);

  return (
    <Screen
      headerProps={{
        headerLabel: {key: '{FeatureName}.{ScreenName}.Header'},
        closeIndicator: 'POP',
      }}
    >
      {/* Screen content */}
    </Screen>
  );
};

export default React.memo({ScreenName});
```

### `routes/routes.{featureName}.tsx`
```typescript
import {createStackNavigator} from '@react-navigation/stack';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {ScreenName} from '../screens/{screenName}';
// NOTE: Use default import since screens export with `export default React.memo(...)`
// e.g. import TransferDashboard from '../screens/transferDashboard';

const Stack = createStackNavigator();

export const {FeatureName}Routes = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen
      name={PrivateRoutes.{FEATURE}.{SCREEN}}
      component={{ScreenName}}
    />
  </Stack.Navigator>
);
```

4. **Remind** the user to register the route constant in `src/v2/routes/RoutesList.js` under `PrivateRoutes`.

## Reference

See `src/v2/features/familyWallet/` for the complete exemplary feature structure.
