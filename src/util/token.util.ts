import { randomBytes } from 'crypto';

export const generateToken = (length = 32): string => {
  return randomBytes(length).toString('hex');
};

export const isTokenExpired = (expiresAt: Date): boolean => {
  return expiresAt.getTime() < Date.now();
};
