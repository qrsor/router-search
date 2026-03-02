# Linting & Formatting Configuration

## Overview

The project uses **ESLint**, **Prettier**, and **EditorConfig** for code quality and consistency.

---

## Tools

### ESLint
- **Version:** v9+ (flat config)
- **Purpose:** Code linting and error detection
- **Config:** `eslint.config.js`
- **Plugins:** TypeScript, Prettier integration

### Prettier
- **Purpose:** Code formatting
- **Config:** `.prettierrc`
- **Integration:** Works with ESLint

### EditorConfig
- **Purpose:** Cross-editor consistency
- **Config:** `.editorconfig`

---

## Configuration Files

### `eslint.config.js` (Modern Flat Config)
```javascript
- TypeScript support
- Prettier integration
- Recommended rules
- Minimal custom rules
```

**Ignored Files:**
- `node_modules/**`
- `dist/**`
- `output/**`
- `**/*.js` (compiled)
- `**/*.d.ts`
- `**/*.map`

**Custom Rules (minimal):**
- `@typescript-eslint/no-explicit-any`: warn
- `@typescript-eslint/no-unused-vars`: warn (ignore args starting with `_`)

### `.prettierrc`
```json
{
  "semi": true,
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2,
  "trailingComma": "es5"
}
```

### `.editorconfig`
```ini
[*]
charset = utf-8
indent_style = space
indent_size = 2
end_of_line = lf
insert_final_newline = true
trim_trailing_whitespace = true
```

---

## NPM Scripts

### Linting
```bash
npm run lint              # Check for linting errors
npm run lint:fix          # Auto-fix linting errors
```

### Formatting
```bash
npm run format            # Format all TypeScript files
npm run format:check      # Check formatting (no changes)
```

---

## Usage

### Before Committing
```bash
npm run format            # Format code
npm run lint:fix          # Fix auto-fixable issues
npm run build             # Verify compilation
```

### IDE Setup

#### VS Code
1. Install extensions:
   - ESLint
   - Prettier
   - EditorConfig

2. Enable in settings:
   ```json
   {
     "editor.formatOnSave": true,
     "editor.defaultFormatter": "esbenp.prettier-vscode",
     "eslint.validate": ["typescript"]
   }
   ```

#### JetBrains IDEs (IntelliJ, WebStorm)
1. Enable plugins:
   - ESLint (built-in)
   - Prettier (built-in)
   - EditorConfig (built-in)

2. Settings:
   - Languages & Frameworks → JavaScript → Prettier: Enable
   - Languages & Frameworks → JavaScript → Code Quality Tools → ESLint: Enable
   - Check "Run eslint --fix on save"

---

## Why Flat Config?

ESLint v9+ uses flat config (`eslint.config.js`) instead of legacy `.eslintrc.json`:

**Benefits:**
- ✅ Modern JavaScript/TypeScript syntax
- ✅ Better TypeScript support
- ✅ Simpler ignores configuration
- ✅ No separate `.eslintignore` file needed
- ✅ More flexible and composable

**Migration:** Old `.eslintrc.json` and `.eslintignore` removed, replaced with `eslint.config.js`.

---

## Configuration Philosophy

**Minimal & Sensible Defaults:**
- Start with recommended configs
- Add only necessary custom rules
- Prefer warnings over errors for style issues
- Auto-fix when possible
- Keep configuration simple

---

## Troubleshooting

### ESLint not working in IDE
- Restart IDE after installing plugins
- Check that `eslint.config.js` is in project root
- Verify ESLint extension is enabled

### Formatting conflicts
- Prettier config overrides ESLint style rules
- Use `npm run format` to apply Prettier formatting
- Use `npm run lint:fix` for other fixes

### Build errors after linting
- Check `npm run lint` output
- Some issues require manual fixes
- TypeScript errors vs ESLint warnings are different

---

## Commands Reference

| Command | Purpose |
|---------|---------|
| `npm run lint` | Check for linting errors |
| `npm run lint:fix` | Auto-fix linting issues |
| `npm run format` | Format all TS files |
| `npm run format:check` | Check formatting only |
| `npm run build` | Compile TypeScript |

---

## Summary

✅ ESLint v9 flat config  
✅ TypeScript support  
✅ Prettier integration  
✅ EditorConfig for consistency  
✅ Minimal configuration  
✅ Auto-fix capabilities  
✅ IDE integration ready  

**Status:** Configured and tested ✓

