---
name: new-screen
description: "Add a new screen to an existing feature with view-controller-style files: index.tsx, controller.ts, styles.ts. Use when adding a screen to an existing feature under src/v2/features/."
argument-hint: "Feature name and screen name (e.g. familyWallet/memberSettings)"
---

# Add New Screen to Existing Feature

Creates a screen folder with the 3-file view-controller-style pattern inside an existing feature.

## When to Use

- Adding a new screen to an existing feature
- Need index.tsx + controller.ts + styles.ts following project conventions

## Procedure

1. **Ask** the user for:
   - Feature name (existing feature under `src/v2/features/`)
   - Screen name (camelCase, e.g. `memberSettings`)
   - Which screen template to use — pick from:
     - `Screen` — Generic screen with header/footer
     - `ScreenWithForm` — Form submission with FormBuilder
     - `ScreenWithListView` — Paginated list rendering
     - `ScreenWithScroll` — Scrollable content
     - `ScreenWithMultiSteps` — Step-by-step wizard flows
     - `ScreenWithOTP` — OTP verification
     - `ScreenWithSuccess` — Completion/success screens
     - `ScreenWithSectionList` — Section-grouped lists
     - `ScreenWithEnterAmount` — Currency/amount input
     - `ScreenWithTransferAmount` — Transfer amount entry
     - `ScreenWithRadioGroup` — Radio selection screens
     - `ScreenWithIvr` — IVR call integration
     - `ScreenWithVerificationCode` — Verification code entry
     - `ScreenWithScanCard` — Card scanning
     - `ScreenWithMicroSite` — Embedded web content

2. **Create the screen folder:**

```
src/v2/features/{featureName}/screens/{screenName}/
├── index.tsx       # View
├── controller.ts   # Controller
└── styles.ts       # Styles
```

3. **Generate files:**

### `controller.ts`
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

### `styles.ts`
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

### `index.tsx`

Adapt based on the chosen screen template:

**For `Screen` / `ScreenWithScroll`:**
```typescript
import React from 'react';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import Screen from 'src/v2/components/templates/screens/screen';

const {ScreenName} = () => {
  const {} = useController();
  const viewStyle = useStyle(styles);

  return (
    <Screen
      headerProps={{
        headerLabel: {key: '{Feature}.{Screen}.Header'},
        closeIndicator: 'POP',
      }}
    >
      {/* Content */}
    </Screen>
  );
};

export default React.memo({ScreenName});
```

**For `ScreenWithForm`:**
```typescript
import React from 'react';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';

const {ScreenName} = () => {
  const {formConfig, handleSubmit} = useController();
  const viewStyle = useStyle(styles);

  return (
    <ScreenWithForm
      formConfig={formConfig}
      onSubmit={handleSubmit}
      headerProps={{
        headerLabel: {key: '{Feature}.{Screen}.Header'},
        closeIndicator: 'POP',
      }}
    />
  );
};

export default React.memo({ScreenName});
```

**For `ScreenWithListView`:**
```typescript
import React, {useCallback} from 'react';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import ScreenWithListView from 'src/v2/components/templates/screens/screenWithListView';

const {ScreenName} = () => {
  const {fetchData} = useController();
  const viewStyle = useStyle(styles);

  const renderItem = useCallback((item: any) => {
    return null; // Replace with item component
  }, []);

  return (
    <ScreenWithListView
      fetchData={fetchData}
      renderItem={renderItem}
      headerProps={{
        headerLabel: {key: '{Feature}.{Screen}.Header'},
        closeIndicator: 'POP',
      }}
      emptyViewProps={{
        titleKey: {key: '{Feature}.{Screen}.Empty.Title'},
        subTitleKey: {key: '{Feature}.{Screen}.Empty.Description'},
      }}
    />
  );
};

export default React.memo({ScreenName});
```

4. **Register the screen** in the feature's route file under `{feature}/routes/`.

5. **Remind** the user to add a route constant in `src/v2/routes/RoutesList.js` if one doesn't exist yet.

## Reference

See `src/v2/features/familyWallet/screens/familyWalletDashboard/` for a complete working example.
