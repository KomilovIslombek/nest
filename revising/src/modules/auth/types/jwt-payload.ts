import type { Roles } from '../../../../generated/prisma/enums.js';

/** What we put inside both the access and the refresh token. */
export type JwtPayload = { sub: number; role: Roles };
