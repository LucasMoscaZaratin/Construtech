import { prisma } from '@/libs/prisma';
import { comparePassword } from '@/libs/bcrypt';
import { generateAccessToken, generateRefreshToken } from '@/libs/jwt';

export const loginService = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({
    where: { email },
    include: { company: true },
  });

  if (!user) throw new Error('Credenciais inválidas');
  if (user.is_active !== 'ACTIVE') throw new Error('Usuário inativo');

  const valid = await comparePassword(password, user.password);
  if (!valid) throw new Error('Credenciais Inválidas');

  const accessToken = generateAccessToken({
    sub: user.id,
    companyId: user.company_id,
    role: user.role,
  });

  const refreshToken = generateRefreshToken(user.id);

  return {
    accessToken,
    refreshToken,
    user: {
      id: user.id,
      name: `${user.first_name} ${user.last_name}`,
      email: user.email,
      role: user.role,
      companyId: user.company_id,
    },
  };
};
