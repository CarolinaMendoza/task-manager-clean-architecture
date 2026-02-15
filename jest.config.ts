import type { Config } from "jest";
import nextJest from "next/jest.js";

const createJestConfig = nextJest({
  dir: "./",
});

const config: Config = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
    "\\.(css|less|scss|sass)$": "identity-obj-proxy",
  },
  collectCoverage: true,
  collectCoverageFrom: [
    "src/**/*.{ts,tsx}",
    "!src/app/api/**",
    "!src/**/*.d.ts",
    "!src/**/index.ts",
    "!src/**/page.tsx",
    "!src/**/layout.tsx",
    "!src/infrastructure/mocks/**",
    "!src/presentation/components/MswInit.tsx",
    "!src/infrastructure/mocks/server.ts",
  ],
  coverageDirectory: "coverage",
};

export default createJestConfig(config);
