/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-expo',
  // Mesmo alias do tsconfig: o Metro resolve o @/ sozinho, o Jest não.
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  collectCoverageFrom: ['src/shared/**/*.{ts,tsx}', '!src/**/*.d.ts', '!src/shared/testing/**'],
};
