import { getPathFromState, getStateFromPath } from '@react-navigation/native';
import { formatDocumentTitle, linking } from '../linking';

const config = linking.config!;
const stateFor = (path: string) => getStateFromPath(path, config);

type RouteNode = { name: string; params?: object; state?: StateNode };
type StateNode = { index?: number; routes: RouteNode[] };

const focusedRoute = (path: string): RouteNode => {
  let state = stateFor(path) as StateNode | undefined;
  let route: RouteNode | undefined;
  while (state) {
    route = state.routes[state.index ?? state.routes.length - 1];
    state = route.state;
  }
  if (!route) {
    throw new Error(`No route for ${path}`);
  }
  return route;
};

describe('web URLs', () => {
  it('opens the landing page at the site root', () => {
    expect(focusedRoute('/').name).toBe('Welcome');
  });

  it('maps the auth screens to their own paths', () => {
    expect(focusedRoute('/login').name).toBe('Login');
    expect(focusedRoute('/register').name).toBe('Register');
  });

  it('maps the signed-in tabs to their own paths', () => {
    expect(focusedRoute('/home').name).toBe('Home');
    expect(focusedRoute('/favourites').name).toBe('Favourites');
    expect(focusedRoute('/profile').name).toBe('ProfileTab');
  });

  it('parses the article id as a number, matching the typed route params', () => {
    const route = focusedRoute('/article/41416');
    expect(route.name).toBe('Details');
    expect(route.params).toEqual({ id: 41416 });
  });

  it('keeps the list screen under a directly opened article, so back works', () => {
    const homeTab = (stateFor('/article/5') as StateNode).routes[0].state!.routes[0];
    expect(homeTab.state!.routes.map(r => r.name)).toEqual(['Home', 'Details']);
  });

  it('builds the article URL from navigation state', () => {
    const state = stateFor('/favourites/article/7');
    expect(getPathFromState(state!, config)).toBe('/favourites/article/7');
  });
});

describe('formatDocumentTitle', () => {
  it('suffixes screen titles with the app name', () => {
    expect(formatDocumentTitle({ title: 'Sign in' }, { name: 'Login' })).toBe('Sign in · Orbit');
    expect(formatDocumentTitle(undefined, { name: 'Welcome' })).toBe('Welcome · Orbit');
  });

  it('does not repeat the name when the screen is already called Orbit', () => {
    expect(formatDocumentTitle({ title: 'Orbit' }, { name: 'Home' })).toBe('Orbit');
  });
});
