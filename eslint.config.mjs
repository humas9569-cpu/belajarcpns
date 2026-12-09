import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { FlatCompat } from "@eslint/eslintrc";

const __dirname = dirname(fileURLToPath(import.meta.url));

const compat = new FlatCompat({ baseDirectory: __dirname });

const eslintConfig = [
  {
    // Build output, generated files, and non-source folders.
    ignores: [
      ".next/**",
      "node_modules/**",
      "next-env.d.ts",
      ".codegraph/**",
      ".claude/**",
      "coverage/**",
      "public/**",
    ],
  },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    // Pratinjau gambar soal di panel admin memuat URL eksternal/SVG arbitrer tanpa optimizer
    // next/image; mengganti ke <Image /> akan mengubah perilaku tampilan.
    files: [
      "src/components/admin/package-question-curator.tsx",
      "src/components/admin/quick-edit-question-dialog.tsx",
    ],
    rules: { "@next/next/no-img-element": "off" },
  },
];

export default eslintConfig;
