# urpay-consumer — React Native Project Guidelines

## Language

- All files must be TypeScript (`.ts` / `.tsx`). Never create `.js` files.

## Architecture: View-Controller-Style

Every screen is a folder with exactly 3 files:

```
src/v2/features/{featureName}/screens/{screenName}/
├── index.tsx       # View — UI rendering only
├── controller.ts   # Controller — business logic (useController hook)
└── styles.ts       # Styles — factory function using AppStylesV2
```

- **View (`index.tsx`)**: Imports `useController` and `useStyle`. Renders a predefined screen template. No business logic, API calls, or navigation logic here.
- **Controller (`controller.ts`)**: Exports a `useController` hook. Contains state, API calls, navigation, and all business logic. Returns an object consumed by the view.
- **Styles (`styles.ts`)**: Exports a factory function `(appStylesV2) => StyleSheet.create({...})`. Consumed via `useStyle(styles)`.

## Feature Folder Structure

```
src/v2/features/{featureName}/
├── api/            # API service calls
├── components/     # Feature-specific components
├── routes/         # Stack navigator and route registration
├── screens/        # Screen folders (view-controller-style)
├── utils/          # Feature utilities
└── types/          # TypeScript interfaces (optional)
```

## UI Components — v2 Only

Use **only** components from `src/v2/components/` (atoms, molecules, organisms, templates). Never import raw React Native primitives (`View`, `Text`, `TouchableOpacity`, `ScrollView`, `FlatList`, etc.) directly in screens or feature components. The v2 component library wraps all of these.

## Screen Templates

Always use a predefined screen template from `src/v2/components/templates/screens/` as the root component of every screen:

| Template | Use Case |
|---|---|
| `Screen` | Generic screen with header/footer |
| `ScreenWithForm` | Form submission with FormBuilder |
| `ScreenWithListView` | Paginated list rendering |
| `ScreenWithScroll` | Scrollable content |
| `ScreenWithMultiSteps` | Step-by-step wizard flows |
| `ScreenWithOTP` | OTP verification |
| `ScreenWithSuccess` | Completion/success screens |
| `ScreenWithSectionList` | Section-grouped lists |
| `ScreenWithEnterAmount` | Currency/amount input |
| `ScreenWithTransferAmount` | Transfer amount entry |
| `ScreenWithRadioGroup` | Radio selection screens |
| `ScreenWithIvr` | IVR call integration |
| `ScreenWithVerificationCode` | Verification code entry |
| `ScreenWithScanCard` | Card scanning |
| `ScreenWithFormik` | Formik-based forms (legacy) |
| `ScreenWithMicroSite` | Embedded web content |

## Forms — FormBuilder

For any form screen, use `FormBuilder` from `src/v2/components/organisms/formBuilder/` with `ScreenWithForm` template. Define form config declaratively:

```typescript
const formConfig: FormConfig = {
  id: 'my-form',
  sections: [{
    name: 'details',
    title: {key: 'Feature.Section.Title'},
    order: 1,
    fields: [
      {name: 'fieldName', type: 'text', label: {key: 'Feature.Field.Label'}, validation: [{type: 'required'}]},
    ],
  }],
};
```

Supported field types: `text`, `number`, `email`, `phone`, `credit_card`, `password`, `textarea`, `select`, `multi_select`, `checkbox`, `radio`, `switch`, `date`, `datetime`, `time`, `date_range`, `chips`, `file`, `hidden`, `bank`.

## Colors & Styling

- Use **only** colors from `AppStylesV2` (exported from `src/AppV2.style.ts`). Never hardcode hex values like `'#2259FF'` — use `appStylesV2.primary` instead.
- Styles use the factory function pattern consumed via `useStyle`:

```typescript
// styles.ts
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

```typescript
// index.tsx
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

const viewStyle = useStyle(styles);
```

## Translation Keys

Pass translation keys as objects with the `key` property — never pass raw strings:

```typescript
// Correct
label={{key: 'Feature.Screen.Label'}}
titleKey={{key: 'Feature.Screen.Title'}}

// Wrong
label="Some text"
label={t('Feature.Screen.Label')}
```

## Performance — useMemo & useCallback

- Wrap **all** callback functions in `useCallback` with proper dependency arrays.
- Wrap **all** computed/derived values in `useMemo`.
- Export screen components with `React.memo()`.

## Navigation & Routes

- Import routes from `src/v2/routes/RoutesList` — use `PrivateRoutes.*` constants.
- Use `useNavigation<any>()` from `@react-navigation/core`.
- Define feature routes in a stack navigator file under `{feature}/routes/`.

```typescript
import {createStackNavigator} from '@react-navigation/stack';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

const Stack = createStackNavigator();

export const FeatureRoutes = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name={PrivateRoutes.FEATURE.SCREEN_NAME} component={ScreenComponent} />
  </Stack.Navigator>
);
```

## API Calls

- API calls go in the controller, using `useCallback`.
- Use the project's API layer (typically via hooks or service modules under `api/`).

## Reference Features

- `src/v2/features/familyWallet/` — exemplary feature structure with all patterns
- `src/v2/features/helpCenter/screens/createTicket/` — FormBuilder usage example
