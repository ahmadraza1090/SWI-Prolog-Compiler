import { execSync } from 'child_process';
try {
  console.log(execSync('swipl --version').toString());
} catch (e) {
  console.log('swipl not found');
}
