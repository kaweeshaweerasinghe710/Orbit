import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { AppText, Button, Icon } from '../../../components';
import { useTheme } from '../../../theme';

type Props = {
  isLoadingMore: boolean;
  loadMoreFailed: boolean;
  hasMore: boolean;
  onRetry: () => void;
};

// Bottom of the infinite list: "loading more", retry, or end of feed
export function ListFooter({ isLoadingMore, loadMoreFailed, hasMore, onRetry }: Props) {
  const theme = useTheme();
  const containerStyle = [styles.container, { padding: theme.spacing.xl, gap: theme.spacing.sm }];

  if (isLoadingMore) {
    return (
      <View style={containerStyle} testID="list-loading-more" accessibilityLiveRegion="polite">
        <ActivityIndicator color={theme.colors.primary} />
        <AppText variant="caption" muted>
          Loading more articles…
        </AppText>
      </View>
    );
  }

  if (loadMoreFailed) {
    return (
      <View style={containerStyle} testID="list-load-more-error">
        <AppText variant="caption" muted>
          Couldn't load more articles.
        </AppText>
        <Button title="Try again" icon="refresh-cw" variant="outline" onPress={onRetry} />
      </View>
    );
  }

  if (!hasMore) {
    return (
      <View style={[containerStyle, styles.row]} testID="list-end">
        <Icon name="check-circle" size={theme.iconSize.sm} color={theme.colors.textMuted} />
        <AppText variant="caption" muted>
          You're all caught up
        </AppText>
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row' },
});
