/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { EXAMPLES } from '.';

// AI agents that fetch the site get one tab per example page, so `sync:examples` also writes
// each example, with every file, to public/examples/<id>.md and lists it in llms.txt.
const read = (file: string) => readFileSync(`public/${file}`, 'utf-8').replace(/\r\n/g, '\n');
const clean = (text: string) => text.replace(/^﻿/, '').replace(/\r\n/g, '\n').trim();

describe('example Markdown pages', () => {
  it('hold the code of every tab', async () => {
    for (const example of EXAMPLES) {
      const page = read(`examples/${example.id}.md`);
      expect(page, example.id).toContain(`# ${example.title}\n`);
      for (const asset of (await example.load()).assets) {
        expect(page, `${example.id} / ${asset.label}`).toContain(clean(asset.content));
      }
    }
  });

  it('are listed in llms.txt', () => {
    const index = read('llms.txt');
    for (const { id } of EXAMPLES) {
      expect(index).toContain(`(https://preforms.dev/examples/${id}.md)`);
    }
  });
});
