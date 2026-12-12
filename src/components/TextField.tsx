import React, { ComponentRef, Ref, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import { useTheme } from '../theme';
import { AppText } from './AppText';
import { Icon, IconName } from './Icon';

export type TextFieldProps = Omit<TextInputProps, 'style' | 'ref'> & {
  // React 19: refs are plain props, so no forwardRef is needed.
  ref?: Ref<ComponentRef<typeof TextInput>>;
  label: string;
  error?: string;
  icon?: IconName;
  // Renders a show/hide toggle and masks the input.
  password?: boolean;
};

export function TextField({
  ref,
  label,
  error,
  icon,
  password = false,
  testID,
  ...inputProps
}: TextFieldProps) {
  const theme = useTheme();
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(password);

  const borderColor = error
    ? theme.colors.danger
    : focused
    ? theme.colors.primary
    : theme.colors.border;

  return (
    <View style={{ gap: theme.spacing.xs }}>
      <AppText variant="label">{label}</AppText>
      <View
        style={[
          styles.field,
          {
            minHeight: theme.minTouchTarget,
            borderColor,
            borderRadius: theme.radius.md,
            backgroundColor: theme.colors.surface,
            paddingHorizontal: theme.spacing.md,
            gap: theme.spacing.sm,
          },
        ]}
      >
        {icon ? <Icon name={icon} color={theme.colors.textMuted} /> : null}
        <TextInput
          ref={ref}
          testID={testID}
          accessibilityLabel={label}
          placeholderTextColor={theme.colors.textMuted}
          secureTextEntry={hidden}
          autoCapitalize="none"
          autoCorrect={false}
          {...inputProps}
          onFocus={e => {
            setFocused(true);
            inputProps.onFocus?.(e);
          }}
          onBlur={e => {
            setFocused(false);
            inputProps.onBlur?.(e);
          }}
          style={[
            styles.input,
            theme.typography.body,
            { color: theme.colors.text },
          ]}
        />
        {password ? (
          <Pressable
            onPress={() => setHidden(h => !h)}
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
            style={[
              styles.toggle,
              { width: theme.minTouchTarget, height: theme.minTouchTarget },
            ]}
          >
            <Icon
              name={hidden ? 'eye' : 'eye-off'}
              color={theme.colors.textMuted}
            />
          </Pressable>
        ) : null}
      </View>
      {error ? (
        <AppText
          variant="caption"
          color={theme.colors.danger}
          accessibilityRole="alert"
          testID={testID ? `${testID}-error` : undefined}
        >
          {error}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { flexDirection: 'row', alignItems: 'center', borderWidth: 1 },
  input: { flex: 1, paddingVertical: 0 },
  // Full 48dp target, not just the icon.
  toggle: { alignItems: 'center', justifyContent: 'center' },
});
