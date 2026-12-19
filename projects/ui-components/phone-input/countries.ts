/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** A country of the phone input: ISO 3166-1 alpha-2 code and calling code. */
export interface PhoneCountry {
  /** ISO code in upper case, e.g. `ES`. */
  iso: string;
  /** Calling code without `+`, e.g. `34`. */
  dial: string;
}

/**
 * ISO code and calling code of each country (ITU-T E.164 assignments).
 * Countries that share a code (NANP `+1`, `+7`, `+44`…) list it each; the
 * selected country wins when a number is parsed.
 */
const RAW =
  'AF93 AL355 DZ213 AS1 AD376 AO244 AI1 AG1 AR54 AM374 AW297 AU61 AT43 AZ994 BS1 BH973 BD880 BB1 BY375 BE32 BZ501 ' +
  'BJ229 BM1 BT975 BO591 BA387 BW267 BR55 BN673 BG359 BF226 BI257 KH855 CM237 CA1 CV238 KY1 CF236 TD235 CL56 CN86 ' +
  'CO57 KM269 CG242 CD243 CK682 CR506 CI225 HR385 CU53 CW599 CY357 CZ420 DK45 DJ253 DM1 DO1 EC593 EG20 SV503 GQ240 ' +
  'ER291 EE372 SZ268 ET251 FK500 FO298 FJ679 FI358 FR33 GF594 PF689 GA241 GM220 GE995 DE49 GH233 GI350 GR30 GL299 ' +
  'GD1 GP590 GU1 GT502 GG44 GN224 GW245 GY592 HT509 HN504 HK852 HU36 IS354 IN91 ID62 IR98 IQ964 IE353 IM44 IL972 ' +
  'IT39 JM1 JP81 JE44 JO962 KZ7 KE254 KI686 XK383 KW965 KG996 LA856 LV371 LB961 LS266 LR231 LY218 LI423 LT370 LU352 ' +
  'MO853 MG261 MW265 MY60 MV960 ML223 MT356 MH692 MQ596 MR222 MU230 YT262 MX52 FM691 MD373 MC377 MN976 ME382 MS1 ' +
  'MA212 MZ258 MM95 NA264 NR674 NP977 NL31 NC687 NZ64 NI505 NE227 NG234 NU683 KP850 MK389 MP1 NO47 OM968 PK92 PW680 ' +
  'PS970 PA507 PG675 PY595 PE51 PH63 PL48 PT351 PR1 QA974 RE262 RO40 RU7 RW250 KN1 LC1 PM508 VC1 WS685 SM378 ST239 ' +
  'SA966 SN221 RS381 SC248 SL232 SG65 SX1 SK421 SI386 SB677 SO252 ZA27 KR82 SS211 ES34 LK94 SD249 SR597 SE46 CH41 ' +
  'SY963 TW886 TJ992 TZ255 TH66 TL670 TG228 TK690 TO676 TT1 TN216 TR90 TM993 TC1 TV688 UG256 UA380 AE971 GB44 US1 ' +
  'UY598 UZ998 VU678 VA39 VE58 VN84 VG1 VI1 WF681 YE967 ZM260 ZW263';

export const PHONE_COUNTRIES: readonly PhoneCountry[] = RAW.split(' ').map((entry) => ({
  iso: entry.slice(0, 2),
  dial: entry.slice(2),
}));

/** Flag emoji of an ISO code (regional indicator letters). */
export function countryFlag(iso: string): string {
  return Array.from(iso.toUpperCase())
    .map((ch) => String.fromCodePoint(0x1f1e6 + ch.charCodeAt(0) - 65))
    .join('');
}

/**
 * Splits an E.164 number (`+34600111222`) into country and national digits.
 * `preferred` decides between countries that share the calling code.
 */
export function parsePhone(
  value: string | null | undefined,
  countries: readonly PhoneCountry[],
  preferred?: string,
): { country: PhoneCountry | null; national: string } {
  const digits = (value ?? '').replace(/\D/g, '');
  if (!value || !value.trim().startsWith('+') || !digits) return { country: null, national: digits };
  for (let len = Math.min(4, digits.length); len >= 1; len--) {
    const dial = digits.slice(0, len);
    const matches = countries.filter((c) => c.dial === dial);
    if (matches.length) {
      const country = matches.find((c) => c.iso === preferred) ?? matches[0];
      return { country, national: digits.slice(len) };
    }
  }
  return { country: null, national: digits };
}

/** Whether a value looks like a valid E.164 number: `+`, 8 to 15 digits. */
export function isValidPhone(value: string | null | undefined): boolean {
  return !!value && /^\+[1-9]\d{7,14}$/.test(value);
}
