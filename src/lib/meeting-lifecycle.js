'use strict';

const DETECTOR_INTERVAL_MS = 1500;
const START_CONFIRMATION_MS = 8000;
const START_CONFIRMATION_CHECKS = Math.ceil(START_CONFIRMATION_MS / DETECTOR_INTERVAL_MS);
const AUTOMATIC_START_DELAY_MS = 15000;
const SHORT_AUTOMATIC_RECORDING_MS = 45000;
const SHORT_AUTOMATIC_COOLDOWN_MS = 2 * 60 * 1000;
const NORMAL_AUTOMATIC_COOLDOWN_MS = 15000;
const END_GRACE_MS = 20000;
const END_CONFIRMATION_CHECKS = Math.ceil(END_GRACE_MS / DETECTOR_INTERVAL_MS);

function shouldStartRecording(consecutiveChecks) {
  return consecutiveChecks >= START_CONFIRMATION_CHECKS;
}

function shouldStopRecording(consecutiveMissingChecks) {
  return consecutiveMissingChecks >= END_CONFIRMATION_CHECKS;
}

function hasConfirmedMeetingEnded(consecutiveMissingChecks) {
  return consecutiveMissingChecks >= END_CONFIRMATION_CHECKS;
}

function automaticRestartDelay(recordingDurationMs) {
  return recordingDurationMs < SHORT_AUTOMATIC_RECORDING_MS
    ? SHORT_AUTOMATIC_COOLDOWN_MS
    : NORMAL_AUTOMATIC_COOLDOWN_MS;
}

module.exports = {
  AUTOMATIC_START_DELAY_MS,
  DETECTOR_INTERVAL_MS,
  END_CONFIRMATION_CHECKS,
  END_GRACE_MS,
  NORMAL_AUTOMATIC_COOLDOWN_MS,
  SHORT_AUTOMATIC_COOLDOWN_MS,
  SHORT_AUTOMATIC_RECORDING_MS,
  START_CONFIRMATION_CHECKS,
  START_CONFIRMATION_MS,
  automaticRestartDelay,
  hasConfirmedMeetingEnded,
  shouldStartRecording,
  shouldStopRecording
};
