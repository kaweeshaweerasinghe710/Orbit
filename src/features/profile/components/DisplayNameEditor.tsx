import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { AppText, Button, FormField, Icon } from '../../../components';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { useTheme } from '../../../theme';
import { displayNameChanged, selectDisplayName } from '../store/profileSlice';
import {
  DISPLAY_NAME_MAX,
  DisplayNameFormValues,
  displayNameSchema,
} from '../validation/displayNameSchema';

type Props = {
  accountName: string;
};

export function DisplayNameEditor({ accountName }: Props) {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const displayName = useAppSelector(selectDisplayName);
  const [editing, setEditing] = useState(false);

  const { control, handleSubmit, reset } = useForm<DisplayNameFormValues>({
    resolver: zodResolver(displayNameSchema),
    defaultValues: { displayName: displayName ?? accountName },
    mode: 'onTouched',
  });

  const startEditing = () => {
    reset({ displayName: displayName ?? accountName });
    setEditing(true);
  };

  const onSave = ({ displayName: next }: DisplayNameFormValues) => {
    // Saving the account name itself is the same as having no nickname.
    dispatch(displayNameChanged(next === accountName ? null : next));
    setEditing(false);
  };

  const onReset = () => {
    dispatch(displayNameChanged(null));
    setEditing(false);
  };

  if (!editing) {
    return (
      <Pressable
        testID="display-name-row"
        onPress={startEditing}
        role="button"
        aria-label={`Display name, ${displayName ?? accountName}. Edit`}
        style={({ pressed }) => [
          styles.row,
          { gap: theme.spacing.md, minHeight: theme.minTouchTarget, opacity: pressed ? 0.6 : 1 },
        ]}
      >
        <Icon name="smile" color={theme.colors.textMuted} />
        <View style={styles.flex}>
          <AppText variant="caption" muted>
            Display name
          </AppText>
          <AppText testID="display-name-value">{displayName ?? accountName}</AppText>
        </View>
        <Icon name="edit-2" size={theme.iconSize.sm} color={theme.colors.primary} />
      </Pressable>
    );
  }

  return (
    <View style={{ gap: theme.spacing.md, paddingVertical: theme.spacing.sm }}>
      <FormField
        control={control}
        name="displayName"
        label="Display name"
        icon="smile"
        autoCapitalize="words"
        autoFocus
        maxLength={DISPLAY_NAME_MAX}
        returnKeyType="done"
        onSubmitEditing={() => handleSubmit(onSave)()}
        testID="display-name-input"
      />
      <AppText variant="caption" muted>
        Shown in the Home header. Your account name stays the same.
      </AppText>
      <View style={[styles.row, { gap: theme.spacing.sm }]}>
        <Button
          title="Cancel"
          variant="outline"
          onPress={() => setEditing(false)}
          style={styles.flex}
          testID="display-name-cancel"
        />
        <Button
          title="Save"
          icon="check"
          onPress={handleSubmit(onSave)}
          style={styles.flex}
          testID="display-name-save"
        />
      </View>
      {displayName ? (
        <Pressable
          onPress={onReset}
          role="button"
          testID="display-name-reset"
          style={[styles.center, { minHeight: theme.minTouchTarget }]}
        >
          <AppText variant="label" color={theme.colors.primary}>
            Use account name ({accountName})
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center' },
  center: { alignItems: 'center', justifyContent: 'center' },
});
