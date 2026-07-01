#!/usr/bin/env tsx
/**
 * Purane POS migration JSON se PostgreSQL import
 * PROMPT M3 se full implementation aayegi
 *
 * Usage:
 *   npm run migrate:dry-run
 *   npm run migrate
 */
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const jsonPath = process.env.MIGRATION_JSON_PATH
  ?? path.resolve(process.cwd(), 'data/migration.json');

console.log('=== A One Migration Import ===');
console.log('Mode:', dryRun ? 'DRY RUN' : 'LIVE');
console.log('File:', jsonPath);

if (!existsSync(jsonPath)) {
  console.error('\nFile nahi mili:', jsonPath);
  console.error('Purane POS se Backup → Migrate tab se JSON download karo.');
  console.error('Phir data/migration.json mein rakho.');
  process.exit(1);
}

const raw = readFileSync(jsonPath, 'utf-8');
const payload = JSON.parse(raw);

const collections = payload.collections ?? payload;
const counts: Record<string, number> = {};

for (const [key, value] of Object.entries(collections)) {
  if (Array.isArray(value)) counts[key] = value.length;
}

console.log('\nCollection counts:');
for (const [k, v] of Object.entries(counts)) {
  console.log(`  ${k}: ${v}`);
}

if (dryRun) {
  console.log('\n✓ Dry run complete — koi data write nahi hua.');
  console.log('Full import ke liye PROMPT M3 chalao.');
} else {
  console.log('\n⚠ Full import abhi implement nahi — PROMPT M3 use karo.');
  process.exit(1);
}
