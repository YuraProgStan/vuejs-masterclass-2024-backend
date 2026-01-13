import * as bcrypt from 'bcrypt';

export const hash = async (value: string, salt = 10): Promise<string> => {
  const saltRounds = await bcrypt.genSalt(salt);
  const valueHash = await bcrypt.hash(value, saltRounds);
  return valueHash;
};

export const comparePassword = async (
  password: string,
  hash: string,
): Promise<boolean> => {
  const result: boolean = await bcrypt.compare(password, hash);
  return result;
};
