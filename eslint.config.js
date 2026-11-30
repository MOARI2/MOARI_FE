import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      // React 19 컴파일러 규칙. 데이터 조회·props 동기화 구조를 바꿔야 해서
      // 당장은 에러 대신 경고로 표시하고, 후속 Issue에서 하나씩 리팩토링한다.
      'react-hooks/set-state-in-effect': 'warn',
    },
  },
])
