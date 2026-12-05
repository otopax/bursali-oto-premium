import { describe, expect, it } from 'vitest';
import { businessData } from '@/lib/business';
import { buildGlobalAutoRepairSchema } from './autoRepairSchema';

const MAPS_URL = 'https://www.google.com/maps/place/BURSALI+OTO+SERV%C4%B0S/@36.6257216,29.1368531,16z/data=!3m1!4b1!4m6!3m5!1s0x14c043f908136bf7:0x197e3d1803a1d0c6!8m2!3d36.6257216!4d29.1368531!16s%2Fg%2F1hc1n_p_t';

describe('global AutoRepair JSON-LD', () => {
  it('keeps the primary telephone, adds the other two numbers, and lists only Instagram as a social profile', () => {
    const schema = buildGlobalAutoRepairSchema(businessData);

    expect(schema['@type']).toBe('AutoRepair');
    expect(schema.name).toBe('Bursalı Oto Servis');
    expect(schema.telephone).toBe('+905548812021');
    expect(schema.address.streetAddress).toBe('Taşyaka, 264. Sk. Sanayi Sitesi 1/2');
    expect(schema.address.postalCode).toBe('48300');
    expect(schema.openingHours).toBe('Mo-Sa 08:30-19:30');
    expect(schema.openingHoursSpecification.map((spec) => spec.dayOfWeek).flat()).not.toContain('Sunday');
    expect(schema.contactPoint.map((point) => point.telephone).every((phone) => /^\+\d{10,15}$/.test(phone))).toBe(true);
    expect(schema.hasMap).toBe(MAPS_URL);
    expect(schema.sameAs).toEqual([
      MAPS_URL,
      'https://www.instagram.com/bursaliotoserviss',
    ]);
    expect(schema.sameAs.some((url) => url.includes('facebook.com'))).toBe(false);
    expect(schema.sameAs.some((url) => /twitter\.com|x\.com/i.test(url))).toBe(false);
    expect(schema.contactPoint.map((point) => point.telephone)).toEqual([
      '+905548812021',
      '+905559761181',
      '+902526141586',
    ]);
    expect(schema.contactPoint.every((point) => point['@type'] === 'ContactPoint')).toBe(true);
  });
});
