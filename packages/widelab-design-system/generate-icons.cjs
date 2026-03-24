const { renameSync, existsSync } = require('fs');
const { execSync } = require('child_process');

const prettierrcPath = '.prettierrc';
const prettierrcSvgrPath = '.prettierrc.svgr';
const prettierrcBackupPath = '.prettierrc.backup';

try {
  // Backup original .prettierrc
  if (existsSync(prettierrcPath)) {
    renameSync(prettierrcPath, prettierrcBackupPath);
  }

  // Use .prettierrc.svgr as .prettierrc
  renameSync(prettierrcSvgrPath, prettierrcPath);

  // Run SVGR
  execSync(
    'svgr --icon --replace-attr-values "#1A1A1A=currentColor" --index-template iconIndexTemplate.cjs -d src/icons src/icons/svg --typescript --jsx-runtime automatic',
    { stdio: 'inherit' },
  );
} finally {
  // Restore original .prettierrc
  if (existsSync(prettierrcBackupPath)) {
    renameSync(prettierrcPath, prettierrcSvgrPath);
    renameSync(prettierrcBackupPath, prettierrcPath);
  }
}
