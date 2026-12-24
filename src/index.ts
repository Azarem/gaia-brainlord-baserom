import { fileURLToPath } from 'url';
import { dirname, join, resolve } from 'path';
import { existsSync, readdirSync, readFileSync } from 'fs';
import { createHash } from 'crypto';
import { DbBlock, DbFile, DbGroup, DbStringType, DbStruct, CopDef, DbFileType, saveFileAsText } from '@gaialabs/core';
import { DbRootUtils, assertExtractComplete, extractWithSweep, testByteExact } from '@gaialabs/core';
import type { DbAddressingMode, DbConfig, DbGameRomModule } from '@gaialabs/core';
import { snes } from '@gaialabs/core';

const __pkgRoot = join(dirname(fileURLToPath(import.meta.url)), '..');

import config from '../us/config.json' with { type: 'json' };
import blocks from '../us/blocks.json' with { type: 'json' };
import copdef from '../us/copdef.json' with { type: 'json' };
import files from '../us/files.json' with { type: 'json' };
import groups from '../us/groups.json' with { type: 'json' };
import labels from '../us/labels.json' with { type: 'json' };
import mnemonics from '../us/mnemonics.json' with { type: 'json' };
import overrides from '../us/overrides.json' with { type: 'json' };
import rewrites from '../us/rewrites.json' with { type: 'json' };
import strings from '../us/stringTypes.json' with { type: 'json' };
import structs from '../us/structs.json' with { type: 'json' };
import transforms from '../us/transforms.json' with { type: 'json' };
import fileTypes from '../us/fileTypes.json' with { type: 'json' };
import types from '../us/types.json' with { type: 'json' };
import { names } from './names.ts';
import { soundTypes } from './sound-types.ts';

import configJP from '../jp/config.json' with { type: 'json' };
import blocksJP from '../jp/blocks.json' with { type: 'json' };
import copdefJP from '../jp/copdef.json' with { type: 'json' };
import filesJP from '../jp/files.json' with { type: 'json' };
import groupsJP from '../jp/groups.json' with { type: 'json' };
import labelsJP from '../jp/labels.json' with { type: 'json' };
import mnemonicsJP from '../jp/mnemonics.json' with { type: 'json' };
import overridesJP from '../jp/overrides.json' with { type: 'json' };
import rewritesJP from '../jp/rewrites.json' with { type: 'json' };
import stringsJP from '../jp/stringTypes.json' with { type: 'json' };
import structsJP from '../jp/structs.json' with { type: 'json' };
import transformsJP from '../jp/transforms.json' with { type: 'json' };
import fileTypesJP from '../jp/fileTypes.json' with { type: 'json' };
import { namesJP } from './names-jp.ts';

function loadNotesDir(subdir: string): Record<string, string> {
    const dir = join(__pkgRoot, 'notes', subdir);
    if (!existsSync(dir)) return {};

    const merged: Record<string, string> = {};
    for (const file of readdirSync(dir)) {
        if (!file.endsWith('.json')) continue;
        const data = JSON.parse(readFileSync(join(dir, file), 'utf-8'));
        Object.assign(merged, data);
    }
    return merged;
}

const localNotes = {
    comments: loadNotesDir('comments'),
    blockNotes: loadNotesDir('blockNotes'),
    partNotes: loadNotesDir('partNotes')
};

export const db : DbGameRomModule = {
    mnemonics: { ...snes.vectors, ...mnemonics },
    overrides: overrides as unknown as Record<string, Record<string, number>>,
    rewrites,
    blocks: blocks as unknown as Record<string, Record<string, Partial<DbBlock>>>,
    copdef: copdef as unknown as Record<string, Partial<CopDef>>,
    files: files as unknown as Record<string, Record<string, Record<string, Partial<DbFile>>>>,
    groups: groups as unknown as Record<string, Partial<DbGroup>>,
    labels,
    strings: strings as unknown as Record<string, Partial<DbStringType>>,
    structs: structs as unknown as Record<string, DbStruct>,
    transforms,
    config: config as unknown as DbConfig,
    fileTypes: fileTypes as unknown as Record<string, Partial<DbFileType>>,
    addrModes: snes.addressingModes as unknown as Record<string, Partial<DbAddressingMode>>,
    headers: snes.headers,
    names,
    types,
    comments: localNotes.comments,
    blockNotes: localNotes.blockNotes,
    partNotes: localNotes.partNotes,
    memberTypes: soundTypes
};

// What both versions share comes from us/ (same WRAM, structs, file types, groups); jp/ holds what differs.
// jp/blocks.json, files, names, labels, overrides and rewrites are written by scripts/analysis/regenerate-jp.sh.
export const jp : DbGameRomModule = {
    mnemonics: { ...snes.vectors, ...mnemonics, ...mnemonicsJP },
    overrides: overridesJP as unknown as Record<string, Record<string, number>>,
    rewrites: rewritesJP,
    blocks: blocksJP as unknown as Record<string, Record<string, Partial<DbBlock>>>,
    copdef: copdefJP as unknown as Record<string, Partial<CopDef>>,
    files: filesJP as unknown as Record<string, Record<string, Record<string, Partial<DbFile>>>>,
    groups: { ...groups, ...groupsJP } as unknown as Record<string, Partial<DbGroup>>,
    labels: labelsJP,
    strings: { ...strings, ...stringsJP } as unknown as Record<string, Partial<DbStringType>>,
    structs: { ...structs, ...structsJP } as unknown as Record<string, DbStruct>,
    transforms: transformsJP,
    config: configJP as unknown as DbConfig,
    fileTypes: { ...fileTypes, ...fileTypesJP } as unknown as Record<string, Partial<DbFileType>>,
    addrModes: snes.addressingModes as unknown as Record<string, Partial<DbAddressingMode>>,
    headers: snes.headers,
    names: namesJP,
    memberTypes: soundTypes
};

export async function extract(romPath: string, outPath: string, options?: string[]) {
    if (!romPath) romPath = process.env.ROM_PATH ?? './rebuilt/Brain Lord (USA).sfc';
    if (!outPath) outPath = './extracted';

    const dbRoot = DbRootUtils.fromGameModule(db);

    const tagged = options?.includes('linetracking') ?? false;
    if (tagged) dbRoot.config.emitLineTracking = true;

    // No `rm -rf` of the output folder: every file is overwritten, files this run did not write are swept afterwards
    // and `.extract-state.json` tells `rebuild` whether the tree is complete (src/extract-state.ts).
    await extractWithSweep(outPath, tagged ? 'tagged' : 'plain', () => DbRootUtils.extractAllContent(dbRoot, romPath, outPath));
}

export async function extractJP(romPath: string, outPath: string, options?: string[]) {
    if (!romPath) romPath = process.env.ROM_PATH_JP ?? './rebuilt/Brain Lord (Japan).sfc';
    if (!outPath) outPath = './extracted-jp';

    const dbRoot = DbRootUtils.fromGameModule(jp);

    const tagged = options?.includes('linetracking') ?? false;
    if (tagged) dbRoot.config.emitLineTracking = true;

    await extractWithSweep(outPath, tagged ? 'tagged' : 'plain', () => DbRootUtils.extractAllContent(dbRoot, romPath, outPath));
}

export async function rebuild(inPath: string, outPath: string, baseRomPath: string) {
    if (!inPath) inPath = './extracted';
    if (!outPath) outPath = './rebuilt';
    if (!baseRomPath) baseRomPath = join(__pkgRoot, 'baserom');

    assertExtractComplete(inPath, 'npm run extract');

    const dbRoot = DbRootUtils.fromGameModule(db);

    const romPath = `${outPath}/GaiaLabs-BrainLord.smc`;
    const outData = await DbRootUtils.rebuildAllContent(dbRoot, [inPath, baseRomPath], romPath);

    console.log(`ROM: ${resolve(romPath)}`);
    console.log(`SHA-1: ${createHash('sha1').update(outData.romData).digest('hex')}`);
    console.log(`Size: ${outData.romData.length} bytes, checksum: ${outData.header.checksum}`);

    const layoutJson = JSON.stringify(outData.files
        .sort((a, b) => a.location - b.location)
        .map(file => (
            { name: file.name, type: file.type.name, compressed: file.compressed, location: file.location, size: file.size }
        ))
    , null, 2);
    await saveFileAsText(join(outPath, 'layout.json'), layoutJson);
}

export async function rebuildJp(inPath: string, outPath: string, baseRomPath: string) {
    if (!inPath) inPath = './extracted-jp';
    if (!outPath) outPath = './rebuilt-jp';
    if (!baseRomPath) baseRomPath = join(__pkgRoot, 'baserom-jp');

    assertExtractComplete(inPath, 'npm run extract-jp');

    const dbRoot = DbRootUtils.fromGameModule(jp);

    const romPath = `${outPath}/GaiaLabs-BrainLord-JP.smc`;
    const outData = await DbRootUtils.rebuildAllContent(dbRoot, [inPath, baseRomPath], romPath);

    console.log(`ROM: ${resolve(romPath)}`);
    console.log(`SHA-1: ${createHash('sha1').update(outData.romData).digest('hex')}`);
    console.log(`Size: ${outData.romData.length} bytes, checksum: ${outData.header.checksum}`);
}

/** Byte-exact test, for automated tests only: rebuilds the extract alone, pinned, and compares it with the original ROM */
export async function testPinned(region: 'us' | 'jp' = 'us', romPath?: string): Promise<boolean> {
    const result = region === 'jp'
        ? await testByteExact(jp, {
            romPath: romPath ?? process.env.ROM_PATH_JP ?? './rebuilt/Brain Lord (Japan).sfc', romVariable: 'ROM_PATH_JP',
            outPath: './rebuilt-jp/pinned-test.smc', extractedPath: './extracted-jp', extractCommand: 'npm run extract-jp',
        })
        : await testByteExact(db, { romPath: romPath ?? process.env.ROM_PATH ?? './rebuilt/Brain Lord (USA).sfc', extractedPath: './extracted' });
    return result.passed;
}

// CLI handler - only execute when run directly (not when imported as a module)
const isMainModule = resolve(process.argv[1] || '') === fileURLToPath(import.meta.url);

if (isMainModule) {
    const command = process.argv[2];
    const args = process.argv.slice(3);

    const flags: string[] = [];
    //--key=value options keep the case of the value (paths); they are not flags.
    const values: Record<string, string> = {};
    for (let index = 0; index < args.length; index++) {
        const arg = args[index];
        const valueMatch = /^--([A-Za-z][A-Za-z0-9-]*)=(.*)$/.exec(arg);
        if (valueMatch) {
            values[valueMatch[1].toLowerCase()] = valueMatch[2];
            args.splice(index, 1);
            index--;
            continue;
        }
        if (arg.startsWith('--')) {
            flags.push(arg.slice(2).toLowerCase());
            args.splice(index, 1);
            index--;
        }
    }

    (async () => {
        try {
            switch (command) {
                case 'extract':
                    console.log('Starting ROM extraction...');
                    console.log('ROM Path:', args[0]);
                    console.log('Output Path:', args[1] || './extracted');
                    await extract(args[0], args[1], flags);
                    console.log('ROM extraction completed successfully!');
                    break;
                case 'extract-jp':
                    console.log('Starting ROM extraction...');
                    console.log('ROM Path:', args[0]);
                    console.log('Output Path:', args[1] || './extracted-jp');
                    await extractJP(args[0], args[1], flags);
                    console.log('ROM extraction completed successfully!');
                    break;
                case 'test':
                    console.log('Starting byte-exact test...');
                    if (!await testPinned('us', args[0])) process.exit(1);
                    break;
                case 'test-jp':
                    console.log('Starting JP byte-exact test...');
                    if (!await testPinned('jp', args[0])) process.exit(1);
                    break;
                case 'rebuild':
                    console.log('Starting ROM rebuild...');
                    await rebuild(args[0], args[1], args[2]);
                    console.log('ROM rebuild completed successfully!');
                    break;
                case 'rebuild-jp':
                    console.log('Starting JP ROM rebuild...');
                    await rebuildJp(args[0], args[1], args[2]);
                    console.log('JP ROM rebuild completed successfully!');
                    break;
                default:
                    console.error('Unknown command:', command);
                    console.log('Available commands: extract, extract-jp, rebuild, rebuild-jp, test, test-jp (merge, names, audit and blocks: npm run, from @gaialabs/analysis)');
                    process.exit(1);
            }
        } catch (error) {
            console.error('Error:', error);
            process.exit(1);
        }
    })();
}
