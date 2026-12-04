
const MINUTE = 60000;

export const GLOBAL_THROTTLE = {
    long : { name: 'long',  ttl: MINUTE, limit: 100 }
}

export const AUTH_THROTTLE = {
  login:          { long: { limit: 5,  ttl: MINUTE } },
  register:       { long: { limit: 10, ttl: 60 * MINUTE } },
  refresh:        { long: { limit: 20, ttl: MINUTE } },
	session:        { long: { limit: 60, ttl: MINUTE } },
  logout:         { long: { limit: 10, ttl: MINUTE } },
  google:         { long: { limit: 20, ttl: MINUTE } },
  changePassword: { long: { limit: 5,  ttl: 15 * MINUTE } },
  forgotPassword: { long: { limit: 3,  ttl: 15 * MINUTE } },
  resetPassword:  { long: { limit: 5,  ttl: 15 * MINUTE } },
  twoFaSetup:     { long: { limit: 5,  ttl: MINUTE } },
  twoFaEnable:    { long: { limit: 5,  ttl: 5 * MINUTE } },
  twoFaVerify:    { long: { limit: 5,  ttl: 5 * MINUTE } },
};