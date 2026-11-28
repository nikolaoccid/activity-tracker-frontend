import { client, type LoginDto, queryRoots, request } from '../../../shared/api';

export const authKeys = {
  all: [queryRoots.auth] as const,
  me: () => [...authKeys.all, 'me'] as const,
};

export const login = (credentials: LoginDto) => request(client.auth.authControllerLoginJwt(credentials));

export const getMe = () => request(client.users.usersControllerMe());
