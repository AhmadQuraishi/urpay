---
description: "Use when creating form screens, form fields, or form validation. Covers FormBuilder config, supported field types, ScreenWithForm template, and validation rules."
applyTo: "src/v2/features/**/screens/**/controller.ts,src/v2/features/**/screens/**/index.tsx"
---

# FormBuilder Rules

## When to Use

Use `FormBuilder` from `src/v2/components/organisms/formBuilder/` with the `ScreenWithForm` template for **any screen that collects user input via a form**.

## Setup

```typescript
// controller.ts
import {FormConfig} from 'src/v2/components/organisms/formBuilder';

const useController = () => {
  const formConfig: FormConfig = useMemo(() => ({
    id: 'my-form',
    sections: [{
      name: 'details',
      title: {key: 'Feature.Section.Title'},
      order: 1,
      fields: [
        {
          name: 'firstName',
          type: 'text',
          label: {key: 'Feature.FirstName.Label'},
          placeholder: {key: 'Feature.FirstName.Placeholder'},
          validation: [{type: 'required'}],
        },
        {
          name: 'email',
          type: 'email',
          label: {key: 'Feature.Email.Label'},
          validation: [{type: 'required'}, {type: 'email'}],
        },
      ],
    }],
  }), []);

  const handleSubmit = useCallback(async (values: any) => {
    // API call with form values
  }, []);

  return {formConfig, handleSubmit};
};
```

```typescript
// index.tsx
import ScreenWithForm from 'src/v2/components/templates/screens/screenWithForm';

const MyFormScreen = () => {
  const {formConfig, handleSubmit} = useController();

  return (
    <ScreenWithForm
      formConfig={formConfig}
      onSubmit={handleSubmit}
      pageCloseIndicator="POP"
      headerProps={{
        headerLabel: {key: 'Feature.Screen.Header'},
        closeIndicator: 'POP',
      }}
    />
  );
};

export default React.memo(MyFormScreen);
```

## Supported Field Types

`text`, `number`, `email`, `phone`, `credit_card`, `password`, `textarea`, `select`, `multi_select`, `checkbox`, `radio`, `switch`, `date`, `datetime`, `time`, `date_range`, `chips`, `file`, `hidden`, `bank`

## Translation Keys in Forms

All labels, placeholders, titles, and error messages use the `{key: 'translation.key'}` format:

```typescript
{
  name: 'field',
  type: 'text',
  label: {key: 'Feature.Field.Label'},
  placeholder: {key: 'Feature.Field.Placeholder'},
}
```

## Reference

- See `src/v2/components/organisms/formBuilder/examples/` for FormBuilder example configs covering dates, dependencies, dynamic fields, and more.
- See `src/v2/features/helpCenter/screens/createTicket/` for a complete FormBuilder screen example.
