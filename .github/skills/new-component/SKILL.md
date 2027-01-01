---
name: new-component
description: "Add a new feature-specific component to an existing feature's components/ folder. Creates index.tsx + styles.ts following project conventions."
argument-hint: "Feature name and component name (e.g. familyWallet/memberBadge)"
---

# Add New Component to Existing Feature

Creates a component folder with index.tsx + styles.ts inside an existing feature's `components/` directory.

## When to Use

- Adding a reusable component scoped to an existing feature
- Need a component with `index.tsx` + `styles.ts` following project conventions

## Procedure

1. **Ask** the user for:
   - Feature name (existing feature under `src/v2/features/`)
   - Component name (PascalCase, e.g. `MemberBadge`)
   - A brief description of what the component renders (to define props)

2. **Create the component folder:**

```
src/v2/features/{featureName}/components/{componentName}/
├── index.tsx       # Component
└── styles.ts       # Styles
```

3. **Generate files:**

### `styles.ts`
```typescript
import {StyleSheet} from 'react-native';
import {AppStylesV2Type} from 'src/AppV2.style';

const styles = (appStylesV2: AppStylesV2Type) =>
  StyleSheet.create({
    container: {
      // component styles
    },
  });

export default styles;
```

### `index.tsx`
```typescript
import React from 'react';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

interface {ComponentName}Props {
  // define props based on user description
}

const {ComponentName}: React.FC<{ComponentName}Props> = ({/* props */}) => {
  const viewStyle = useStyle(styles);

  return (
    // Use only v2 components from src/v2/components/
    // Never import raw React Native primitives (View, Text, TouchableOpacity)
  );
};

export default React.memo({ComponentName});
```

## Rules

- **No raw React Native primitives** — use v2 components from `src/v2/components/` (`View`, `Text`, `Card`, `Button`, `Icon`, etc.).
- **No hardcoded colors** — use `appStylesV2.*` properties in styles.
- **Translation keys** passed as `{key: 'Feature.Component.Label'}` objects, never raw strings.
- **All callbacks** wrapped in `useCallback`.
- **All computed values** wrapped in `useMemo`.
- **Export** with `React.memo()`.
- **Props interface** defined in the same file or in a separate `types.ts` if complex.
- **No business logic** — components receive data and callbacks via props. State management or API calls belong in the screen's `controller.ts`.
- **TypeScript only** — all new files must be `.ts` / `.tsx`.

## Reference

See `src/v2/features/familyWallet/components/familyMemberCard/` for a working example.
