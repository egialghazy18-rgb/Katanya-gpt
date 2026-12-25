// KATANYA — Garut 1941. Story staging in the Animated Shorts Kit's 30fps simulation clock.
import {shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; scene: 'interior'|'outside'};
const at = (who: PersonP['who'], p: V3, act: PersonP['act'], expr: PersonP['expr'], gaze: PersonP['gaze'] = [0,1,2]): PersonP => ({who,p,act,expr,gaze});
export function stage(f: number): Stage {
  const s=shotAt(f), lf=s.lf, P:PersonP[]=[], outside=s.name==='village'||s.name==='dawn';
  const khalifah=(act:PersonP['act'],expr:PersonP['expr'],gaze:PersonP['gaze']=[0,1,2])=>P.push(at('magee',[-1.35,0,3.7],act,expr,gaze));
  switch(s.name){
    case 'hook':
      khalifah('think','worried',[0,1.1,1.8]); P.push(at('grandma',[1.5,0,4.0],'idle','tired',[0,1,1.8])); break;
    case 'archive':
      // The newspaper insert remains unobstructed. Khalifah enters only when
      // the take reaches the word 'Courant' and the camera travels to him.
      if (lf >= 120) khalifah('think','neutral',[1.1,1.2,2.0]);
      break;
    case 'village':
      P.push(at('magee',[-1.55,0,4.2],'present','neutral','cam'));
      P.push(at('man',[1.4,0,5.0],'idle','neutral',[-1,1,3])); break;
    case 'sleeping':
      P.push(at('magee',[-1.35,0,4.2],'slump','tired',[0,0.8,3]));
      P.push(at('grandma',[1.25,0,4.6],'slump','tired',[-1,0.8,3]));
      P.push(at('kid',[2.35,0,4.9],'slump','tired',[1,0.8,3])); break;
    case 'knock':
      P.push({...at('magee',[-1.35,0,3.7],'bounce','surprised',[0,1.1,1.7]),...seq(lf,[[0,'tired','tired'],[7,'bounce','surprised']])});
      P.push(at('grandma',[1.45,0,4.3],'tired','worried',[-0.5,1,2])); break;
    case 'question':
      P.push(at('magee',[-1.25,0,3.6],'think','worried',[0.1,1.0,1.9])); break;
    case 'confront':
      P.push({...at('magee',[-1.25,0,3.4],'point','angry',[0,1.0,1.5]),...seq(lf,[[0,'walk','worried'],[18,'point','angry']])}); break;
    case 'falling':
      P.push(at('magee',[-1.4,0,3.8],'shrug','surprised',[0,0.9,1.8]));
      P.push(at('grandma',[1.45,0,4.4],'bounce','surprised',[0,1,1.8])); break;
    case 'floating':
      P.push(at('magee',[-1.45,0,3.7],'slump','shock',[0,1.5,1.7]));
      P.push(at('grandma',[1.45,0,4.2],'shrug','surprised',[0,1.6,1.7])); break;
    case 'returnPlate':
      P.push(at('magee',[-1.4,0,3.8],'think','shock',[0,1.2,1.7]));
      P.push(at('grandma',[1.4,0,4.3],'idle','worried',[0,1.2,1.7])); break;
    case 'crowd':
      P.push(at('magee',[-1.5,0,4.2],'slump','shock',[0,1,1.5]));
      P.push(at('grandma',[1.5,0,4.5],'shrug','surprised',[-1,1,2]));
      P.push(at('man',[2.8,0,5.2],'present','worried',[-1,1,2]));
      P.push(at('woman',[-2.8,0,5.3],'shrug','surprised',[0,1,2]));
      P.push(at('youngman',[0.2,0,5.8],'idle','worried',[0,1,2])); break;
    case 'sandal':
      P.push(at('magee',[-1.55,0,4.2],'shrug','shock',[1,1,2]));
      P.push(at('grandma',[1.55,0,4.5],'bounce','surprised',[1,1,2]));
      P.push(at('man',[2.85,0,5.2],'shrug','surprised',[0,1,2]));
      P.push(at('woman',[-2.8,0,5.3],'idle','worried',[1,1,2])); break;
    case 'dawn':
      P.push(at('magee',[-1.45,0,4.5],'tiredWalk','sad','cam'));
      P.push(at('man',[1.4,0,5.1],'walk','neutral',[0,1,3]));
      P.push(at('woman',[2.8,0,5.8],'walk','neutral',[0,1,3])); break;
    case 'witness':
      P.push(at('magee',[-1.25,0,3.8],'think','worried','cam')); break;
    case 'ending':
      P.push(at('magee',[-1.25,0,3.6],'point','smug','cam')); break;
  }
  const Mt:MeterP[]=[]; autoGaze(P,Mt);
  return {people:P,carts:[],extra:[outside?'outside':'interior',s.name],cars:[],meters:Mt,
    things:{table:outside?undefined:{p:[0,0,2.35],k:1}},clock:23+f/30/120,nStoryCars:0,scene:outside?'outside':'interior'};
}
