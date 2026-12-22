import { useAuthStore } from '@/shared/stores/auth.store';
import { router } from 'expo-router';
import { useState } from 'react';

export const useAuthViewModel = () => {
  const [userName, setUserName] = useState('');

  const { setAuthenticated } = useAuthStore();

  const canSubmit = userName.length > 0;

  const handleSubmmit = () => {
    if (!canSubmit) return;
    setAuthenticated(userName);
    router.replace('/(private)/home');
  };

  return {
    userName,
    canSubmit,
    setUserName,
    handleSubmmit,
  };
};
