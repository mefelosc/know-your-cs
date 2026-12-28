import { describe, it, expect } from 'vitest';
import { FIELD_VIDEOS } from './fieldVideos';
import { FIELDS } from './fields';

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
