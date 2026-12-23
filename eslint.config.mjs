import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";
import playwright from 'eslint-plugin-playwright';
import pluginJs from "@eslint/js";
import eslintConfigPrettier from 'eslint-config-prettier';

export default defineConfig([
  { files: 
    ["**/*.{js,mjs,cjs}"], 
     languageOptions: { globals: globals.node } },
     eslintConfigPrettier,
 {
   ...js.configs.recommended,
   ...playwright.configs['flat/recommended'],
    rules: {
     ... pluginJs.configs.recommended.rules,
    'no-unused-vars': 'error',
    'max-len': [
       'error',
       {
         code: 80,
         comments: 80,
       },
     ],
   }, 
   plugins: 
   { js }, 
   extends: 
   ["js/recommended"], 
   languageOptions: 
   { globals: globals.node } },
]);
