import { check } from './check.mjs';

const report = await check(process.argv.slice(2), process.env.NEXFLOW_REVIEW_TOKEN);
console.log(JSON.stringify(report));
process.exitCode = report.status === 'approved' ? 0 : report.status === 'unverified' ? 2 : 1;
