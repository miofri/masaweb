import { test } from 'node:test';
import assert from 'node:assert/strict';

import { readEnvironment } from '../src/config/environment.js';

test('defaults to development on port 3001', () => {
  assert.deepEqual(readEnvironment({}), {
    port: 3001,
    isProduction: false,
  });
});

test('accepts a configured port and production mode', () => {
  assert.deepEqual(readEnvironment({ PORT: '8080', NODE_ENV: 'production' }), {
    port: 8080,
    isProduction: true,
  });
});

test('rejects invalid ports', () => {
  for (const port of ['-1', '0', '65536', 'abc', '1.5', '']) {
    assert.throws(() => readEnvironment({ PORT: port }), /PORT/);
  }
});
