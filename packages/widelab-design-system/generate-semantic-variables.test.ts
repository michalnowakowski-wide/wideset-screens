import { describe, expect, it } from 'vitest';

import {
  extractVariableInfo,
  generateSemanticCSS,
  generateSemanticVariables,
  parseThemeFileContent,
  shouldSkipVariable,
  transformSizeNames,
} from './generate-semantic-variables.cjs';

// Type definitions for the imported functions
interface ParsedVariable {
  name: string;
  value: string;
  line: number;
}

interface SemanticVariable {
  name: string;
  value: string;
  originalName: string;
}

describe('generate-semantic-variables', () => {
  describe('extractVariableInfo', () => {
    it('should extract info for semantic-fill variables (generates 2 prefixes)', () => {
      const result = extractVariableInfo('--semantic-fill-primary-default');
      expect(result).toHaveLength(2);
      expect(result[0]).toEqual({
        tailwindPrefix: '--background-color-semantic',
        suffix: '-primary-default',
      });
      expect(result[1]).toEqual({
        tailwindPrefix: '--outline-color-semantic',
        suffix: '-primary-default',
      });
    });

    it('should extract info for semantic-text variables (generates 4 prefixes)', () => {
      const result = extractVariableInfo('--semantic-text-primary-default');
      expect(result).toHaveLength(4);
      expect(result.map((r) => r.tailwindPrefix)).toEqual([
        '--text-color-semantic',
        '--decoration-semantic',
        '--fill-semantic',
        '--stroke-semantic',
      ]);
      expect(result[0].suffix).toBe('-primary-default');
    });

    it('should extract info for single-prefix variables', () => {
      const result = extractVariableInfo('--font-size-small');
      expect(result).toHaveLength(1);
      expect(result[0]).toEqual({
        tailwindPrefix: '--text',
        suffix: '-small',
      });
    });

    it('should handle all color variants (dynamic, non-semantic, static)', () => {
      expect(extractVariableInfo('--dynamic-fill-primary')).toHaveLength(2);
      expect(extractVariableInfo('--non-semantic-stroke-primary')).toHaveLength(2);
      expect(extractVariableInfo('--static-text-primary')).toHaveLength(4);
    });

    it('should return empty array for unknown prefixes', () => {
      expect(extractVariableInfo('--unknown-variable')).toEqual([]);
      expect(extractVariableInfo('--random-prefix-value')).toEqual([]);
    });

    it('should handle variables with no suffix', () => {
      const result = extractVariableInfo('--font-size');
      expect(result).toHaveLength(1);
      expect(result[0].suffix).toBe('');
    });
  });

  describe('transformSizeNames', () => {
    it('should transform all size names correctly', () => {
      expect(transformSizeNames('-xsmall')).toBe('-xs');
      expect(transformSizeNames('-small')).toBe('-sm');
      expect(transformSizeNames('-medium')).toBe('-md');
      expect(transformSizeNames('-large')).toBe('-lg');
      expect(transformSizeNames('-xlarge')).toBe('-xl');
    });

    it('should preserve non-size parts', () => {
      expect(transformSizeNames('-primary-default')).toBe('-primary-default');
      expect(transformSizeNames('-danger-hover')).toBe('-danger-hover');
    });

    it('should handle empty suffix', () => {
      expect(transformSizeNames('')).toBe('');
    });

    it('should handle suffix without leading dash', () => {
      expect(transformSizeNames('small')).toBe('sm');
    });
  });

  describe('shouldSkipVariable', () => {
    it('should skip when semantic name equals original name', () => {
      expect(
        shouldSkipVariable(
          '--semantic-fill-primary',
          '--semantic-fill-primary',
          new Set(),
          new Set(),
        ),
      ).toBe(true);
    });

    it('should skip when semantic name exists in existing variables', () => {
      const existing = new Set(['--background-color-semantic-primary']);
      expect(
        shouldSkipVariable(
          '--background-color-semantic-primary',
          '--semantic-fill-primary',
          existing,
          new Set(),
        ),
      ).toBe(true);
    });

    it('should skip when semantic name exists in current file variables', () => {
      const current = new Set(['--background-color-semantic-primary']);
      expect(
        shouldSkipVariable(
          '--background-color-semantic-primary',
          '--semantic-fill-primary',
          new Set(),
          current,
        ),
      ).toBe(true);
    });

    it('should not skip when semantic name is unique', () => {
      expect(
        shouldSkipVariable(
          '--background-color-semantic-primary',
          '--semantic-fill-primary',
          new Set(),
          new Set(),
        ),
      ).toBe(false);
    });
  });

  describe('parseThemeFileContent', () => {
    it('should parse variables from @theme block', () => {
      const content = `@theme {
  --semantic-fill-primary: #ffffff;
  --semantic-text-primary: #000000;
}`;

      const result = parseThemeFileContent(content);
      expect(result).toHaveLength(2);
      expect(result[0]).toEqual({
        name: '--semantic-fill-primary',
        value: '#ffffff',
        line: 2,
      });
      expect(result[1]).toEqual({
        name: '--semantic-text-primary',
        value: '#000000',
        line: 3,
      });
    });

    it('should parse variables from @layer base .dark block', () => {
      const content = `@layer base {
  .dark {
    --semantic-fill-primary: #ffffff;
  }
}`;

      const result = parseThemeFileContent(content);
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('--semantic-fill-primary');
      expect(result[0].value).toBe('#ffffff');
    });

    it('should skip variables outside @theme or @layer base blocks', () => {
      const content = `--semantic-fill-primary: #ffffff;

@theme {
  --semantic-text-primary: #000000;
}`;

      const result = parseThemeFileContent(content);
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('--semantic-text-primary');
    });

    it('should skip commented lines', () => {
      const content = `@theme {
  /* comment */
  --semantic-fill-primary: #ffffff;
  // another comment
  --semantic-text-primary: #000000;
}`;

      const result = parseThemeFileContent(content);
      expect(result).toHaveLength(2);
    });

    it('should handle variables with var() values', () => {
      const content = `@theme {
  --semantic-fill-primary: var(--colors-primary-500);
}`;

      const result = parseThemeFileContent(content);
      expect(result[0].value).toBe('var(--colors-primary-500)');
    });

    it('should handle variables with semicolons', () => {
      const content = `@theme {
  --semantic-fill-primary: #ffffff;
}`;

      const result = parseThemeFileContent(content);
      expect(result[0].value).toBe('#ffffff');
    });

    it('should handle nested blocks correctly', () => {
      const content = `@theme {
  --semantic-fill-primary: #ffffff;
  .nested {
    --another-var: #000000;
  }
  --semantic-text-primary: #333333;
}`;

      const result = parseThemeFileContent(content);
      expect(result).toHaveLength(3);
      expect(result[1].name).toBe('--another-var');
    });

    it('should track line numbers correctly', () => {
      const content = `@theme {
  --var1: value1;
  --var2: value2;
}`;

      const result = parseThemeFileContent(content);
      expect(result[0].line).toBe(2);
      expect(result[1].line).toBe(3);
    });
  });

  describe('generateSemanticVariables', () => {
    it('should generate semantic variables from semantic-fill', () => {
      const variables: ParsedVariable[] = [
        { name: '--semantic-fill-primary-default', value: '#ffffff', line: 1 },
      ];

      const result = generateSemanticVariables(variables);

      expect(result).toHaveLength(2);
      expect(result[0].name).toBe('--background-color-semantic-primary-default');
      expect(result[0].value).toBe('var(--semantic-fill-primary-default)');
      expect(result[1].name).toBe('--outline-color-semantic-primary-default');
    });

    it('should transform size names in generated variables', () => {
      const variables: ParsedVariable[] = [{ name: '--font-size-small', value: '14px', line: 1 }];

      const result = generateSemanticVariables(variables);

      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('--text-sm');
      expect(result[0].value).toBe('var(--font-size-small)');
    });

    it('should skip variables that would create duplicates', () => {
      const variables: ParsedVariable[] = [
        { name: '--background-color-semantic-primary', value: '#ffffff', line: 1 },
      ];

      const result = generateSemanticVariables(variables);

      // Should skip because semantic name equals original name
      expect(result).toHaveLength(0);
    });

    it('should skip variables that exist in existingVariableNames', () => {
      const variables: ParsedVariable[] = [
        { name: '--semantic-fill-primary', value: '#ffffff', line: 1 },
      ];
      const existing = new Set(['--background-color-semantic-primary']);

      const result = generateSemanticVariables(variables, existing);

      expect(result).toHaveLength(1); // Only outline-color, background-color is skipped
      expect(result[0].name).toBe('--outline-color-semantic-primary');
    });

    it('should handle multiple variables and prevent duplicates', () => {
      const variables: ParsedVariable[] = [
        { name: '--semantic-fill-primary', value: '#ffffff', line: 1 },
        { name: '--semantic-stroke-primary', value: '#000000', line: 2 },
      ];

      const result = generateSemanticVariables(variables);

      // Both generate --outline-color-semantic-primary, but only one should be kept
      const outlineVars = result.filter((v) => v.name === '--outline-color-semantic-primary');
      expect(outlineVars).toHaveLength(1);
    });

    it('should skip variables that do not match any prefix', () => {
      const variables: ParsedVariable[] = [
        { name: '--unknown-variable', value: '#ffffff', line: 1 },
        { name: '--semantic-fill-primary', value: '#000000', line: 2 },
      ];

      const result = generateSemanticVariables(variables);

      expect(result).toHaveLength(2); // Only semantic-fill generates variables
      expect(result.every((v) => v.originalName === '--semantic-fill-primary')).toBe(true);
    });

    it('should handle complex size transformations', () => {
      const variables: ParsedVariable[] = [
        { name: '--font-size-xsmall', value: '12px', line: 1 },
        { name: '--font-size-small', value: '14px', line: 2 },
        { name: '--font-size-medium', value: '16px', line: 3 },
        { name: '--font-size-large', value: '18px', line: 4 },
        { name: '--font-size-xlarge', value: '20px', line: 5 },
      ];

      const result = generateSemanticVariables(variables);

      expect(result.map((v) => v.name)).toEqual([
        '--text-xs',
        '--text-sm',
        '--text-md',
        '--text-lg',
        '--text-xl',
      ]);
    });
  });

  describe('generateSemanticCSS', () => {
    it('should generate CSS for light theme (@theme block)', () => {
      const semanticVars: SemanticVariable[] = [
        {
          name: '--background-color-semantic-primary',
          value: 'var(--semantic-fill-primary)',
          originalName: '--semantic-fill-primary',
        },
      ];

      const result = generateSemanticCSS(semanticVars, false);

      expect(result).toBe(`@theme {
  --background-color-semantic-primary: var(--semantic-fill-primary);
}
`);
    });

    it('should generate CSS for dark theme (@layer base .dark block)', () => {
      const semanticVars: SemanticVariable[] = [
        {
          name: '--background-color-semantic-primary',
          value: 'var(--semantic-fill-primary)',
          originalName: '--semantic-fill-primary',
        },
      ];

      const result = generateSemanticCSS(semanticVars, true);

      expect(result).toBe(`@layer base {
  .dark {
    --background-color-semantic-primary: var(--semantic-fill-primary);
  }
}
`);
    });

    it('should handle multiple variables', () => {
      const semanticVars: SemanticVariable[] = [
        {
          name: '--background-color-semantic-primary',
          value: 'var(--semantic-fill-primary)',
          originalName: '--semantic-fill-primary',
        },
        {
          name: '--text-color-semantic-primary',
          value: 'var(--semantic-text-primary)',
          originalName: '--semantic-text-primary',
        },
      ];

      const result = generateSemanticCSS(semanticVars, false);

      expect(result).toContain('--background-color-semantic-primary');
      expect(result).toContain('--text-color-semantic-primary');
      expect(result.split('\n').filter((line) => line.trim().length > 0)).toHaveLength(4); // @theme, 2 vars, }
    });

    it('should handle empty variables array', () => {
      const result = generateSemanticCSS([], false);
      expect(result).toBe(`@theme {
}
`);
    });

    it('should use correct indentation for dark theme', () => {
      const semanticVars: SemanticVariable[] = [
        {
          name: '--background-color-semantic-primary',
          value: 'var(--semantic-fill-primary)',
          originalName: '--semantic-fill-primary',
        },
      ];

      const result = generateSemanticCSS(semanticVars, true);
      const lines = result.split('\n');

      expect(lines[2]).toBe(
        '    --background-color-semantic-primary: var(--semantic-fill-primary);',
      );
    });
  });

  describe('Integration: Full workflow', () => {
    it('should process a complete theme file and generate semantic CSS', () => {
      const content = `@theme {
  --semantic-fill-primary-default: #ffffff;
  --semantic-text-primary-default: #000000;
  --font-size-small: 14px;
}`;

      const variables = parseThemeFileContent(content);
      const semanticVars = generateSemanticVariables(variables);
      const css = generateSemanticCSS(semanticVars, false);

      expect(variables).toHaveLength(3);
      expect(semanticVars.length).toBeGreaterThan(0);
      expect(css).toContain('@theme');
      expect(css).toContain('--background-color-semantic-primary-default');
      expect(css).toContain('--text-sm');
    });

    it('should handle real-world scenario with multiple color variants', () => {
      const variables: ParsedVariable[] = [
        { name: '--semantic-fill-primary-default', value: '#ffffff', line: 1 },
        { name: '--semantic-fill-primary-hover', value: '#f0f0f0', line: 2 },
        { name: '--semantic-fill-primary-pressed', value: '#e0e0e0', line: 3 },
        { name: '--semantic-text-primary-default', value: '#000000', line: 4 },
      ];

      const result = generateSemanticVariables(variables);

      // Should generate 2 variables per fill (background + outline) and 4 per text
      expect(result.length).toBeGreaterThanOrEqual(6);
      expect(result.some((v) => v.name.includes('primary-default'))).toBe(true);
      expect(result.some((v) => v.name.includes('primary-hover'))).toBe(true);
      expect(result.some((v) => v.name.includes('primary-pressed'))).toBe(true);
    });
  });
});
