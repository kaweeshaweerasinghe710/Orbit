import React from 'react';
import { Alert, AlertButton } from 'react-native';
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
  const press = () =>
    ReactTestRenderer.act(async () => {
      renderer.root.findByProps({ testID: 'header-logout' }).props.onPress();
    });
  return { store, press };
};

/** Presses the dialog button with this label, as the user would. */
const chooseInAlert = async (spy: jest.SpyInstance, label: string) => {
  const buttons = spy.mock.calls[0][2] as AlertButton[];
  await ReactTestRenderer.act(async () => {
    buttons.find(b => b.text === label)?.onPress?.();
  });
};

afterEach(() => {
  jest.restoreAllMocks();
});

it('asks for confirmation and stays signed in on Cancel', async () => {
  const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  const { store, press } = await renderSignedIn();

  await press();
  expect(alertSpy).toHaveBeenCalledWith('Log out?', expect.any(String), expect.any(Array));

  await chooseInAlert(alertSpy, 'Cancel');
  expect(selectAuthStatus(store.getState())).toBe('authenticated');
});

it('logs out after the user confirms', async () => {
  const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation(() => {});
  const { store, press } = await renderSignedIn();

  await press();
  await chooseInAlert(alertSpy, 'Log out');
  expect(selectAuthStatus(store.getState())).toBe('unauthenticated');
});
