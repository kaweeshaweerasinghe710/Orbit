import React, { useCallback, useState } from 'react';
import { ConfirmDialog } from '../../../components';
import { useAppDispatch } from '../../../store/hooks';
import { logout } from '../store/authThunks';


export function useLogoutConfirmation() {
  const dispatch = useAppDispatch();
  const [visible, setVisible] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const requestLogout = useCallback(() => setVisible(true), []);
  const cancel = useCallback(() => setVisible(false), []);
  const confirm = useCallback(async () => {
    setLoggingOut(true);
    await dispatch(logout());
    setLoggingOut(false);
    setVisible(false);
  }, [dispatch]);

  const dialog = (
    <ConfirmDialog
      visible={visible}
      icon="log-out"
      title="Log out?"
      message="You'll need to sign in again to see your favourites."
      confirmLabel="Log out"
      destructive
      loading={loggingOut}
      onConfirm={confirm}
      onCancel={cancel}
      testID="logout-dialog"
    />
  );

  return { requestLogout, loggingOut, dialog };
}
