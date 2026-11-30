import React from 'react';
import { Screen, StateView } from '../../../components';
import type { FavouritesStackScreenProps } from '../../../navigation/types';

export function FavouritesScreen(_props: FavouritesStackScreenProps<'Favourites'>) {
  return (
    <Screen>
      <StateView
        icon="heart"
        title="No favourites yet"
        message="Tap the heart on any article to save it here."
      />
    </Screen>
  );
}
