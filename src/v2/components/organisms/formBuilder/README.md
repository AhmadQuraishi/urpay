# Form Builder Component System

A comprehensive, configurable form building system built with React Native and Formik. This system provides a declarative way to create complex forms with validation, dependencies, and conditional logic.

## 🏗️ Architecture Overview

The form builder system consists of three main components:

- **`FormBuilder`** (Organism): Main container that orchestrates the entire form
- **`FormSection`** (Molecule): Groups related fields into collapsible sections
- **`FormField`** (Molecule): Individual form field with validation and rendering logic

## 🚀 Quick Start

### Basic Usage

```tsx
import React from 'react';
import FormBuilder from 'src/v2/components/organisms/formBuilder';
import { FIELD_TYPES, VALIDATION_TYPES } from 'src/v2/components/organisms/formBuilder/constants';

const MyForm = () => {
  const formConfig = {
    id: 'my-form',
    title: 'User Registration',
    sections: [
      {
        name: 'personal-info',
        title: 'Personal Information',
        order: 1,
        fields: [
          {
            name: 'firstName',
            label: 'First Name',
            type: FIELD_TYPES.TEXT,
            placeholder: 'Enter your first name',
            required: true,
            validation: [
              { type: VALIDATION_TYPES.REQUIRED, message: 'First name is required' },
              { type: VALIDATION_TYPES.MIN_LENGTH, value: 2, message: 'Name must be at least 2 characters' }
            ]
          }
        ]
      }
    ]
  };

  const handleSubmit = async (values: any) => {
    console.log('Form submitted:', values);
  };

  return (
    <FormBuilder
      config={formConfig}
      onSubmit={handleSubmit}
    />
  );
};
```

## 📋 Available Field Types

### Basic Input Fields
- `TEXT` - Single line text input
- `NUMBER` - Numeric input
- `EMAIL` - Email input with validation
- `PHONE` - Phone number input
- `PASSWORD` - Password input
- `TEXTAREA` - Multi-line text input
- `HIDDEN` - Hidden field (not visible to user)

### Selection Fields
- `SELECT` - Dropdown selection
- `MULTI_SELECT` - Multiple selection dropdown
- `CHECKBOX` - Single or multiple checkboxes
- `RADIO` - Radio button group
- `SWITCH` - Toggle switch
- `CHIPS` - Chip/tag selection

### Date & Time Fields
- `DATE` - Date picker
- `DATETIME` - Date and time picker
- `TIME` - Time picker
- `DATE_RANGE` - Date range picker

### File Fields
- `FILE` - File upload

## 🔧 Field Configuration

### Basic Field Properties

```tsx
{
  name: 'fieldName',           // Required: Unique identifier
  label: 'Field Label',        // Optional: Display label
  placeholder: 'Hint text',    // Optional: Placeholder text
  type: FIELD_TYPES.TEXT,      // Required: Field type
  required: true,              // Optional: Required field
  disabled: false,             // Optional: Disabled state
  order: 1,                    // Optional: Field order in section
  defaultValue: '',            // Optional: Default value
  helpText: 'Helper text'      // Optional: Help text below field
}
```

### Validation Rules

```tsx
validation: [
  { type: VALIDATION_TYPES.REQUIRED, message: 'Field is required' },
  { type: VALIDATION_TYPES.MIN_LENGTH, value: 3, message: 'Minimum 3 characters' },
  { type: VALIDATION_TYPES.MAX_LENGTH, value: 50, message: 'Maximum 50 characters' },
  { type: VALIDATION_TYPES.MIN, value: 18, message: 'Must be at least 18' },
  { type: VALIDATION_TYPES.MAX, value: 100, message: 'Must be less than 100' },
  { type: VALIDATION_TYPES.PATTERN, pattern: '^[A-Za-z]+$', message: 'Letters only' },
  { type: VALIDATION_TYPES.EMAIL, message: 'Invalid email format' },
  { type: VALIDATION_TYPES.PHONE, message: 'Invalid phone format' },
  { type: VALIDATION_TYPES.MIN_DATE, value: 'now', message: 'Date must be today or later' },
  { type: VALIDATION_TYPES.MAX_DATE, value: '2024-12-31', message: 'Date must be before 2025' }
]
```

### Field Dependencies

Fields can be conditionally shown/hidden or made required/optional based on other field values:

```tsx
conditional: {
  show: [
    {
      field: 'hasPhone',
      operator: 'equals',
      value: true,
      action: 'required'
    }
  ],
  hide: [
    {
      field: 'userType',
      operator: 'equals',
      value: 'guest'
    }
  ]
}
```

### Available Operators

- `equals`, `not_equals` - Exact value comparison
- `contains`, `not_contains` - String contains
- `greater_than`, `less_than` - Numeric comparison
- `greater_than_equal`, `less_than_equal` - Inclusive comparison
- `in`, `not_in` - Array membership
- `has_value`, `is_empty` - Value existence
- `meets_min_length`, `meets_max_length` - String length
- `is_valid` - Field validation status

## 📚 Form Configuration

### Complete Form Structure

```tsx
const formConfig: FormConfig = {
  id: 'unique-form-id',
  title: 'Form Title',
  description: 'Form description',
  sections: [
    {
      name: 'section-name',
      title: 'Section Title',
      description: 'Section description',
      order: 1,
      fields: [/* field definitions */]
    }
  ],
  onSubmit: handleSubmit,      // Optional: Form submission handler
  initialValues: {},           // Optional: Initial form values
  layout: 'vertical'          // Optional: 'vertical' | 'horizontal' | 'grid'
};
```

## 🎯 Advanced Features

### Custom Field Rendering

The system uses a `FieldFactory` to render different field types. Each field type can have custom styling and behavior:

```tsx
// Example: Custom textarea configuration
{
  name: 'bio',
  label: 'Biography',
  type: FIELD_TYPES.TEXTAREA,
  placeholder: 'Tell us about yourself',
  numberOfLines: 4,        // Number of visible lines
  maxLength: 500,          // Maximum character limit
  minHeight: 100,          // Minimum height in pixels
  validation: [
    { type: VALIDATION_TYPES.MAX_LENGTH, value: 500, message: 'Maximum 500 characters' }
  ]
}
```

### Date Range Fields

```tsx
{
  name: 'vacationPeriod',
  label: 'Vacation Period',
  type: FIELD_TYPES.DATE_RANGE,
  labels: ['Start Date', 'End Date'],  // Custom labels for start/end
  layout: 'horizontal',                // 'horizontal' | 'vertical' | 'wrap'
  isHijri: false,                      // Use Hijri calendar
  format: 'YYYY-MM-DD',                // Date format
  mode: 'DAY_MONTH_YEAR'               // Date picker mode
}
```

### Selection Fields with Options

```tsx
{
  name: 'interests',
  label: 'Interests',
  type: FIELD_TYPES.CHIPS,
  options: [
    { label: 'Reading', value: 'reading', icon: 'book' },
    { label: 'Sports', value: 'sports', icon: 'football' },
    { label: 'Music', value: 'music', icon: 'music' }
  ],
  multiple: true,           // Allow multiple selections
  layout: 'wrap',           // Wrap layout for chips
  align: 'start'            // Alignment within container
}
```

## 🔄 Form State Management

### Accessing Form Values

```tsx
import React, { useRef } from 'react';
import FormBuilder, { IFormBuilderRef } from 'src/v2/components/organisms/formBuilder';

const MyForm = () => {
  const formRef = useRef<IFormBuilderRef>(null);

  const handleExternalSubmit = () => {
    // Programmatically submit the form
    formRef.current?.submitForm();
  };

  return (
    <FormBuilder
      ref={formRef}
      config={formConfig}
      onSubmit={handleSubmit}
      onFieldChange={(fieldName, value) => {
        console.log(`Field ${fieldName} changed to:`, value);
      }}
    />
  );
};
```

### Initial Values

```tsx
const initialValues = {
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  age: 30,
  interests: ['reading', 'sports']
};

<FormBuilder
  config={formConfig}
  initialValues={initialValues}
  onSubmit={handleSubmit}
/>
```

## 🎨 Styling and Customization

### Custom Styles

Each component has its own styles file that can be customized:

- `src/v2/components/organisms/formBuilder/styles.js` - Form container styles
- `src/v2/components/molecules/formSection/styles.js` - Section styles
- `src/v2/components/molecules/formField/styles.js` - Field styles

### Theme Integration

The components use the app's theme system through `useStyle` hook:

```tsx
import { useStyle } from 'src/Theme/useStyle';
import styles from './styles';

const MyComponent = () => {
  const viewStyles = useStyle(styles);
  // Use viewStyles.container, viewStyles.title, etc.
};
```

## 📱 Responsive Design

The form builder automatically handles different screen sizes and orientations:

- Fields stack vertically on mobile devices
- Horizontal layouts adapt to available space
- Grid layouts automatically adjust columns
- Touch-friendly input sizes

## 🧪 Testing

### Unit Testing

```tsx
import { render, fireEvent } from '@testing-library/react-native';
import FormBuilder from 'src/v2/components/organisms/formBuilder';

describe('FormBuilder', () => {
  it('renders form fields correctly', () => {
    const { getByText, getByPlaceholderText } = render(
      <FormBuilder config={testConfig} onSubmit={jest.fn()} />
    );
    
    expect(getByText('First Name')).toBeTruthy();
    expect(getByPlaceholderText('Enter your first name')).toBeTruthy();
  });
});
```

### Integration Testing

```tsx
it('submits form with correct values', async () => {
  const mockSubmit = jest.fn();
  const { getByText } = render(
    <FormBuilder config={testConfig} onSubmit={mockSubmit} />
  );
  
  fireEvent.press(getByText('Submit'));
  
  await waitFor(() => {
    expect(mockSubmit).toHaveBeenCalledWith(expectedValues);
  });
});
```

## 🚨 Common Issues and Solutions

### Field Not Rendering

1. Check if the field has a valid `type` from `FIELD_TYPES`
2. Verify the field is not hidden by dependencies
3. Ensure the field has a unique `name` property

### Validation Not Working

1. Confirm validation rules use correct `VALIDATION_TYPES`
2. Check that `required: true` is set for required fields
3. Verify validation messages are provided

### Dependencies Not Working

1. Ensure dependency field names match exactly
2. Check operator values are from the `OPERATORS` constant
3. Verify dependency actions are from `DEPENDENCY_TYPES`

### Styling Issues

1. Check if custom styles are properly imported
2. Verify theme integration with `useStyle` hook
3. Ensure style properties match React Native StyleSheet format

## 📖 Examples

See the `examples/` directory for comprehensive examples:

- `comprehensiveFormExample.tsx` - All field types with validation
- `dateRangeFilterExample.tsx` - Date range filtering
- `hierarchicalDataExample.tsx` - Complex nested dependencies
- `multipleDependenciesExample.tsx` - Multiple conditional fields
- `paySalaryExample.tsx` - Real-world salary form
- `scheduleBillExample.tsx` - Bill scheduling form

## 🔗 Related Components

- **InputFieldsV2** - Base input components used by the field factory
- **Title/SubTitle** - Text components for form headers
- **BottomHint** - Error and help text display

## 🤝 Contributing

When adding new field types or features:

1. Update `FIELD_TYPES` in constants
2. Add field type to `types.ts` interfaces
3. Implement rendering logic in `FieldFactory`
4. Add validation support in `ValidationSchemaBuilder`
5. Update dependency resolution in `DependencyResolver`
6. Add comprehensive examples
7. Update this README

## 📄 License

This component system is part of the urpay-consumer project.
