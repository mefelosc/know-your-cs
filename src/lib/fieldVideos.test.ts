import { describe, it, expect } from 'vitest';
import { FIELD_VIDEOS } from './fieldVideos';
import { FIELDS } from './fields';
import { resolveMediaUrl, resolveVideoConfig } from './videoBase';

describe('field trailers', () => {
  it('every field has a bilingual trailer with chapters, captions and clean transcripts', () => {
    expect(Object.keys(FIELD_VIDEOS).sort()).toEqual(FIELDS.map((f) => f.id).sort());
    for (const field of FIELDS) {
      const video = FIELD_VIDEOS[field.id];
      expect(video, field.id).toBeTruthy();
      expect(video.src, field.id).toBe(`/videos/campos/${field.id}.mp4`);
      expect(video.srcEn, field.id).toBe(`/videos/campos/${field.id}.en.mp4`);
      expect(video.captions, field.id).toBe(`/videos/campos/${field.id}.vtt`);
      expect(video.captionsEn, field.id).toBe(`/videos/campos/${field.id}.en.vtt`);
      expect(video.duration, field.id).toBeGreaterThan(35);
      expect(video.duration, field.id).toBeLessThan(95);
      expect(video.durationEn, field.id).toBeGreaterThan(35);
      expect(video.durationEn, field.id).toBeLessThan(95);
      expect(video.chapters, field.id).toHaveLength(6);
      expect(video.chaptersEn, field.id).toHaveLength(6);
      for (let i = 1; i < video.chapters.length; i++) {
        expect(video.chapters[i].start, `${field.id} chapter ${i}`).toBeGreaterThan(
          video.chapters[i - 1].start
        );
      }
      for (let i = 1; i < (video.chaptersEn?.length ?? 0); i++) {
        expect(video.chaptersEn![i].start, `${field.id} en chapter ${i}`).toBeGreaterThan(
          video.chaptersEn![i - 1].start
        );
      }
      expect(video.voiceCredit, `${field.id} voiceCredit`).toBeTruthy();
      expect(video.archiveCredit, `${field.id} archiveCredit`).toBeTruthy();
      expect(video.needsAudioSync, `${field.id} synced`).toBeUndefined();
      expect(video.transcript.length, `${field.id} pt transcript`).toBeGreaterThan(250);
      expect(video.transcriptEn.length, `${field.id} en transcript`).toBeGreaterThan(250);
      expect(video.transcript, `${field.id} pt em-dash`).not.toContain('—');
      expect(video.transcriptEn, `${field.id} en em-dash`).not.toContain('—');
      expect(video.transcript, `${field.id} pt != en`).not.toBe(video.transcriptEn);
    }
  });
});

describe('videoBase resolution', () => {
  it('disables streaming in production when VITE_KYC_VIDEO_BASE is empty', () => {
    expect(resolveVideoConfig(undefined, false)).toEqual({
      canStream: false,
      base: '',
      crossOrigin: undefined
    });
    expect(resolveVideoConfig('   ', false)).toEqual({
      canStream: false,
      base: '',
      crossOrigin: undefined
    });
  });

  it('streams same-origin in dev when base is empty', () => {
    const cfg = resolveVideoConfig(undefined, true);
    expect(cfg).toEqual({
      canStream: true,
      base: '',
      crossOrigin: undefined
    });
    expect(resolveMediaUrl(cfg.base, '/videos/campos/c1.mp4')).toBe('/videos/campos/c1.mp4');
    expect(resolveMediaUrl(cfg.base, '/videos/campos/c1.vtt')).toBe('/videos/campos/c1.vtt');
  });

  it('treats "/" as same-origin streaming root without double slashes', () => {
    const cfg = resolveVideoConfig('/', false);
    expect(cfg).toEqual({
      canStream: true,
      base: '',
      crossOrigin: undefined
    });
    expect(resolveMediaUrl(cfg.base, '/videos/campos/c1.mp4')).toBe('/videos/campos/c1.mp4');
  });

  it('strips trailing slashes, enables anonymous CORS, and prefixes mp4 and vtt URLs', () => {
    const cfg = resolveVideoConfig('https://know-your-cs-media.foo.workers.dev///', false);
    expect(cfg).toEqual({
      canStream: true,
      base: 'https://know-your-cs-media.foo.workers.dev',
      crossOrigin: 'anonymous'
    });
    expect(resolveMediaUrl(cfg.base, '/videos/campos/c1.mp4')).toBe(
      'https://know-your-cs-media.foo.workers.dev/videos/campos/c1.mp4'
    );
    expect(resolveMediaUrl(cfg.base, '/videos/campos/c1.vtt')).toBe(
      'https://know-your-cs-media.foo.workers.dev/videos/campos/c1.vtt'
    );
    expect(resolveMediaUrl(cfg.base, '/videos/campos/c1.en.vtt')).toBe(
      'https://know-your-cs-media.foo.workers.dev/videos/campos/c1.en.vtt'
    );
    expect(resolveMediaUrl(cfg.base, '')).toBe('');
  });
});
