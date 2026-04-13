import titleSrc      from './assets/01. [Kirby\'s Dream Land] Title.mp3';
import greenSrc      from './assets/02. [Kirby\'s Dream Land] GREEN GREENS.mp3';
import snowSrc       from './assets/05. [Kirby\'s Dream Course] Snow Stage.mp3';
import seaSrc        from './assets/11. [Kirby\'s Dream Land 3] Sea Stage.mp3';
import volcancoSrc   from './assets/27. [Kirby - Squeak Squad] Voice Volcano.mp3';

export const TRACKS = {
  title:    titleSrc,
  about:    greenSrc,
  contacts: snowSrc,
  experience: seaSrc,
  projects: volcancoSrc,
};

let current = null;

export function playTrack(key) {
  const src = TRACKS[key];
  if (!src) return;

  if (current) {
    if (current._src === src) return; // already playing this track
    current.pause();
    current.currentTime = 0;
  }

  const audio = new Audio(src);
  audio.loop = true;
  audio.volume = 0.5;
  audio._src = src;
  audio.play();
  current = audio;
}

export function stopMusic() {
  if (current) {
    current.pause();
    current.currentTime = 0;
    current = null;
  }
}
