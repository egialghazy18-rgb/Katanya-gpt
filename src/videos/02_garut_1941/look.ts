// Garut 1941: warm practical interior at night, then cool golden dawn.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL} from './timeline';
export const TOD:[number,Tod][]=[[0,'workshop'],[SHOT_REAL.dawn??68,'golden']];
export const INTERIOR={shots:['hook','archive','sleeping','knock','question','confront','falling','floating','returnPlate','crowd','sandal','witness','ending'],
  centre:[0,1.0] as [number,number],pool:[0,0,2.2] as [number,number,number],
  lamp:[0,2.1,1.7] as [number,number,number],lampPt:[0,2.05,1.75] as [number,number,number],
  cool:[-2.5,2.5,-2] as [number,number,number],warm:[0,2.6,1.7] as [number,number,number]};
/** Full-light character shading + brush line treatment remains enabled by REMOTION_LOOK=full. */
export const MOOD=(f:number)=>{const t=f/30,d=SHOT_REAL.dawn??68;const x=Math.max(0,Math.min(1,(t-(d-2.2))/2.2));return 1-x*x*(3-2*x);};
