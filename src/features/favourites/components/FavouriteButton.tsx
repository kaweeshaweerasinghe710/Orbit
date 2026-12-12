import React, { useCallback } from 'react';
import { Pressable, StyleProp, StyleSheet, ViewStyle } from 'react-native';
import { Icon } from '../../../components';
import type { ArticleSummary } from '../../news/types';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { useTheme } from '../../../theme';
import { favouriteToggled, selectIsFavourite } from '../store/favouritesSlice';

type Props = {
  article: ArticleSummary;
  // "overlay" sits on top of an image, so it gets its own backdrop
  variant?: 'plain' | 'overlay';
  style?: StyleProp<ViewStyle>;
};

// Heart toggle used on list cards and the Details screen
export function FavouriteButton({ article, variant = 'plain', style }: Props) {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const isFavourite = useAppSelector(state => selectIsFavourite(state, article.id));

  const toggle = useCallback(() => {
    dispatch(favouriteToggled(article));
  }, [dispatch, article]);

  // Feather has no filled heart, so state is shown with colour + backdrop.
  const color = isFavourite ? theme.colors.onFavourite : theme.colors.text;
  const backgroundColor = isFavourite
    ? theme.colors.favourite
    : variant === 'overlay'
    ? theme.colors.surface
    : 'transparent';

  return (
    <Pressable
      onPress={toggle}
      accessibilityRole="button"
      accessibilityLabel={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
      accessibilityState={{ selected: isFavourite }}
      hitSlop={theme.spacing.xs}
      testID={`favourite-button-${article.id}`}
      style={({ pressed }) => [
        styles.button,
        {
          width: theme.minTouchTarget,
          height: theme.minTouchTarget,
          borderRadius: theme.radius.pill,
          backgroundColor,
          opacity: pressed ? 0.7 : 1,
        },
        style,
      ]}
    >
      <Icon name="heart" color={color} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { alignItems: 'center', justifyContent: 'center' },
});
