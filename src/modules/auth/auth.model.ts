import z from 'zod';

const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

const authModel = z.object({
  first_name: z.string().min(2),
  last_name: z.string().min(2),
  email: z.string().email({ message: 'E-mail inválido' }),
  password: z.string().min(8, { message: 'Senha deve conter ao menos 8 caracteres' }).regex(regex, {
    message:
      'A senha deve conter ao menos uma letra maiúscula, uma letra minúscula, um número e um caractere especial.',
  }),
  role: z.enum(['ENGENHEIRO', 'ARQUITETO', 'ADMIN', 'FINANCEIRO', 'COMPRAS']),
});

const loginModel = z.object({
  email: z.string().trim().toLowerCase().email({ message: 'E-mail ou senha inválidos' }),
  password: z.string().min(8, { message: 'E-mail ou senha inválidos' }),
});

export { authModel, loginModel };
