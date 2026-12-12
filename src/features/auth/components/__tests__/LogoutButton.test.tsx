import React from 'react';
import { Alert } from 'react-native';
import ReactTestRenderer from 'react-test-renderer';
import { Provider } from 'react-redux';
import { setupStore } from '../../../../store';
import { ThemeProvider } from '../../../../theme';
import { login } from '../../store/authThunks';
import { selectAuthStatus } from '../../store/authSlice';
import type { AuthUser } from '../../types';
import { LogoutButton } from '../LogoutButton';

const user: AuthUser = {
  id: 1,
  username: 'emilys',
  firstName: 'Emily',
  lastName: 'Johnson',
  email: 'emily@example.com',
};

const renderSignedIn = async () => {
  const store = setupStore();
  store.dispatch(login.fulfilled(user, 'req', { username: 'emilys', password: 'x' }));
  let renderer!: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(async () => {
    renderer = ReactTestRenderer.create(
      <Provider store={store}>
        <ThemeProvider>
          <LogoutButton />
        </ThemeProvider>
      </Provider>,
    );
  });
  const press = (testID: string) =>
    ReactTestRenderer.act(async () => {
      renderer.root.findByProps({ testID }).props.onPress();
    });
  const dialogVisible = () =>
    renderer.root.findAllByProps({ testID: 'logout-dialog-confirm' }).length > 0;
  return { store, press, dialogVisible };
};

it('opens the in-app popup (not a system alert) and stays signed in on Cancel', async () => {
  const alertSpy = jest.spyOn(Alert, 'alert');
  const { store, press, dialogVisible } = await renderSignedIn();
  expect(dialogVisible()).toBe(false);

  await press('header-logout');
  expect(dialogVisible()).toBe(true);
  expect(alertSpy).not.toHaveBeenCalled();

  await press('logout-dialog-cancel');
  expect(dialogVisible()).toBe(false);
  expect(selectAuthStatus(store.getState())).toBe('authenticated');
  alertSpy.mockRestore();
});

it('logs out after confirming in the popup', async () => {
  const { store, press } = await renderSignedIn();

  await press('header-logout');
  await press('logout-dialog-confirm');
  expect(selectAuthStatus(store.getState())).toBe('unauthenticated');
});
