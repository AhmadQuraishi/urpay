---
description: "Use when creating or editing style files (styles.ts) inside feature screen or component folders. Enforces AppStylesV2 factory function pattern and no hardcoded colors."
applyTo: "src/v2/features/**/styles.ts,src/v2/features/**/styles.js"
---

# Styles Rules

## Structure

Every styles file exports a factory function that receives `AppStylesV2` and returns a `StyleSheet`:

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

## Consumed in the View

```typescript
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';

const viewStyle = useStyle(styles);
```

## Rules

- **Factory function pattern** — `(appStylesV2: AppStylesV2Type) => StyleSheet.create({...})`.
- **Never hardcode colors** — use `appStylesV2.*` properties. For example: `appStylesV2.primary`, `appStylesV2.background_default`, `appStylesV2.neutrals_500`.
- **Never hardcode spacing** — use `appStylesV2.page_padding`, `appStylesV2.border_radius`, etc.
- **Import type** from `src/AppV2.style` — `import {AppStylesV2Type} from 'src/AppV2.style'`.
- **Default export** — `export default styles`.

## Available Color Categories in AppStylesV2

- Backgrounds: `background_default`, `background_action`, `background_light`, `background_dark`, `background_disabled`
- Buttons: `button_primary`, `button_secondary`, `button_tertiary`, `button_disabled`
- Primary palette: `primary`, `primary_50` through `primary_600`
- Neutrals: `neutrals_50` through `neutrals_1000`
- Content: `content_heading`, `content_body`, `content_paragraph`, `content_action`, `content_disabled`, `content_inverted`
- Borders: `border_default`, `border_dark`, `border_action`
- System: `content_positive`, `content_warning`, `content_negative`, `background_positive`, `background_negative`
- Layout: `page_padding`, `border_radius`, `border_radius_8/12/16/24/50`, `field_top_padding`
