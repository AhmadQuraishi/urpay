---
description: "Use when creating or editing controller files (controller.ts) inside feature screen folders. Enforces useController hook pattern, API calls, navigation, and performance wrapping."
applyTo: "src/v2/features/**/screens/**/controller.ts"
---

# Controller Rules

## Structure

Every controller exports a single `useController` hook as the default export:

```typescript
import {useCallback, useMemo, useState, useEffect} from 'react';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

const useController = () => {
  const navigation = useNavigation<any>();

  // State
  const [data, setData] = useState([]);

  // API calls — wrapped in useCallback
  const fetchData = useCallback(async () => {
    // use project API layer
  }, []);

  // Navigation — wrapped in useCallback
  const navigateToNext = useCallback(() => {
    navigation.navigate(PrivateRoutes.FEATURE.SCREEN_NAME);
  }, [navigation]);

  // Computed values — wrapped in useMemo
  const isValid = useMemo(() => data.length > 0, [data]);

  return {fetchData, navigateToNext, isValid, data};
};

export default useController;
```

## Rules

- **Single hook export** — `export default useController`.
- **All functions** wrapped in `useCallback` with correct dependency arrays.
- **All derived/computed values** wrapped in `useMemo`.
- **Navigation** uses `useNavigation<any>()` from `@react-navigation/core` with `PrivateRoutes.*` constants from `src/v2/routes/RoutesList`.
- **API calls** go here, not in the view. Use the project's API layer.
- **Return object** contains everything the view needs — state, callbacks, computed values.
- **No JSX** — controllers never render UI.

## Reference

See `src/v2/features/familyWallet/screens/familyWalletDashboard/controller.ts` for a working example.
