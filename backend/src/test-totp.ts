// totp-check.mjs
import crypto from 'node:crypto';
import { generate } from 'otplib';

const secret = 'JBSWY3DPEHPK3PXPJBSWY3DPEHPK3PXP';
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

function base32Decode(s: string) {
  let bits = '';
  for (const c of s.toUpperCase()) bits += ALPHABET.indexOf(c).toString(2).padStart(5, '0');
  const bytes = [];
  for (let i = 0; i + 8 <= bits.length; i += 8) bytes.push(parseInt(bits.slice(i, i + 8), 2));
  return Buffer.from(bytes);
}

function totp(unixSeconds: number) {
  const buf = Buffer.alloc(8);
  buf.writeBigUInt64BE(BigInt(Math.floor(unixSeconds / 30)));
  const h = crypto.createHmac('sha1', base32Decode(secret)).update(buf).digest();
  const o = h[19] & 0xf;
  const n = ((h[o] & 0x7f) << 24) | (h[o + 1] << 16) | (h[o + 2] << 8) | h[o + 3];
  return String(n % 1_000_000).padStart(6, '0');
}

const now = Math.floor(Date.now() / 1000);
console.log('server UTC time :', new Date().toISOString());
console.log('manual code     :', totp(now));
console.log('otplib code     :', await generate({ secret }));

// pass the code from your phone: node totp-check.mjs 123456
const phone = process.argv[2];
if (phone) {
  for (let i = -2880; i <= 2880; i++) {          // search +/- 24 hours
    if (totp(now + i * 30) === phone) {
      console.log(`phone code matches the server at offset ${i * 30} seconds`);
    }
  }
}