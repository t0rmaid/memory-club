import './style.css';
import './styles/game-screen.css';
import './styles/home-screen.css';
import { Feedback } from './lib/feedback';
import { loadSettings } from './lib/storage';
import { createApp } from './ui/app';

const root = document.querySelector<HTMLElement>('#app');
const canvas = document.querySelector<HTMLCanvasElement>('#fx-canvas');

if (!root || !canvas) {
  throw new Error('Elementi applicativi mancanti in index.html');
}

const settings = loadSettings();
const feedback = new Feedback(canvas, settings);
createApp(root, settings, feedback);
