import { getErrorMessage } from '../errors';

describe('getErrorMessage', () => {
  it('maps a network failure to an offline message', () => {
    expect(
      getErrorMessage({ status: 'FETCH_ERROR', error: 'TypeError' }),
    ).toMatch(/no internet/i);
  });

  it('maps a timeout to a timeout message', () => {
    expect(
      getErrorMessage({ status: 'TIMEOUT_ERROR', error: 'timeout' }),
    ).toMatch(/timed out/i);
  });

  it('prefers the server message for 4xx responses', () => {
    expect(
      getErrorMessage({
        status: 400,
        data: { message: 'Invalid credentials' },
      }),
    ).toBe('Invalid credentials');
  });

  it('hides server details for 5xx responses', () => {
    expect(getErrorMessage({ status: 503, data: 'boom' })).toMatch(
      /server is having trouble/i,
    );
  });

  it('falls back for serialized and missing errors', () => {
    expect(getErrorMessage({ message: 'Oops' })).toBe('Oops');
    expect(getErrorMessage(undefined)).toMatch(/something went wrong/i);
  });
});
