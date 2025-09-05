import { resetLicenseUsage } from "./index";

console.log('Test Reset License Usage Script is starting...');

resetLicenseUsage().then(() => {
  console.log('Test Reset License Usage completed successfully.');
  process.exit(0);
});
