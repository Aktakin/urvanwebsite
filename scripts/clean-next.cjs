const fs = require('fs');
const path = require('path');

const dir = path.join(process.cwd(), '.next');

if (!fs.existsSync(dir)) {
  console.log('.next is already absent — run npm run dev or npm run build.');
  process.exit(0);
}

try {
  fs.rmSync(dir, { recursive: true, force: true });
  console.log('Removed .next — start fresh with npm run dev');
  process.exit(0);
} catch (e) {
  const code = e && e.code;
  if (code === 'EPERM' || code === 'EBUSY' || code === 'ENOTEMPTY') {
    console.error('\nCould not delete .next (files are locked).\n');
    console.error('Do this, then run: npm run clean:win');
    console.error('  1. Stop the dev server (Ctrl+C in the terminal running "npm run dev").');
    console.error('  2. Close any second terminal also running Next for this folder.');
    console.error('  3. If the repo is under OneDrive, pause sync or exclude the .next folder.');
    console.error('  4. In Task Manager, end any stray "Node.js" processes still using this project.');
    console.error('  5. Manually delete the .next folder in Explorer if the script still fails.\n');
    process.exit(1);
  }
  throw e;
}
