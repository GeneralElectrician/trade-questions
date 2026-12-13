#!/usr/bin/env node
// Voltage drop calculator: K-factor (circular-mil) method.
//
// Implements the formulas in "reports/NEC voltage drop and conductor sizing.md"
// (section "Three calculation methods trade simplicity for accuracy"):
//   Single-phase: VD = 2 * K * I * L / CM
//   Three-phase:  VD = 1.732 * K * I * L / CM
// K = 12.9 (copper) or 21.2 (aluminum), ohm-cmil/ft at 75 degC, derived from
// NEC Chapter 9, Table 8. I is the actual load current (100%, not 125%).
// L is the ONE-WAY length in feet; the 2 (or 1.732) accounts for the circuit.
//
// Limits: this is a dc approximation, adequate up to about 1/0 AWG
// (Mike Holt). For larger conductors, steel raceway, or low power factor,
// use the Chapter 9, Table 9 effective-Z method instead.
//
// The 3%/5% figures are Informational Notes in the NEC, not requirements.
// Check the locally adopted edition, energy code, and amendments.
//
// CIRCULAR_MILS values are NEC Chapter 9, Table 8 conductor areas entered from
// working knowledge. Verify them against the printed code before relying on
// a result.

const K = { cu: 12.9, al: 21.2 };
const PHASE_FACTOR = { 1: 2, 3: 1.732 };

const CIRCULAR_MILS = [
  ['14 AWG', 4110],
  ['12 AWG', 6530],
  ['10 AWG', 10380],
  ['8 AWG', 16510],
  ['6 AWG', 26240],
  ['4 AWG', 41740],
  ['3 AWG', 52620],
  ['2 AWG', 66360],
  ['1 AWG', 83690],
  ['1/0', 105600],
  ['2/0', 133100],
  ['3/0', 167800],
  ['4/0', 211600],
  ['250 kcmil', 250000],
  ['300 kcmil', 300000],
  ['350 kcmil', 350000],
  ['400 kcmil', 400000],
  ['500 kcmil', 500000],
  ['600 kcmil', 600000],
  ['750 kcmil', 750000],
  ['1000 kcmil', 1000000],
];

function check({ material, phase }) {
  if (!(material in K)) throw new Error(`material must be "cu" or "al", got "${material}"`);
  if (!(phase in PHASE_FACTOR)) throw new Error(`phase must be 1 or 3, got "${phase}"`);
}

function cmForSize(size) {
  const row = CIRCULAR_MILS.find(([name]) => name.toLowerCase() === String(size).toLowerCase());
  if (!row) throw new Error(`unknown size "${size}"; use one of: ${CIRCULAR_MILS.map(r => r[0]).join(', ')}`);
  return row[1];
}

// Voltage drop in volts.
function voltageDrop({ material, phase, amps, feet, cm }) {
  check({ material, phase });
  return (PHASE_FACTOR[phase] * K[material] * amps * feet) / cm;
}

// Minimum circular mils for an allowed drop in volts, plus the smallest
// listed size that meets it (null if larger than the table).
function minimumSize({ material, phase, amps, feet, allowedVolts }) {
  check({ material, phase });
  const cm = (PHASE_FACTOR[phase] * K[material] * amps * feet) / allowedVolts;
  const row = CIRCULAR_MILS.find(([, area]) => area >= cm);
  return { cm, size: row ? row[0] : null, sizeCm: row ? row[1] : null };
}

// Maximum one-way length in feet.
function maximumLength({ material, phase, amps, cm, allowedVolts }) {
  check({ material, phase });
  return (cm * allowedVolts) / (PHASE_FACTOR[phase] * K[material] * amps);
}

// Maximum load current in amps.
function maximumCurrent({ material, phase, feet, cm, allowedVolts }) {
  check({ material, phase });
  return (cm * allowedVolts) / (PHASE_FACTOR[phase] * K[material] * feet);
}

module.exports = { K, PHASE_FACTOR, CIRCULAR_MILS, cmForSize, voltageDrop, minimumSize, maximumLength, maximumCurrent };

// ---------------------------------------------------------------- CLI

const USAGE = `Usage:
  node tools/voltage-drop.js drop    --volts V --amps I --feet L --size SIZE [--material cu|al] [--phase 1|3]
  node tools/voltage-drop.js size    --volts V --amps I --feet L [--percent 3] [--material cu|al] [--phase 1|3]
  node tools/voltage-drop.js length  --volts V --amps I --size SIZE [--percent 3] [--material cu|al] [--phase 1|3]
  node tools/voltage-drop.js current --volts V --feet L --size SIZE [--percent 3] [--material cu|al] [--phase 1|3]

  --feet is the ONE-WAY length. --amps is the actual load (not 125%).
  SIZE examples: "12 AWG", "1/0", "250 kcmil". Defaults: cu, 1-phase, 3%.

Example:
  node tools/voltage-drop.js drop --volts 240 --amps 44 --feet 160 --size "6 AWG"`;

function parseArgs(argv) {
  const [mode, ...rest] = argv;
  const opts = { material: 'cu', phase: 1, percent: 3 };
  for (let i = 0; i < rest.length; i += 2) {
    const key = rest[i];
    if (!key.startsWith('--') || rest[i + 1] === undefined) throw new Error(`bad argument "${key}"`);
    opts[key.slice(2)] = rest[i + 1];
  }
  for (const k of ['volts', 'amps', 'feet', 'percent', 'phase']) {
    if (opts[k] !== undefined) {
      opts[k] = Number(opts[k]);
      if (!(opts[k] > 0)) throw new Error(`--${k} must be a positive number`);
    }
  }
  opts.material = String(opts.material).toLowerCase();
  return { mode, opts };
}

function need(opts, ...keys) {
  for (const k of keys) if (opts[k] === undefined) throw new Error(`missing --${k}`);
}

function main(argv) {
  const { mode, opts } = parseArgs(argv);
  const { material, phase, volts, amps, feet, percent } = opts;
  const label = `${material === 'cu' ? 'copper' : 'aluminum'}, ${phase}-phase, K = ${K[material]}`;

  switch (mode) {
    case 'drop': {
      need(opts, 'volts', 'amps', 'feet', 'size');
      const cm = cmForSize(opts.size);
      const vd = voltageDrop({ material, phase, amps, feet, cm });
      console.log(`${opts.size} (${cm} CM), ${label}`);
      console.log(`VD = ${PHASE_FACTOR[phase]} x ${K[material]} x ${amps} A x ${feet} ft / ${cm} CM`);
      console.log(`   = ${vd.toFixed(2)} V (${((vd / volts) * 100).toFixed(2)}% of ${volts} V)`);
      break;
    }
    case 'size': {
      need(opts, 'volts', 'amps', 'feet');
      const allowedVolts = (volts * percent) / 100;
      const r = minimumSize({ material, phase, amps, feet, allowedVolts });
      console.log(`${label}; allowed drop ${percent}% of ${volts} V = ${allowedVolts.toFixed(2)} V`);
      console.log(`CM = ${PHASE_FACTOR[phase]} x ${K[material]} x ${amps} A x ${feet} ft / ${allowedVolts.toFixed(2)} V = ${Math.round(r.cm)} CM`);
      console.log(r.size ? `Smallest size: ${r.size} (${r.sizeCm} CM)` : 'Larger than 1000 kcmil: consider parallel conductors');
      console.log('Also size for ampacity first and check the EGC proportional increase (250.122).');
      break;
    }
    case 'length': {
      need(opts, 'volts', 'amps', 'size');
      const cm = cmForSize(opts.size);
      const allowedVolts = (volts * percent) / 100;
      const L = maximumLength({ material, phase, amps, cm, allowedVolts });
      console.log(`${opts.size} (${cm} CM), ${label}; allowed drop ${allowedVolts.toFixed(2)} V`);
      console.log(`Max one-way length = ${L.toFixed(1)} ft`);
      break;
    }
    case 'current': {
      need(opts, 'volts', 'feet', 'size');
      const cm = cmForSize(opts.size);
      const allowedVolts = (volts * percent) / 100;
      const I = maximumCurrent({ material, phase, feet, cm, allowedVolts });
      console.log(`${opts.size} (${cm} CM), ${label}; allowed drop ${allowedVolts.toFixed(2)} V`);
      console.log(`Max load current = ${I.toFixed(1)} A (voltage drop only; check ampacity separately)`);
      break;
    }
    default:
      console.log(USAGE);
      if (mode && mode !== 'help' && mode !== '--help') process.exitCode = 1;
  }
}

if (require.main === module) {
  try {
    main(process.argv.slice(2));
  } catch (err) {
    console.error(`Error: ${err.message}\n\n${USAGE}`);
    process.exitCode = 1;
  }
}
