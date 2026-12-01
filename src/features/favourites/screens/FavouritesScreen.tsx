import React, { useCallback } from 'react';
import {
  FlatList,
  ListRenderItem,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { AppText, Screen, StateView } from '../../../components';
import type { FavouritesStackScreenProps } from '../../../navigation/types';
import { useAppSelector } from '../../../store/hooks';
import { useTheme } from '../../../theme';
import { ArticleCard } from '../../news/components/ArticleCard';
import { FavouriteArticle, selectAllFavourites } from '../store/favouritesSlice';

const TWO_COLUMN_MIN_WIDTH = 720;
const keyExtractor = (item: FavouriteArticle) => String(item.id);

// Saved articles, read from Redux (hydrated from AsyncStorage), newest first
export function FavouritesScreen({ navigation }: FavouritesStackScreenProps<'Favourites'>) {
  const theme = useTheme();
  const { width } = useWindowDimensions();
  const numColumns = width >= TWO_COLUMN_MIN_WIDTH ? 2 : 1;
  const favourites = useAppSelector(selectAllFavourites);

  const openArticle = useCallback(
    (id: number) => navigation.navigate('Details', { id }),
    [navigation],
  );

  const renderItem: ListRenderItem<FavouriteArticle> = useCallback(
    ({ item }) => <ArticleCard article={item} onPress={openArticle} />,
    [openArticle],
  );

  if (favourites.length === 0) {
    return (
      <Screen>
        <StateView
          testID="favourites-empty"
          icon="heart"
          title="No favourites yet"
          message="Tap the heart on any article to save it here. Saved articles stay available offline."
          actionLabel="Browse articles"
          onAction={() => navigation.navigate('HomeTab', { screen: 'Home' })}
        />
      </Screen>
    );
  }

  return (
    <Screen>
      <FlatList
        testID="favourites-list"
        key={`columns-${numColumns}`}
        data={favourites}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        numColumns={numColumns}
        columnWrapperStyle={numColumns > 1 ? { gap: theme.spacing.lg } : undefined}
        contentContainerStyle={[
          styles.content,
          { padding: theme.spacing.lg, gap: theme.spacing.lg },
        ]}
        ListHeaderComponent={
          <AppText variant="label" muted testID="favourites-count">
            {favourites.length} saved {favourites.length === 1 ? 'article' : 'articles'}
          </AppText>
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { width: '100%', maxWidth: 1100, alignSelf: 'center' },
});
