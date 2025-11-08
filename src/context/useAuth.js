import { useContext } from 'react';
import { AuthContext } from './authContextValue';

// A small consumer hook that lives in its own file so the component file
// doesn't export non-components (fixes react-refresh/only-export-components).
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export default useAuth;
