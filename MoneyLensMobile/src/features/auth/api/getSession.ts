import {getDevelopmentApiClient} from '../../../api/client';

type SessionResponse = {
  status: number;
  code: string | undefined;
};

export async function getSession(token: string): Promise<SessionResponse> {
  const response = await getDevelopmentApiClient().get<unknown>('/session', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    // We handle 403 ourselves to preserve the email-verification message.
    validateStatus: () => true,
  });

  const data = response.data;
  let code: string | undefined;

  if (
    typeof data === 'object' &&
    data !== null &&
    'code' in data &&
    typeof data.code === 'string'
  ) {
    code = data.code;
  }

  return {status: response.status, code};
}