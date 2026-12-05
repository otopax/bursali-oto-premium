import fs from 'fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { MarkdownContentRepository } from './MarkdownContentRepository';

describe('MarkdownContentRepository fault cache', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('does not re-read the fault directory on a cache hit', async () => {
    const repo = new MarkdownContentRepository();
    const reads = vi.spyOn(fs, 'readdirSync');

    await repo.getSortedPostsData('tr', 'faults');
    const afterFirstLoad = reads.mock.calls.length;
    await repo.getSortedPostsData('tr', 'faults');

    expect(reads.mock.calls.length).toBe(afterFirstLoad);
  });
});
