import { describe, it, expect } from 'vitest';
import { FIELD_VIDEOS } from './fieldVideos';
import { FIELDS } from './fields';

describe('field trailers', () => {
  it('every field has a trailer with captions and transcript', () => {
    expect(Object.keys(FIELD_VIDEOS).sort()).toEqual(FIELDS.map((f) => f.id).sort());
    for (const field of FIELDS) {
      const video = FIELD_VIDEOS[field.id];
      expect(video, field.id).toBeTruthy();
      expect(video.src, field.id).toBe(`/videos/campos/${field.id}.mp4`);
      expect(video.captions, field.id).toBe(`/videos/campos/${field.id}.vtt`);
      expect(video.duration, field.id).toBeGreaterThan(25);
      expect(video.duration, field.id).toBeLessThan(80);
      expect(video.transcript.length, field.id).toBeGreaterThan(250);
    }
  });
});
