/**
 * JP ROM names, split by ROM bank (as src/names.ts for the US ROM).
 *
 * Written by scripts/analysis/port-to-jp.mjs from the US names: do not edit by hand.
 */
import bank00 from '../jp/names/bank00.json' with { type: 'json' };
import bank01 from '../jp/names/bank01.json' with { type: 'json' };
import bank02 from '../jp/names/bank02.json' with { type: 'json' };
import bank03 from '../jp/names/bank03.json' with { type: 'json' };
import bank04 from '../jp/names/bank04.json' with { type: 'json' };
import bank05 from '../jp/names/bank05.json' with { type: 'json' };
import bank08 from '../jp/names/bank08.json' with { type: 'json' };
import bank10 from '../jp/names/bank10.json' with { type: 'json' };
import bank14 from '../jp/names/bank14.json' with { type: 'json' };
import bank17 from '../jp/names/bank17.json' with { type: 'json' };

const bankNames: Record<string, string>[] = [
    bank00,
    bank01,
    bank02,
    bank03,
    bank04,
    bank05,
    bank08,
    bank10,
    bank14,
    bank17,
];

export const namesJP: Record<string, string> = Object.assign({}, ...bankNames);
