import {loadFont as loadPlayfair} from '@remotion/google-fonts/PlayfairDisplay';
import {loadFont as loadDMSans} from '@remotion/google-fonts/DMSans';
import {loadFont as loadBaloo} from '@remotion/google-fonts/BalooChettan2';
import {loadFont as loadManjari} from '@remotion/google-fonts/Manjari';

const playfair = loadPlayfair('normal', {weights: ['500', '600', '700'], subsets: ['latin']});
loadPlayfair('italic', {weights: ['500', '600'], subsets: ['latin']});
const dmsans = loadDMSans('normal', {weights: ['400', '500', '600', '700'], subsets: ['latin']});
const baloo = loadBaloo('normal', {weights: ['600', '700'], subsets: ['malayalam', 'latin']});
const manjari = loadManjari('normal', {weights: ['400', '700'], subsets: ['malayalam', 'latin']});

// Latin glyphs come from the first font, Malayalam falls through to the second.
export const fonts = {
  display: `${playfair.fontFamily}, ${baloo.fontFamily}, serif`,
  body: `${dmsans.fontFamily}, ${manjari.fontFamily}, sans-serif`,
  label: `${dmsans.fontFamily}, sans-serif`,
};

export const colors = {
  forest: '#234B37',
  forestDeep: '#183427',
  leaf: '#4E7F5B',
  sage: '#DDE8DD',
  cream: '#F3F5EE',
  white: '#FFFFFF',
  gold: '#D6B58C',
  goldDeep: '#B8915F',
  ink: '#22362B',
  inkSoft: '#46564C',
};

export const W = 1080;
export const H = 1920;
export const FPS = 30;
