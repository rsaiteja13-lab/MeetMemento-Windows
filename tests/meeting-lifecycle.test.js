'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  AUTOMATIC_START_DELAY_MS,
  DETECTOR_INTERVAL_MS,
  END_CONFIRMATION_CHECKS,
  END_GRACE_MS,
  SHORT_AUTOMATIC_COOLDOWN_MS,
  START_CONFIRMATION_CHECKS,
  START_CONFIRMATION_MS,
  automaticRestartDelay,
  hasConfirmedMeetingEnded,
  shouldStartRecording,
  shouldStopRecording
} = require('../src/lib/meeting-lifecycle');

test('requires stable detection before automatic recording starts', () => {
  assert.ok(START_CONFIRMATION_CHECKS * DETECTOR_INTERVAL_MS >= START_CONFIRMATION_MS);
  assert.equal(shouldStartRecording(START_CONFIRMATION_CHECKS - 1), false);
  assert.equal(shouldStartRecording(START_CONFIRMATION_CHECKS), true);
  assert.equal(AUTOMATIC_START_DELAY_MS, 15000);
  assert.equal(automaticRestartDelay(20000), SHORT_AUTOMATIC_COOLDOWN_MS);
  assert.equal(automaticRestartDelay(60000), 15000);
});

test('does not stop for a short meeting-window interruption', () => {
  assert.ok(END_CONFIRMATION_CHECKS * DETECTOR_INTERVAL_MS >= END_GRACE_MS);
  assert.equal(shouldStopRecording(4), false);
  assert.equal(shouldStopRecording(END_CONFIRMATION_CHECKS - 1), false);
  assert.equal(shouldStopRecording(END_CONFIRMATION_CHECKS), true);
  assert.equal(hasConfirmedMeetingEnded(END_CONFIRMATION_CHECKS), true);
});
