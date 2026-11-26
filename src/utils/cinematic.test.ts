import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CINEMATIC_BEATS,
  CINEMATIC_DURATION_SECONDS,
  calculateAgentPrice,
  computeBeatOpacity,
  computeCinematicFrame,
  formatMonthlyPrice,
  getActiveBeatIndex,
  validateDeploymentForm,
} from './cinematic';

test('Beat 0 is immediately visible at scroll progress 0 and fades out after end', () => {
  const first = CINEMATIC_BEATS[0];
  assert.equal(computeBeatOpacity(0, first.start, first.end, true, false), 1);
  assert.equal(computeBeatOpacity(first.end + 0.05, first.start, first.end, true, false), 0);
});

test('Final beat holds full opacity through progress 1.0', () => {
  const last = CINEMATIC_BEATS[CINEMATIC_BEATS.length - 1];
  assert.equal(computeBeatOpacity(1, last.start, last.end, false, true), 1);
  assert.equal(computeBeatOpacity(0.1, last.start, last.end, false, true), 0);
});

test('Middle beat fades smoothly in, peaks at midpoint, and fades out', () => {
  const midBeat = CINEMATIC_BEATS[3];
  const mid = (midBeat.start + midBeat.end) / 2;
  assert.equal(computeBeatOpacity(mid, midBeat.start, midBeat.end), 1);
  assert.equal(computeBeatOpacity(midBeat.start - 0.02, midBeat.start, midBeat.end), 0);
  const edgeIn = computeBeatOpacity(midBeat.start + 0.01, midBeat.start, midBeat.end);
  assert.ok(edgeIn > 0 && edgeIn < 1);
});

test('computeCinematicFrame produces bounded compositor transforms and duration', () => {
  const start = computeCinematicFrame(0);
  assert.equal(start.elapsedSeconds, 0);
  assert.equal(start.letterboxScaleY, 0);
  assert.equal(start.activeBeatIndex, 0);

  const middle = computeCinematicFrame(0.45);
  assert.equal(middle.letterboxScaleY, 1);
  assert.equal(middle.activeBeatIndex, 3);
  assert.ok(middle.scale > 1.15);

  const end = computeCinematicFrame(1);
  assert.equal(end.elapsedSeconds, CINEMATIC_DURATION_SECONDS);
  assert.equal(end.letterboxScaleY, 0);
  assert.equal(end.activeBeatIndex, 6);
});

test('getActiveBeatIndex resolves cleanly across all 7 beat midpoints', () => {
  CINEMATIC_BEATS.forEach((beat, idx) => {
    const mid = (beat.start + beat.end) / 2;
    assert.equal(getActiveBeatIndex(mid), idx);
  });
});

test('calculateAgentPrice applies 15% annual discount accurately', () => {
  assert.equal(calculateAgentPrice(780, 'monthly'), 780);
  assert.equal(calculateAgentPrice(780, 'annual'), 663);
  assert.equal(calculateAgentPrice(940, 'annual'), 799);
  assert.equal(calculateAgentPrice(1260, 'annual'), 1071);
  assert.equal(formatMonthlyPrice(1260), '$1,260/mo');
});

test('validateDeploymentForm catches invalid fields and accepts valid input', () => {
  const invalid = validateDeploymentForm({
    workspaceName: ' ',
    workEmail: 'not-an-email',
    agentId: '',
    region: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.workspaceName);
  assert.ok(invalid.errors.workEmail);
  assert.ok(invalid.errors.agentId);
  assert.ok(invalid.errors.region);

  const valid = validateDeploymentForm({
    workspaceName: 'Atlas Core',
    workEmail: 'ops@atlas.ai',
    agentId: 'neural-orchestrator',
    region: 'EU-Central',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
