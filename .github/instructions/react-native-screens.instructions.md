---
description: "Use when creating or editing screen view files (index.tsx) inside feature screen folders. Enforces view-controller separation, screen template usage, and performance patterns."
applyTo: "src/v2/features/**/screens/**/index.tsx"
---

# Screen View Rules

## Root Component

Every screen must use a predefined template from `src/v2/components/templates/screens/` as its root:
- `Screen`, `ScreenWithForm`, `ScreenWithListView`, `ScreenWithScroll`, `ScreenWithMultiSteps`, `ScreenWithOTP`, `ScreenWithSuccess`, `ScreenWithSectionList`, `ScreenWithEnterAmount`, `ScreenWithTransferAmount`, `ScreenWithRadioGroup`, `ScreenWithIvr`, `ScreenWithVerificationCode`, `ScreenWithScanCard`, `ScreenWithFormik`, `ScreenWithMicroSite`

Never create a screen without one of these templates as the root.

## Required Imports

```typescript
import React, {useCallback, useMemo} from 'react';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
```

## Structure

```typescript
const ScreenName = () => {
  const { /* destructure controller return values */ } = useController();
  const viewStyle = useStyle(styles);

  // useCallback for render helpers
  // useMemo for derived values

  return (
    <ScreenTemplate
      headerProps={{
        headerLabel: {key: 'Feature.Screen.Header'},
        closeIndicator: 'POP',
      }}
      // ...template-specific props
    />
  );
};

export default React.memo(ScreenName);
```

## Rules

- **No business logic** — no API calls, no navigation, no state management. All of this belongs in `controller.ts`.
- **No raw React Native imports** — no `View`, `Text`, `TouchableOpacity`, `ScrollView`. Use v2 components from `src/v2/components/`.
- **All callbacks** wrapped in `useCallback`.
- **All computed values** wrapped in `useMemo`.
- **Translation keys** passed as `{key: 'namespace.screen.label'}` objects, never raw strings.
- **Export** with `React.memo()`.

## Reference

See `src/v2/features/familyWallet/screens/familyWalletDashboard/index.tsx` for a working example.
