import { describe, expect, it } from 'vitest';
import { businessData } from '@/lib/business';
import { buildGlobalAutoRepairSchema } from './autoRepairSchema';

const MAPS_URL = 'https://www.google.com/maps/place/BURSALI+OTO+SERV%C4%B0S/@36.6257216,29.1368531,16z/data=!3m1!4b1!4m6!3m5!1s0x14c043f908136bf7:0x197e3d1803a1d0c6!8m2!3d36.6257216!4d29.1368531!16s%2Fg%2F1hc1n_p_t';

describe('global AutoRepair JSON-LD', () => {
  it('keeps the primary telephone and adds the landline, hasMap, and Facebook', () => {
    const schema = buildGlobalAutoRepairSchema(businessData);

    expect(schema['@type']).toBe('AutoRepair');
    expect(schema.telephone).toBe('+905548812021');
    expect(schema.hasMap).toBe(MAPS_URL);
    expect(schema.sameAs).toEqual([
      MAPS_URL,
      'https://www.instagram.com/bursaliotoserviss',
      'https://facebook.com/bursaliotoservis',
    ]);
    expect(schema.contactPoint.map((point) => point.telephone)).toEqual([
      '+905548812021',
      '+902526141586',
    ]);
    expect(schema.contactPoint.every((point) => point['@type'] === 'ContactPoint')).toBe(true);
  });
});
