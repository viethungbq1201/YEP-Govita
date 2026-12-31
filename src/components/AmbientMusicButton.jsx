import { useEffect, useRef, useState } from 'react';
import { Music, Volume2, VolumeX } from 'lucide-react';

/**
 * Nhạc nền không lời (Web Audio API, không cần file ngoài).
 * Nhiều bản giai điệu khác nhau, phù hợp không khí Year End Party / Tất Niên.
 */
const N = {
  C2: 65.41, D2: 73.42, E2: 82.41, G2: 98.0, A2: 110.0,
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, B3: 246.94,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0, B5: 987.77,
  C6: 1046.5, D6: 1174.66, E6: 1318.51, G6: 1567.98,
};

const f = (note) => (typeof note === 'number' ? note : N[note]);

const MUSIC_TRACKS = [
  {
    id: 'spring',
    label: 'Xuân Rộn Ràng',
    barMs: 2400,
    padType: 'triangle',
    padGain: 0.11,
    pluckGain: 0.11,
    fluteGain: 0.04,
    chimeGain: 0.038,
    bars: [
      { pad: ['G2', 'D3', 'G3', 'B3', 'D4'], pluck: [['G4',0],['B4',0.5],['D5',1],['G5',1.5],['E5',2],['D5',2.5],['B4',3],['A4',3.5]], flute:[['D5',0.2,2.2]], chimes:[['G5',0.2],['D6',1.8]] },
      { pad: ['C3', 'G3', 'C4', 'E4', 'G4'], pluck: [['E4',0],['G4',0.5],['C5',1],['E5',1.5],['D5',2],['C5',2.5],['G4',3],['A4',3.5]], flute:[['E5',0.2,2.2]], chimes:[['C6',0.2],['G5',1.8]] },
      { pad: ['A2', 'E3', 'A3', 'C4', 'E4'], pluck: [['A4',0],['C5',0.5],['E5',1],['A5',1.5],['G5',2],['E5',2.5],['C5',3],['D5',3.5]], flute:[['A4',0.2,2.3]], chimes:[['A5',0.2],['E6',1.8]] },
      { pad: ['D3', 'A3', 'D4', 'F4', 'A4'], pluck: [['D5',0],['A4',0.5],['F4',1],['A4',1.5],['C5',2],['D5',2.5],['C5',3],['A4',3.5]], flute:[['D5',0.2,2.1]], chimes:[['D6',0.2],['A5',1.8]] },
    ],
  },
  {
    id: 'tet',
    label: 'Tất Niên Ấm Áp',
    barMs: 3000,
    padType: 'sine',
    padGain: 0.12,
    pluckGain: 0.095,
    fluteGain: 0.055,
    chimeGain: 0.03,
    bars: [
      { pad: ['G2', 'D3', 'G3', 'B3', 'D4'], pluck: [['G4',0],['B4',0.75],['D5',1.5],['E5',2.25],['D5',3]], flute:[['B4',0.15,2.8],['D5',2.1,1.6]], chimes:[['G5',0.4],['D6',2.4]] },
      { pad: ['E3', 'B3', 'E4', 'G4', 'B4'], pluck: [['E4',0],['G4',0.75],['B4',1.5],['A4',2.25],['G4',3]], flute:[['G4',0.15,2.8]], chimes:[['E5',0.4],['B5',2.4]] },
      { pad: ['C3', 'G3', 'C4', 'E4', 'G4'], pluck: [['C5',0],['B4',0.75],['G4',1.5],['E4',2.25],['G4',3]], flute:[['E5',0.15,2.6]], chimes:[['C6',0.4],['G5',2.5]] },
      { pad: ['D3', 'A3', 'D4', 'G4', 'A4'], pluck: [['D4',0],['G4',0.75],['A4',1.5],['B4',2.25],['A4',3]], flute:[['D5',0.15,2.8]], chimes:[['D5',0.4],['A5',2.4]] },
    ],
  },
  {
    id: 'gala',
    label: 'Gala Sang Trọng',
    barMs: 3200,
    padType: 'sine',
    padGain: 0.1,
    pluckGain: 0.085,
    fluteGain: 0.03,
    chimeGain: 0.045,
    bars: [
      { pad: ['C3', 'G3', 'B3', 'E4'], pluck: [['E4',0],['G4',1],['B4',2],['C5',3]], flute:[['G4',0.2,3.2]], chimes:[['E5',0.3],['B5',1.8],['G5',3.2]] },
      { pad: ['A2', 'E3', 'G3', 'C4'], pluck: [['A4',0],['G4',1],['E4',2],['C4',3]], flute:[['C5',0.2,3.0]], chimes:[['A5',0.3],['E5',2.0]] },
      { pad: ['F3', 'A3', 'C4', 'E4'], pluck: [['F4',0],['A4',1],['C5',2],['E5',3]], flute:[['A4',0.2,3.2]], chimes:[['F5',0.3],['C6',1.8],['A5',3.2]] },
      { pad: ['G2', 'D3', 'G3', 'B3'], pluck: [['G4',0],['B4',1],['D5',2],['B4',3]], flute:[['D5',0.2,3.0]], chimes:[['G5',0.3],['D6',2.0]] },
    ],
  },
  {
    id: 'chill',
    label: 'Đêm Tiệc Nhẹ Nhàng',
    barMs: 3400,
    padType: 'triangle',
    padGain: 0.09,
    pluckGain: 0.09,
    fluteGain: 0.06,
    chimeGain: 0.028,
    bars: [
      { pad: ['D3', 'A3', 'D4', 'F4'], pluck: [['D5',0],['A4',1],['F4',2],['A4',3]], flute:[['F5',0.3,2.8],['D5',2.4,1.8]], chimes:[['A5',0.6],['D6',2.8]] },
      { pad: ['A2', 'E3', 'A3', 'C4'], pluck: [['C5',0],['A4',1],['E4',2],['A4',3]], flute:[['E5',0.3,2.8]], chimes:[['C6',0.6],['A5',2.8]] },
      { pad: ['C3', 'G3', 'C4', 'E4'], pluck: [['G4',0],['C5',1],['E5',2],['C5',3]], flute:[['G5',0.3,2.6]], chimes:[['E5',0.6],['C6',2.8]] },
      { pad: ['G2', 'D3', 'G3', 'B3'], pluck: [['B4',0],['D5',1],['B4',2],['G4',3]], flute:[['D5',0.3,2.8]], chimes:[['G5',0.6],['B5',2.8]] },
    ],
  },
];

/**
 * Tạo hiệu ứng vang (echo) siêu nhẹ bằng DelayNode + Feedback + Lowpass.
 * Không còn dùng ConvolverNode tạo ~211k mẫu Math.random() gây đơ màn hình phone lúc bật nhạc.
 */
function createLightEchoBus(ctx, masterGain) {
  const input = ctx.createGain();
  input.gain.setValueAtTime(1, ctx.currentTime);

  const delay = ctx.createDelay(0.6);
  delay.delayTime.setValueAtTime(0.28, ctx.currentTime);

  const feedback = ctx.createGain();
  feedback.gain.setValueAtTime(0.26, ctx.currentTime);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1800, ctx.currentTime);

  const wet = ctx.createGain();
  wet.gain.setValueAtTime(0.24, ctx.currentTime);

  input.connect(delay);
  delay.connect(filter);
  filter.connect(feedback);
  feedback.connect(delay);
  filter.connect(wet);
  wet.connect(masterGain);

  return input;
}

export default function AmbientMusicButton() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);

  const audioCtxRef = useRef(null);
  const intervalRef = useRef(null);
  const masterGainRef = useRef(null);
  const reverbNodeRef = useRef(null);
  const stepRef = useRef(0);

  const stopAudio = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    const oldCtx = audioCtxRef.current;
    const oldGain = masterGainRef.current;
    audioCtxRef.current = null;
    masterGainRef.current = null;
    reverbNodeRef.current = null;

    if (oldGain && oldCtx) {
      try {
        oldGain.gain.setValueAtTime(oldGain.gain.value, oldCtx.currentTime);
        oldGain.gain.exponentialRampToValueAtTime(0.0001, oldCtx.currentTime + 0.2);
      } catch {
        // ignore
      }
      setTimeout(() => {
        oldCtx.close().catch(() => {});
      }, 260);
    } else if (oldCtx) {
      oldCtx.close().catch(() => {});
    }
  };

  useEffect(() => () => stopAudio(), []);

  const playPad = (ctx, buses, notes, startTime, durSec, oscType, levelBase) => {
    notes.forEach((note, idx) => {
      const baseFreq = f(note);
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(980, startTime);
      filter.Q.setValueAtTime(0.35, startTime);

      const gain = ctx.createGain();
      const level = levelBase / notes.length + (idx === 0 ? 0.012 : 0);
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(level, startTime + 0.85);
      gain.gain.setValueAtTime(level, startTime + durSec * 0.55);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + durSec + 0.6);

      [-4, 4].forEach((detune, voice) => {
        const osc = ctx.createOscillator();
        osc.type = voice === 0 ? oscType : 'sine';
        osc.frequency.setValueAtTime(baseFreq, startTime);
        osc.detune.setValueAtTime(detune, startTime);
        osc.connect(filter);
        osc.start(startTime);
        osc.stop(startTime + durSec + 0.75);
      });

      filter.connect(gain);
      gain.connect(buses.master);
      gain.connect(buses.reverb);
    });
  };

  const playPluck = (ctx, buses, note, time, decaySec, peak) => {
    const baseFreq = f(note);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2800, time);
    filter.frequency.exponentialRampToValueAtTime(900, time + decaySec);
    filter.Q.setValueAtTime(0.6, time);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(peak, time + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + decaySec);

    const body = ctx.createOscillator();
    body.type = 'triangle';
    body.frequency.setValueAtTime(baseFreq, time);
    body.connect(filter);

    const sparkle = ctx.createOscillator();
    sparkle.type = 'sine';
    sparkle.frequency.setValueAtTime(baseFreq * 2, time);
    const sparkleGain = ctx.createGain();
    sparkleGain.gain.setValueAtTime(0.22, time);
    sparkle.connect(sparkleGain);
    sparkleGain.connect(filter);

    filter.connect(gain);
    gain.connect(buses.master);
    gain.connect(buses.reverb);

    body.start(time);
    sparkle.start(time);
    body.stop(time + decaySec + 0.05);
    sparkle.stop(time + decaySec + 0.05);
  };

  const playFlute = (ctx, buses, note, time, holdSec, peak) => {
    const baseFreq = f(note);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1900, time);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(peak, time + 0.28);
    gain.gain.setValueAtTime(peak, time + Math.max(0.3, holdSec - 0.15));
    gain.gain.exponentialRampToValueAtTime(0.0001, time + holdSec + 0.65);

    const main = ctx.createOscillator();
    main.type = 'sine';
    main.frequency.setValueAtTime(baseFreq, time);
    main.connect(filter);

    const breath = ctx.createOscillator();
    breath.type = 'triangle';
    breath.frequency.setValueAtTime(baseFreq, time);
    const breathGain = ctx.createGain();
    breathGain.gain.setValueAtTime(0.16, time);
    breath.connect(breathGain);
    breathGain.connect(filter);

    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(4.8, time);
    const lfoDepth = ctx.createGain();
    lfoDepth.gain.setValueAtTime(5, time);
    lfo.connect(lfoDepth);
    lfoDepth.connect(main.detune);
    lfoDepth.connect(breath.detune);

    filter.connect(gain);
    gain.connect(buses.master);
    gain.connect(buses.reverb);

    const end = time + holdSec + 0.75;
    main.start(time);
    breath.start(time);
    lfo.start(time);
    main.stop(end);
    breath.stop(end);
    lfo.stop(end);
  };

  const playChime = (ctx, buses, note, time, peak) => {
    const baseFreq = f(note);
    [1, 2.01].forEach((multiplier, idx) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq * multiplier, time);
      const gain = ctx.createGain();
      const level = idx === 0 ? peak : peak * 0.4;
      const decay = idx === 0 ? 1.8 : 1.1;
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(level, time + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + decay);
      osc.connect(gain);
      gain.connect(buses.master);
      gain.connect(buses.reverb);
      osc.start(time);
      osc.stop(time + decay + 0.05);
    });
  };

  const playBar = (ctx, buses, track, bar, now) => {
    const durSec = track.barMs / 1000;
    const beatSec = durSec / 4;
    const start = now + 0.03;

    playPad(ctx, buses, bar.pad, start, durSec, track.padType, track.padGain);
    (bar.pluck || []).forEach(([note, beat]) => playPluck(ctx, buses, note, start + beat * beatSec, 1.6, track.pluckGain));
    (bar.flute || []).forEach(([note, beat, holdBeats]) => playFlute(ctx, buses, note, start + beat * beatSec, holdBeats * beatSec, track.fluteGain));
    (bar.chimes || []).forEach(([note, beat]) => playChime(ctx, buses, note, start + beat * beatSec, track.chimeGain));
  };

  const startTrack = (idx) => {
    stopAudio();
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.74, ctx.currentTime);
      masterGain.connect(ctx.destination);

      const reverb = createLightEchoBus(ctx, masterGain);

      audioCtxRef.current = ctx;
      masterGainRef.current = masterGain;
      reverbNodeRef.current = reverb;
      stepRef.current = 0;

      const buses = { master: masterGain, reverb };
      const track = MUSIC_TRACKS[idx];
      playBar(ctx, buses, track, track.bars[0], ctx.currentTime);

      intervalRef.current = setInterval(() => {
        const currentCtx = audioCtxRef.current;
        const currentMaster = masterGainRef.current;
        const currentReverb = reverbNodeRef.current;
        if (!currentCtx || !currentMaster || !currentReverb) return;
        stepRef.current = (stepRef.current + 1) % track.bars.length;
        playBar(currentCtx, { master: currentMaster, reverb: currentReverb }, track, track.bars[stepRef.current], currentCtx.currentTime);
      }, track.barMs);

      setIsPlaying(true);
      setTrackIndex(idx);
    } catch {
      setIsPlaying(false);
    }
  };

  const toggleMusic = () => {
    if (isPlaying) {
      stopAudio();
      setIsPlaying(false);
    } else {
      startTrack(trackIndex);
    }
  };

  const cycleTrack = () => {
    const nextIdx = (trackIndex + 1) % MUSIC_TRACKS.length;
    if (isPlaying) startTrack(nextIdx);
    else setTrackIndex(nextIdx);
  };

  const currentTrack = MUSIC_TRACKS[trackIndex];

  return (
    <div className="inline-flex shrink-0 items-center gap-1.5">
      {isPlaying && (
        <button
          type="button"
          onClick={cycleTrack}
          title={`Đổi bài: ${currentTrack.label}`}
          aria-label={`Đổi giai điệu nhạc nền (đang phát ${currentTrack.label})`}
          className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full bg-white/94 px-2.5 py-1.5 text-[11px] font-medium text-[#16324A] shadow-xs ring-1 ring-[#D9C08C]/55 transition-colors hover:bg-white"
        >
          <Music className="h-3.5 w-3.5 text-[#1E72B8]" />
          <span className="hidden sm:inline">{currentTrack.label}</span>
        </button>
      )}

      <button
        type="button"
        onClick={toggleMusic}
        title={isPlaying ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
        aria-label={isPlaying ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
        className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full bg-white/94 px-3 py-1.5 text-xs font-medium text-[#16324A] shadow-sm ring-1 ring-[#D9C08C]/55 transition-colors hover:bg-white"
      >
        {isPlaying ? (
          <>
            <Volume2 className="h-3.5 w-3.5 text-[#1E72B8]" />
            <span className="hidden sm:inline">Nhạc: Bật</span>
          </>
        ) : (
          <>
            <VolumeX className="h-3.5 w-3.5 text-[#344E63]/70" />
            <span className="hidden sm:inline">Nhạc: Tắt</span>
          </>
        )}
      </button>
    </div>
  );
}
