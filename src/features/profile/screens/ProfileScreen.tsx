import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { AppText, Button, Icon, IconName, Screen } from '../../../components';
import { Avatar } from '../../auth/components/Avatar';
import { selectCurrentUser } from '../../auth/store/authSlice';
import { useLogoutConfirmation } from '../../auth/hooks/useLogoutConfirmation';
import type { MainTabScreenProps } from '../../../navigation/types';
import { useAppSelector } from '../../../store/hooks';
import { useTheme } from '../../../theme';
import { DisplayNameEditor } from '../components/DisplayNameEditor';
import { selectDisplayName } from '../store/profileSlice';

function InfoRow({ icon, label, value }: { icon: IconName; label: string; value: string }) {
  const theme = useTheme();
  return (
    <View style={[styles.row, { gap: theme.spacing.md, minHeight: theme.minTouchTarget }]}>
      <Icon name={icon} color={theme.colors.textMuted} />
      <View style={styles.flex}>
        <AppText variant="caption" muted>
          {label}
        </AppText>
        <AppText>{value}</AppText>
      </View>
    </View>
  );
}

export function ProfileScreen(_props: MainTabScreenProps<'ProfileTab'>) {
  const theme = useTheme();
  const user = useAppSelector(selectCurrentUser);
  const displayName = useAppSelector(selectDisplayName);
  const { requestLogout, dialog: logoutDialog } = useLogoutConfirmation();

  if (!user) {
    return null;
  }

  return (
    <Screen>
      <ScrollView contentContainerStyle={[styles.content, { padding: theme.spacing.xl, gap: theme.spacing.xl }]}>
        <View style={[styles.center, { gap: theme.spacing.sm }]}>
          <Avatar user={user} size={96} />
          <AppText variant="title" testID="profile-name">
            {displayName ?? `${user.firstName} ${user.lastName}`}
          </AppText>
          <AppText muted>
            {displayName ? `${user.firstName} ${user.lastName} · ` : ''}@{user.username}
          </AppText>
        </View>

        <View
          style={[
            styles.card,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderRadius: theme.radius.md,
              paddingHorizontal: theme.spacing.lg,
              paddingVertical: theme.spacing.sm,
            },
          ]}
        >
          <DisplayNameEditor accountName={user.firstName} />
          <InfoRow icon="mail" label="Email" value={user.email} />
          <InfoRow icon="user" label="Username" value={user.username} />
        </View>

        <Button
          title="Log out"
          icon="log-out"
          variant="outline"
          onPress={requestLogout}
          testID="logout-button"
        />
      </ScrollView>
      {logoutDialog}
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center' },
  center: { alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center' },
  card: { borderWidth: StyleSheet.hairlineWidth },
});
