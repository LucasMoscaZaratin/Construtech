import 'dotenv/config';

const required = (key: string) => {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Variável de ambiente ${key} não definida`);
  }
  return value;
};

export const env = {
  JWT_SECRET: required('JWT_SECRET'),
  JWT_REFRESH_SECRET: required('JWT_REFRESH_SECRET'),
  DATABASE_URL: required('DATABASE_URL'),
};
