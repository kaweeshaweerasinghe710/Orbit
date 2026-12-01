import { authReducer, initialAuthState } from '../authSlice';
import { login, logout, restoreSession } from '../authThunks';
import type { AuthUser } from '../../types';

const user: AuthUser = {
  id: 1,
  username: 'emilys',
  firstName: 'Emily',
  lastName: 'Johnson',
  email: 'emily.johnson@x.dummyjson.com',
};

describe('authSlice', () => {
  it('starts in the restoring state with no user', () => {
    expect(authReducer(undefined, { type: '@@INIT' })).toEqual(initialAuthState);
    expect(initialAuthState.status).toBe('restoring');
  });

  it('becomes authenticated when a stored session is restored', () => {
    const state = authReducer(initialAuthState, restoreSession.fulfilled(user, 'req'));
    expect(state).toEqual({ status: 'authenticated', user });
  });

  it('becomes unauthenticated when there is no stored session', () => {
    const state = authReducer(initialAuthState, restoreSession.fulfilled(null, 'req'));
    expect(state).toEqual({ status: 'unauthenticated', user: null });
  });

  it('stores the user after a successful login', () => {
    const state = authReducer(
      { status: 'unauthenticated', user: null },
      login.fulfilled(user, 'req', { username: 'emilys', password: 'emilyspass' }),
    );
    expect(state).toEqual({ status: 'authenticated', user });
  });

  it('stays signed out when login fails', () => {
    const before = { status: 'unauthenticated', user: null } as const;
    const state = authReducer(
      before,
      login.rejected(null, 'req', { username: 'emilys', password: 'wrong' }, 'Invalid credentials'),
    );
    expect(state).toEqual(before);
  });

  it('clears the user on logout', () => {
    const state = authReducer({ status: 'authenticated', user }, logout.fulfilled(undefined, 'req'));
    expect(state).toEqual({ status: 'unauthenticated', user: null });
  });
});
