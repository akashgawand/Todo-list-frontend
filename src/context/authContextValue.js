import { createContext } from 'react';

// Keeps only the context object here. This file exports no components so
// react-refresh won't complain about mixed exports.
export const AuthContext = createContext(null);
