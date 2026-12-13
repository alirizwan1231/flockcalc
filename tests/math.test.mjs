// Unit tests for the shared calculator maths in src/lib/math.ts.
// Run with: npm test   (Node's built-in test runner, no extra dependencies)
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  sqm,
  r1,
  r2,
  fmt,
  money,
  num,
  kg,
  chickenSpace,
  eggProduction,
  chickenFeed,
  quailForEggs,
  ducksForEggs,
  runShapes,
  nestingAndRoost,
  parseISODate,
  addDaysUTC,
  toISODate,
  hatchPlan,
  brooderSpace,
  eggCost,
} from "../src/lib/math.ts";

test("unit conversions and rounding", () => {
  assert.equal(r1(sqm(100)), 9.3);
  assert.equal(r1(2.25), 2.3);
  assert.equal(r2(1.0051), 1.01);
  assert.equal(kg(100), 45.4);
});

test("formatting helpers", () => {
  assert.equal(fmt(1234.56), "1,234.6");
  assert.equal(fmt(10), "10");
  assert.equal(money(12.5), "$12.50");
  assert.equal(money(1234.5), "$1,234.50");
});

test("num parses positive input and rejects junk", () => {
  assert.equal(num("12.5"), 12.5);
  assert.equal(num(""), 0);
  assert.equal(num("abc"), 0);
  assert.equal(num("-3"), 0);
  assert.equal(num("0"), 0);
});

test("chickenSpace scales coop and run with flock size", () => {
  const ten = chickenSpace(10, "standard");
  assert.equal(ten.coopSqft, 35);
  assert.equal(ten.runSqft, 100);
  assert.ok(ten.nestingBoxes >= 1);
  assert.equal(ten.roostFeet, ten.roostInches / 12);
  // Larger breeds need at least as much room as bantams.
  assert.ok(chickenSpace(10, "large").coopSqft > chickenSpace(10, "bantam").coopSqft);
});

test("eggProduction derives month, year and dozens from the weekly rate", () => {
  const out = eggProduction(10, 4.5);
  assert.equal(out.perWeek, 45);
  assert.equal(out.perYear, 45 * 52);
  assert.equal(out.dozensPerWeek, 45 / 12);
  assert.ok(out.perMonth > out.perWeek);
});

test("chickenFeed handles a zero bag weight without dividing by zero", () => {
  const out = chickenFeed({ birds: 10, lbPerDay: 0.25, bagPrice: 20, bagWeightLb: 0 });
  assert.equal(out.perDayLb, 2.5);
  assert.equal(out.perMonthLb, 75);
  assert.equal(out.bagsPerMonth, 0);
  assert.equal(out.monthlyCost, 0);
});

test("reverse egg-target helpers round hens up", () => {
  assert.deepEqual(quailForEggs(23), { hens: 5, cageSqft: 5 });
  const ducks = ducksForEggs(9);
  assert.equal(ducks.ducks, 3);
  assert.equal(ducks.coopSqft, 12);
  assert.equal(ducks.runSqft, 30);
});

test("runShapes dimensions multiply back to the target area", () => {
  const shapes = runShapes(200);
  assert.ok(Math.abs(shapes.square.l * shapes.square.w - 200) < 1e-9);
  assert.ok(Math.abs(shapes.rect2.l * shapes.rect2.w - 200) < 1e-9);
  assert.ok(Math.abs(shapes.rect3.l * shapes.rect3.w - 200) < 1e-9);
  assert.ok(shapes.fencingFt > 0);
});

test("nestingAndRoost always gives at least one box", () => {
  assert.ok(nestingAndRoost(1).boxes >= 1);
  const out = nestingAndRoost(12);
  assert.equal(out.roostFeet, out.roostInches / 12);
  assert.ok(out.roostMeters > 0);
});

test("ISO date helpers round-trip in UTC", () => {
  const d = parseISODate("2026-03-22");
  assert.ok(d);
  assert.equal(toISODate(d), "2026-03-22");
  assert.equal(toISODate(addDaysUTC(d, 21)), "2026-04-12");
  assert.equal(parseISODate("22/03/2026"), null);
  assert.equal(parseISODate(""), null);
});

test("hatchPlan schedules candle, lockdown and hatch", () => {
  const plan = hatchPlan("2026-03-01", 21);
  assert.ok(plan);
  assert.equal(toISODate(plan.hatch), "2026-03-22");
  assert.equal(toISODate(plan.lockdown), "2026-03-19");
  assert.ok(plan.candle > plan.set && plan.candle < plan.hatch);
  assert.equal(hatchPlan("not-a-date", 21), null);
});

test("brooderSpace covers six weeks and grows with the chicks", () => {
  const out = brooderSpace(20, "chicken");
  assert.equal(out.weeks.length, 6);
  assert.ok(out.finalTotal > out.weeks[0].total);
  assert.equal(out.finalTotal, out.weeks[5].total);
});

test("eggCost breaks even maths and guards zero eggs", () => {
  const out = eggCost({
    hens: 10,
    eggsPerHenWeek: 4.5,
    bagPrice: 20,
    bagWeightLb: 50,
    extraMonthly: 0,
  });
  assert.equal(out.monthlyFeedLb, 75);
  assert.equal(out.feedCost, 30);
  assert.ok(out.costPerDozen > out.costPerEgg);
  const none = eggCost({
    hens: 0,
    eggsPerHenWeek: 4.5,
    bagPrice: 20,
    bagWeightLb: 50,
    extraMonthly: 5,
  });
  assert.equal(none.costPerEgg, 0);
});
