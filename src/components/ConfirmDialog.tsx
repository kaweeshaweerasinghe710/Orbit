import React from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';
import { AppText } from './AppText';
import { Button } from './Button';
import { Icon, IconName } from './Icon';

type Props = {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel?: string;
  icon?: IconName;
  destructive?: boolean;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  testID?: string;
};


export function ConfirmDialog({
  visible,
  title,
  message,
  confirmLabel,
  cancelLabel = 'Cancel',
  icon,
  destructive = false,
  loading = false,
  onConfirm,
  onCancel,
  testID,
}: Props) {
  const theme = useTheme();
  const accent = destructive ? theme.colors.danger : theme.colors.primary;
  const dismiss = loading ? () => {} : onCancel;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={dismiss}
    >
      <View
        style={[styles.backdrop, { padding: theme.spacing.xl, backgroundColor: theme.colors.scrim }]}
      >
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={dismiss}
          aria-label="Close dialog"
          testID={testID ? `${testID}-backdrop` : undefined}
        />
        <View
          testID={testID}
          role="alertdialog"
          aria-modal
          aria-label={title}
          style={[
            styles.card,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderRadius: theme.radius.lg,
              padding: theme.spacing.xl,
              gap: theme.spacing.lg,
              shadowColor: theme.colors.shadow,
            },
          ]}
        >
          {icon ? (
            <View
              style={[
                styles.iconBadge,
                { backgroundColor: theme.colors.surfaceAlt, borderRadius: theme.radius.pill },
              ]}
            >
              <Icon name={icon} size={theme.iconSize.lg} color={accent} />
            </View>
          ) : null}
          <View style={[styles.center, { gap: theme.spacing.xs }]}>
            <AppText variant="heading" style={styles.centerText}>
              {title}
            </AppText>
            <AppText muted style={styles.centerText}>
              {message}
            </AppText>
          </View>
          <View style={[styles.actions, { gap: theme.spacing.sm }]}>
            <Button
              title={cancelLabel}
              variant="outline"
              onPress={onCancel}
              disabled={loading}
              style={styles.action}
              testID={testID ? `${testID}-cancel` : undefined}
            />
            <Button
              title={confirmLabel}
              variant={destructive ? 'danger' : 'primary'}
              onPress={onConfirm}
              loading={loading}
              style={styles.action}
              testID={testID ? `${testID}-confirm` : undefined}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 380,
    alignItems: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    shadowOpacity: 0.25,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 12,
  },
  iconBadge: { width: 56, height: 56, alignItems: 'center', justifyContent: 'center' },
  center: { alignItems: 'center' },
  centerText: { textAlign: 'center' },
  actions: { flexDirection: 'row', alignSelf: 'stretch' },
  action: { flex: 1 },
});
