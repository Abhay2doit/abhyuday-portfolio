import assert from "node:assert/strict";
import test from "node:test";
import { PARTICLE_COUNT, barShape, lineShape, networkShape, mixParticleColor, morphPoint, resamplePoints } from "../src/artwork/particle-shapes.mjs";

test("particle color gradually reaches the theme palette and reverses with scroll", () => {
  const ink = [40, 69, 93], end = [154, 141, 172];
  assert.equal(mixParticleColor(ink, end, 0), "rgb(40 69 93)");
  assert.notEqual(mixParticleColor(ink, end, .25), mixParticleColor(ink, end, 0));
  assert.equal(mixParticleColor(ink, end, .5), "rgb(97 105 133)");
  assert.equal(mixParticleColor(ink, end, 1), "rgb(154 141 172)");
  assert.equal(mixParticleColor(ink, end, -1), mixParticleColor(ink, end, 0));
  assert.equal(mixParticleColor(ink, end, 2), mixParticleColor(ink, end, 1));
  const channels = (progress) => mixParticleColor(ink, end, progress).match(/\d+/g).map(Number);
  const before = channels(.49), after = channels(.51);
  assert(before.every((channel, index) => after[index] > channel && after[index] - channel < 6));
  assert.deepEqual(channels(.5), [97, 105, 133]);
});

test("every chart has a matching particle count and stays inside the visible stage", () => {
  for (const count of [1, 320, PARTICLE_COUNT]) {
    for (const shape of [barShape(count), lineShape(count), networkShape(count)]) {
      assert.equal(shape.length, count);
      for (const point of shape) {
        assert(Number.isFinite(point.x) && Number.isFinite(point.y));
        assert(point.x >= .04 && point.x <= .96 && point.y >= .04 && point.y <= .96);
      }
    }
  }
});

test("morphing reaches both endpoints exactly and stays finite throughout", () => {
  const a = barShape(), b = networkShape();
  for (let index = 0; index < a.length; index++) {
    assert.deepEqual(morphPoint(a[index], b[index], 0, index), a[index]);
    assert.deepEqual(morphPoint(a[index], b[index], 1, index), b[index]);
    for (const progress of [.15, .3, .5, .8]) {
      const point = morphPoint(a[index], b[index], progress, index);
      assert(Number.isFinite(point.x) && Number.isFinite(point.y));
      assert(point.x >= 0 && point.x <= 1 && point.y >= 0 && point.y <= 1);
    }
  }
});

test("geometry is stable when revisiting a chapter or resizing", () => {
  assert.deepEqual(barShape(), barShape());
  assert.deepEqual(networkShape(), networkShape());
  assert.notDeepEqual(barShape(), lineShape());
});

test("an empty font mask has a safe finite fallback", () => {
  const points = resamplePoints([], 100);
  assert.equal(points.length, 100);
  assert(points.every(point => point.x === .5 && point.y === .5));
});
