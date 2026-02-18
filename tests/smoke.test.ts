import { describe, expect, it } from 'vitest';
import { leadSchema } from '../lib/validation';

describe('smoke', () => {
  it('validates lead payload', () => {
    const data = leadSchema.parse({
      name: 'Иван',
      email: 'ivan@example.com',
      message: 'Хочу бота для записи клиентов',
      honeypot: ''
    });

    expect(data.email).toBe('ivan@example.com');
  });
});
