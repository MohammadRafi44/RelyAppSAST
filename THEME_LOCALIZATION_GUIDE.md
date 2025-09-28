# Theme & Localization System Guide

This guide explains how to use the comprehensive theme and localization system implemented in this React Native project.

## 🎨 Theme System

### Overview
The theme system provides a complete dark/light theme solution with:
- Dynamic color switching
- Redux state management
- Context-based theme access
- Type-safe color definitions
- Theme-aware components

### Theme Structure

#### Colors (`src/core/visuals/colors.ts`)
```typescript
// Base colors (consistent across themes)
export const baseColors = {
  PRIMARY: '#DE0090',
  SUCCESS: '#50C470',
  // ... more colors
};

// Light theme
export const lightColors = {
  ...baseColors,
  BACKGROUND: '#FFFFFF',
  ON_BACKGROUND: '#1A1A1A',
  // ... theme-specific colors
};

// Dark theme
export const darkColors = {
  ...baseColors,
  BACKGROUND: '#0A0A0A',
  ON_BACKGROUND: '#FFFFFF',
  // ... theme-specific colors
};
```

#### Theme Context (`src/core/contexts/ThemeContext.tsx`)
```typescript
const { theme, colors, isDark, toggleTheme, setThemeMode } = useAppTheme();
```

#### Redux State (`src/core/state/themeSlice.ts`)
```typescript
// Available actions
dispatch(setTheme('dark' | 'light'));
dispatch(toggleTheme());
dispatch(resetTheme());
```

### Using Theme in Components

#### 1. Using Theme Hooks
```typescript
import { useAppTheme } from '@core/hooks';

const MyComponent = () => {
  const { colors, theme, isDark } = useAppTheme();
  
  return (
    <View style={{ backgroundColor: colors.BACKGROUND }}>
      <Text style={{ color: colors.ON_BACKGROUND }}>
        Current theme: {theme}
      </Text>
    </View>
  );
};
```

#### 2. Using Theme-Aware Components
```typescript
import { ThemedView, ThemedText, ThemedButton } from '@core/components';

const MyComponent = () => {
  return (
    <ThemedView variant="surface">
      <ThemedText variant="onSurface">Hello World</ThemedText>
      <ThemedButton variant="primary" size="medium">
        Click me
      </ThemedButton>
    </ThemedView>
  );
};
```

### Available Components

#### Core Components
```typescript
// Screen wrapper with safe area handling
<ScreenWrapper>
  {children}
</ScreenWrapper>

// Image wrapper with theme-aware styling
<ImageWrapper 
  source={imageSource}
  style={customStyles}
/>
```

#### Theme-Aware Components (Recommended)
```typescript
// Themed View with background variants
<ThemedView variant="background" | "surface" | "surfaceVariant" | "surfaceContainer">
  {children}
</ThemedView>

// Themed Text with color variants
<ThemedText variant="onBackground" | "onSurface" | "onSurfaceVariant" | "onPrimary" | "onSecondary">
  {children}
</ThemedText>

// Themed Button with style variants
<ThemedButton 
  variant="primary" | "secondary" | "outline" | "ghost"
  size="small" | "medium" | "large"
>
  {children}
</ThemedButton>
```

#### Theme Controls
```typescript
// Toggle between light/dark themes
<ThemeToggle />

// Toggle between English/Arabic languages
<LanguageToggle />
```

## 🎯 Component Variants Guide

### ThemedView Variants

ThemedView provides different background variants for various UI contexts:

#### 1. Background Variant (Default)
```typescript
<ThemedView variant="background">
  Main app content
</ThemedView>
```
- **Use Case**: Main app background, full screen containers
- **Color**: Uses `colors.BACKGROUND` (main app background)
- **Examples**: Screen wrappers, main containers, full-screen layouts
- **When to use**: Root level containers, main app background

#### 2. Surface Variant
```typescript
<ThemedView variant="surface">
  Card content
</ThemedView>
```
- **Use Case**: Cards, panels, elevated content
- **Color**: Uses `colors.SURFACE` (elevated surface)
- **Examples**: Cards, modals, panels, content sections
- **When to use**: When content needs to stand out from background

#### 3. Surface Variant
```typescript
<ThemedView variant="surfaceVariant">
  Input field
</ThemedView>
```
- **Use Case**: Secondary content areas, input fields
- **Color**: Uses `colors.SURFACE_VARIANT` (subtle surface variation)
- **Examples**: Input backgrounds, secondary panels, subtle sections
- **When to use**: For subtle differentiation from main surface

#### 4. Surface Container Variant
```typescript
<ThemedView variant="surfaceContainer">
  Grouped content
</ThemedView>
```
- **Use Case**: Container elements, grouped content
- **Color**: Uses `colors.SURFACE_CONTAINER` (container surface)
- **Examples**: List containers, grouped items, section containers
- **When to use**: When grouping related content together

### ThemedText Variants

ThemedText provides different text color variants for optimal contrast:

#### 1. On Background Variant (Default)
```typescript
<ThemedText variant="onBackground">
  Primary text on background
</ThemedText>
```
- **Use Case**: Primary text on main background
- **Color**: Uses `colors.ON_BACKGROUND` (high contrast on background)
- **Examples**: Main headings, primary content text
- **When to use**: Most important text on background surfaces

#### 2. On Surface Variant
```typescript
<ThemedText variant="onSurface">
  Text on surface
</ThemedText>
```
- **Use Case**: Text on elevated surfaces (cards, panels)
- **Color**: Uses `colors.ON_SURFACE` (high contrast on surface)
- **Examples**: Card titles, panel content, surface headings
- **When to use**: Text on surface-colored backgrounds

#### 3. On Surface Variant
```typescript
<ThemedText variant="onSurfaceVariant">
  Secondary text
</ThemedText>
```
- **Use Case**: Secondary text, less important content
- **Color**: Uses `colors.ON_SURFACE_VARIANT` (medium contrast)
- **Examples**: Subtitles, descriptions, secondary information
- **When to use**: Supporting text, less prominent content

#### 4. On Primary Variant
```typescript
<ThemedText variant="onPrimary">
  Text on primary button
</ThemedText>
```
- **Use Case**: Text on primary colored elements
- **Color**: Uses `colors.ON_PRIMARY` (high contrast on primary)
- **Examples**: Button text, primary action labels
- **When to use**: Text on primary-colored backgrounds

#### 5. On Secondary Variant
```typescript
<ThemedText variant="onSecondary">
  Text on secondary element
</ThemedText>
```
- **Use Case**: Text on secondary colored elements
- **Color**: Uses `colors.ON_SECONDARY` (high contrast on secondary)
- **Examples**: Secondary button text, accent labels
- **When to use**: Text on secondary-colored backgrounds

### ThemedButton Variants

ThemedButton provides different visual styles for various action types:

#### 1. Primary Variant (Default)
```typescript
<ThemedButton variant="primary">
  Main Action
</ThemedButton>
```
- **Use Case**: Main actions, CTAs (Call-to-Action)
- **Appearance**: Solid background with primary color
- **Examples**: "Submit", "Continue", "Save", "Login"
- **When to use**: Most important actions on the screen

#### 2. Secondary Variant
```typescript
<ThemedButton variant="secondary">
  Secondary Action
</ThemedButton>
```
- **Use Case**: Secondary actions, alternative options
- **Appearance**: Solid background with accent color
- **Examples**: "Cancel", "Back", "Alternative Option"
- **When to use**: When you have multiple actions but one is less important

#### 3. Outline Variant
```typescript
<ThemedButton variant="outline">
  Outline Action
</ThemedButton>
```
- **Use Case**: Less prominent actions, secondary choices
- **Appearance**: Transparent background with border
- **Examples**: "Skip", "Maybe Later", "View Details"
- **When to use**: When you want the action to be visible but not dominant

#### 4. Ghost Variant
```typescript
<ThemedButton variant="ghost">
  Ghost Action
</ThemedButton>
```
- **Use Case**: Subtle actions, links, tertiary options
- **Appearance**: Completely transparent, no border
- **Examples**: "Learn More", "Help", "Settings"
- **When to use**: When you want minimal visual impact

### Button Sizes

#### Small Size
```typescript
<ThemedButton size="small">
  Small Button
</ThemedButton>
```
- **Height**: 4% of screen height (32px on iPhone X)
- **Use Case**: Inline actions, table rows, compact spaces

#### Medium Size (Default)
```typescript
<ThemedButton size="medium">
  Medium Button
</ThemedButton>
```
- **Height**: 5.5% of screen height (44px on iPhone X)
- **Use Case**: Standard buttons, most common use case

#### Large Size
```typescript
<ThemedButton size="large">
  Large Button
</ThemedButton>
```
- **Height**: 6.5% of screen height (52px on iPhone X)
- **Use Case**: Important CTAs, mobile-friendly buttons

## 🎨 Visual Hierarchy Guidelines

### ThemedView Hierarchy
```
Background (Main app background)
    ↓
Surface (Cards, panels)
    ↓
Surface Variant (Secondary areas)
    ↓
Surface Container (Grouped content)
```

### ThemedText Hierarchy
```
On Background (Most important on background)
    ↓
On Surface (Important on surfaces)
    ↓
On Surface Variant (Secondary text)
    ↓
On Primary/Secondary (Button text)
```

### ThemedButton Hierarchy
```
Primary (Most Important)
    ↓
Secondary (Important)
    ↓
Outline (Less Important)
    ↓
Ghost (Least Important)
```

## 📝 Real-World Usage Examples

### Login Screen Layout
```typescript
<ThemedView variant="background">  {/* Main screen background */}
  <ThemedView variant="surface">   {/* Card background */}
    <ThemedText variant="onSurface">  {/* Card title */}
      Welcome Back
    </ThemedText>
    <ThemedText variant="onSurfaceVariant">  {/* Description */}
      Please sign in to continue
    </ThemedText>
    <ThemedButton variant="primary" size="large">  {/* Main action */}
      Sign In
    </ThemedButton>
    <ThemedButton variant="outline" size="medium">  {/* Secondary action */}
      Sign Up
    </ThemedButton>
  </ThemedView>
</ThemedView>
```

### Dashboard Card
```typescript
<ThemedView variant="surface">     {/* Card background */}
  <ThemedText variant="onSurface"> {/* Card title */}
    Dashboard
  </ThemedText>
  <ThemedText variant="onSurfaceVariant">  {/* Card content */}
    Your overview and statistics
  </ThemedText>
  <ThemedButton variant="primary" size="medium">
    View Details
  </ThemedButton>
</ThemedView>
```

### Form Input Section
```typescript
<ThemedView variant="surfaceVariant">  {/* Input background */}
  <ThemedText variant="onSurfaceVariant">  {/* Input label */}
    Email Address
  </ThemedText>
  <TextInput 
    placeholder="Enter email"
    placeholderTextColor={colors.ON_SURFACE_VARIANT}
  />
</ThemedView>
```

### Action Button Group
```typescript
<ThemedView style={{ flexDirection: 'row', gap: 12 }}>
  <ThemedButton variant="primary" size="medium">
    Save Changes
  </ThemedButton>
  <ThemedButton variant="outline" size="medium">
    Cancel
  </ThemedButton>
  <ThemedButton variant="ghost" size="small">
    Help
  </ThemedButton>
</ThemedView>
```

## ✅ Best Practices

### Variant Selection
1. **Match text variant to background**: Use `onSurface` text on `surface` backgrounds
2. **Use semantic variants**: Choose variants based on content importance, not appearance
3. **Maintain hierarchy**: Follow the established visual hierarchy
4. **Test contrast**: Ensure text is readable on chosen backgrounds

### Button Usage
1. **One primary per screen**: Don't have multiple primary buttons
2. **Use outline for alternatives**: When you have "Yes/No" or "Save/Cancel"
3. **Use ghost for links**: When action feels like a link rather than button
4. **Size appropriately**: Use large for important CTAs, small for compact spaces

### Layout Guidelines
1. **Start with background**: Use `background` for main containers
2. **Elevate with surface**: Use `surface` for cards and panels
3. **Subtle with variant**: Use `surfaceVariant` for inputs and secondary areas
4. **Group with container**: Use `surfaceContainer` for related content

#### Theme Controls
```typescript
<ThemeToggle />  // Toggle between light/dark
<LanguageToggle />  // Toggle between en/ar
```

## 🌍 Localization System

### Overview
The localization system provides:
- i18next integration
- Redux state management
- RTL support
- Context-based translation access
- Type-safe language definitions

### Language Structure

#### Supported Languages
- English (`en`)
- Arabic (`ar`) with RTL support

#### Translation Files
- `src/core/localization/en.json` - English translations
- `src/core/localization/ar.json` - Arabic translations

#### Language Context (`src/core/contexts/LocalizationContext.tsx`)
```typescript
const { language, isRTL, t, changeLanguage, toggleLanguage } = useAppLocalization();
```

#### Redux State (`src/core/state/languageSlice.ts`)
```typescript
// Available actions
dispatch(setLanguage('en' | 'ar'));
dispatch(toggleLanguage());
dispatch(resetLanguage());
```

### Using Localization in Components

#### 1. Using Translation Hook
```typescript
import { useAppLocalization } from '@core/hooks';

const MyComponent = () => {
  const { t, language, isRTL } = useAppLocalization();
  
  return (
    <Text style={{ textAlign: isRTL ? 'right' : 'left' }}>
      {t('welcome.message', 'Welcome!')}
    </Text>
  );
};
```

#### 2. Translation with Variables
```typescript
const { t } = useAppLocalization();

// In translation file: "welcome": "Hello {{name}}!"
<Text>{t('welcome', { name: 'John' })}</Text>
```

#### 3. RTL Support
```typescript
const { isRTL } = useAppLocalization();

<View style={{ 
  flexDirection: isRTL ? 'row-reverse' : 'row',
  textAlign: isRTL ? 'right' : 'left' 
}}>
  {content}
</View>
```

### Adding New Translations

#### 1. Add to English file (`en.json`)
```json
{
  "newSection": {
    "title": "New Section",
    "description": "This is a new section"
  }
}
```

#### 2. Add to Arabic file (`ar.json`)
```json
{
  "newSection": {
    "title": "قسم جديد",
    "description": "هذا قسم جديد"
  }
}
```

#### 3. Use in components
```typescript
<Text>{t('newSection.title')}</Text>
<Text>{t('newSection.description')}</Text>
```

## 🚀 Getting Started

### 1. Setup (Already Done)
The system is already integrated into your app with:
- Redux store configuration
- Context providers in App.tsx
- i18n initialization

### 2. Using in New Components
```typescript
import React from 'react';
import { View } from 'react-native';
import { ThemedView, ThemedText, ThemedButton } from '@core/components';
import { useAppTheme, useAppLocalization } from '@core/hooks';

const MyNewScreen = () => {
  const { colors, isDark } = useAppTheme();
  const { t, isRTL } = useAppLocalization();

  return (
    <ThemedView variant="background">
      <ThemedText variant="onBackground">
        {t('myScreen.title', 'My Screen')}
      </ThemedText>
      <ThemedButton variant="primary">
        {t('myScreen.button', 'Click Me')}
      </ThemedButton>
    </ThemedView>
  );
};
```

### 3. Custom Styling with Theme
```typescript
const MyComponent = () => {
  const { colors } = useAppTheme();
  
  const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.SURFACE,
      borderColor: colors.OUTLINE,
    },
    text: {
      color: colors.ON_SURFACE,
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Themed content</Text>
    </View>
  );
};
```

### 4. Using Responsive Scaling
```typescript
import { _scaleWidth, _scaleHeight, _scaleFontSize, _scaleBorderRadius } from '@core/config/ui_config';

const styles = StyleSheet.create({
  container: {
    padding: _scaleWidth(4),        // 4% of screen width
    marginTop: _scaleHeight(2),     // 2% of screen height
    borderRadius: _scaleBorderRadius(1.5), // 1.5% of screen height
  },
  title: {
    fontSize: _scaleFontSize(3),    // 3% of screen width
  },
});
```

## 📱 Demo Screen

The `DashboardScreen` showcases all theme and localization features:
- Theme switching
- Language switching
- Color palette display
- Button variants
- Text variants
- RTL support demonstration

## 🔧 Best Practices

### Theme
1. Always use theme-aware components when possible
2. Use semantic color names (e.g., `ON_BACKGROUND` instead of `BLACK`)
3. Test both light and dark themes
4. Avoid hardcoded colors in styles

### Localization
1. Always provide fallback text for translations
2. Use semantic keys (e.g., `login.title` instead of `title1`)
3. Test RTL layout for Arabic
4. Keep translations organized by feature/screen

### Performance
1. Use `useAppTheme` and `useAppLocalization` hooks efficiently
2. Avoid creating styles inside render functions
3. Use `StyleSheet.create()` for static styles

## 🐛 Troubleshooting

### Theme Issues
- Ensure `AppContextProvider` wraps your app
- Check Redux store includes theme slice
- Verify theme context is properly exported

### Localization Issues
- Ensure i18n is initialized before use
- Check translation keys exist in both language files
- Verify RTL styles are applied correctly

### Common Errors
- "useTheme must be used within a ThemeProvider" - Wrap component with providers
- "useLocalization must be used within a LocalizationProvider" - Same as above
- Missing translations - Add keys to both language files

## 📚 Additional Resources

- [React Native i18next Documentation](https://react.i18next.com/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [React Native Context Documentation](https://reactjs.org/docs/context.html)

