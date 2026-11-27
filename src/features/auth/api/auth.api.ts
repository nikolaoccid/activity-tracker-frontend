import { client, type LoginDto, type LoginResponseDto, queryRoots, request, type User } from '../../../shared/api';

export const authKeys = {
  all: [queryRoots.auth] as const,
  me: () => [...authKeys.all, 'me'] as const,
};

export const login = (credentials: LoginDto) =>
  request<LoginResponseDto>(client.auth.authControllerLoginJwt(credentials));

export const getMe = () => request<User>(client.users.usersControllerMe());
