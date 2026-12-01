import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type {
  CompositeScreenProps,
  NavigatorScreenParams,
} from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';



export type AuthStackParamList = {
  /** Set after a (simulated) registration to show a confirmation. */
  Login: { registeredUsername?: string } | undefined;
  Register: undefined;
};


type DetailsParams = { id: number };

export type HomeStackParamList = {
  Home: undefined;
  Details: DetailsParams;
};

export type FavouritesStackParamList = {
  Favourites: undefined;
  Details: DetailsParams;
};

export type MainTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  FavouritesTab: NavigatorScreenParams<FavouritesStackParamList>;
  ProfileTab: undefined;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
};

//Screen prop helpers

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

export type AuthStackScreenProps<T extends keyof AuthStackParamList> =
  CompositeScreenProps<
    NativeStackScreenProps<AuthStackParamList, T>,
    RootStackScreenProps<keyof RootStackParamList>
  >;

export type MainTabScreenProps<T extends keyof MainTabParamList> =
  CompositeScreenProps<
    BottomTabScreenProps<MainTabParamList, T>,
    RootStackScreenProps<keyof RootStackParamList>
  >;

export type HomeStackScreenProps<T extends keyof HomeStackParamList> =
  CompositeScreenProps<
    NativeStackScreenProps<HomeStackParamList, T>,
    MainTabScreenProps<keyof MainTabParamList>
  >;

export type FavouritesStackScreenProps<
  T extends keyof FavouritesStackParamList,
> = CompositeScreenProps<
  NativeStackScreenProps<FavouritesStackParamList, T>,
  MainTabScreenProps<keyof MainTabParamList>
>;

// Details is shared by the Home and Favourites stacks.
export type DetailsScreenProps =
  | HomeStackScreenProps<'Details'>
  | FavouritesStackScreenProps<'Details'>;

// Makes useNavigation() typed app-wide without passing generics. 
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
