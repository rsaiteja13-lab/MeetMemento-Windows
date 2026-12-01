'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { MeetingStore } = require('../src/lib/meeting-store');

function writeMeeting(root, folderName, id, endedAt) {
  const folder = path.join(root, folderName);
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(path.join(folder, 'metadata.json'), JSON.stringify({
    id,
    title: id,
    startedAt: new Date(endedAt.getTime() - 60000).toISOString(),
    endedAt: endedAt.toISOString(),
    folderName
  }));
}

test('permanently deletes only completed recordings older than 90 days', (context) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'meetmemento-retention-'));
  context.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const now = new Date('2026-12-01T12:00:00.000Z');
  const ninetyDays = 90 * 24 * 60 * 60 * 1000;
  writeMeeting(root, 'old', 'old', new Date(now.getTime() - ninetyDays - 1));
  writeMeeting(root, 'boundary', 'boundary', new Date(now.getTime() - ninetyDays));
  writeMeeting(root, 'recent', 'recent', new Date(now.getTime() - 1000));
  fs.mkdirSync(path.join(root, 'interrupted-without-metadata'));

  const result = new MeetingStore(root).deleteExpiredRecordings(90, now);

  assert.deepEqual(result.deletedIds, ['old']);
  assert.equal(result.failures.length, 0);
  assert.equal(fs.existsSync(path.join(root, 'old')), false);
  assert.equal(fs.existsSync(path.join(root, 'boundary')), true);
  assert.equal(fs.existsSync(path.join(root, 'recent')), true);
  assert.equal(fs.existsSync(path.join(root, 'interrupted-without-metadata')), true);
});
