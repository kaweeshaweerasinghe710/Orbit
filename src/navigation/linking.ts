import type { LinkingOptions } from '@react-navigation/native';
import type { RootStackParamList } from './types';

const articleId = {
  parse: { id: Number },
  stringify: { id: (id: number) => String(id) },
};


export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ['orbit://'],
  config: {
    screens: {
      Auth: {
        screens: {
          Welcome: '',
          Login: 'login',
          Register: 'register',
        },
      },
      Main: {
        screens: {
          HomeTab: {
            // Opening /article/:id directly still puts Home underneath, so back works.
            initialRouteName: 'Home',
            screens: {
              Home: 'home',
              Details: { path: 'article/:id', ...articleId },
            },
          },
          FavouritesTab: {
            initialRouteName: 'Favourites',
            screens: {
              Favourites: 'favourites',
              Details: { path: 'favourites/article/:id', ...articleId },
            },
          },
          ProfileTab: 'profile',
        },
      },
    },
  },
};


export const formatDocumentTitle = (
  options: { title?: string } | undefined,
  route: { name: string } | undefined,
): string => {
  const title = options?.title ?? route?.name;
  return title && title !== 'Orbit' ? `${title} · Orbit` : 'Orbit';
};
