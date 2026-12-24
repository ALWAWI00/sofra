import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({ baseDirectory: __dirname });

const config = [
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "coverage/**",
      "test-results/**",
      "playwright-report/**",
      "docs/references/**",
      "next-env.d.ts",
      "src/infrastructure/database/supabase/generatedTypes.ts",
    ],
  },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["**/infrastructure/database/supabase/*"],
              message:
                "Supabase must only be reached through the repository layer. Import from '@/infrastructure/database/repositories' instead.",
            },
          ],
        },
      ],
    },
  },
  {
    // The repository layer and server-only composition root are the only places
    // allowed to reach the Supabase client directly.
    files: [
      "src/infrastructure/**/*.ts",
      "scripts/**/*.ts",
      "tests/**/*.ts",
    ],
    rules: {
      "no-restricted-imports": "off",
    },
  },
  {
    files: ["tests/**/*.{ts,tsx}", "scripts/**/*.ts"],
    rules: {
      "no-console": "off",
    },
  },
];

export default config;
