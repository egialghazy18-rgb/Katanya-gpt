// Shot grammar and continuous camera travel, authored with the kit's measured take API.
import {K,type Take,type Kick,type Whip,type Flash,type Props} from '../../engine/camera/takes_api';
import {T,SHOT_REAL as R} from '../../engine/core/clock';
export const PROPS:Props={
  plate:[[0,1.02,2.35],[0.45,0.2,0.45]],
  newspaper:[[1.25,1.05,2.2],[0.62,0.18,0.48]],
  sandal:[[1.0,0.22,4.25],[0.38,0.18,0.22]],
  house:[[0,1.6,-1.6],[3.2,2.0,0.5]],
};
export const TAKES:Take[]=[
  {name:'hook',why:'open on the strange hero object, then reveal the witness',keys:[
    K(R.hook,'prop:plate','CU',8,12,34,{push:1.13}),
    K(T('hook','bangkit'),'magee','MCU',-10,5,38,{move:'pullpush',lead:0.2,dur:0.9,push:1.08})]},
  {name:'archive',why:'newspaper detail and witness',keys:[
    K(R.archive,'prop:newspaper','CU',5,10,34,{push:1.08}),
    K(T('archive','Courant'),'magee','MCU',-12,7,38,{move:'arc',lead:0.2,dur:0.85,push:1.08})]},
  {name:'village',why:'establish Cimurah and Karangpawitan',keys:[K(R.village,['magee','man'],'WS',0,12,42,{push:1.08})]},
  {name:'sleeping',why:'quiet room and sleeping family',keys:[K(R.sleeping,['magee','grandma','kid'],'FS',0,10,40,{push:1.06})]},
  {name:'knock',why:'sharp insert on the small plate, travel to the witness waking',keys:[
    K(R.knock,'prop:plate','CU',8,10,32,{push:1.12}),
    K(T('knock','Tok',1),'magee','MCU',-15,7,37,{move:'whip',lead:0.15,dur:0.45,blur:6,push:1.08})]},
  {name:'question',why:'hold on the confused reaction with a creeping push',keys:[K(R.question,'arms:magee','MCU',-12,7,37,{push:1.12})]},
  {name:'confront',why:'gesture-driven challenge, pan toward the table',keys:[
    K(R.confront,'arms:magee','MS',-8,5,40,{push:1.08}),
    K(T('confront','menantang'),'prop:plate','MCU',10,8,36,{move:'dolly',lead:0.2,dur:0.8,push:1.1})]},
  {name:'falling',why:'plate drops to the floor',keys:[K(R.falling,'prop:plate','CU',8,-2,32,{push:1.1,ecu:true})]},
  {name:'floating',why:'levitation reveal with a slow rising camera move',keys:[
    K(R.floating,'prop:plate','CU',0,7,30,{push:1.12}),
    K(T('floating','terangkat'),'arms:magee','MCU',-18,8,38,{move:'pullpush',lead:0.18,dur:0.85,push:1.1})]},
  {name:'returnPlate',why:'quiet plate taps and stunned witness',keys:[
    K(R.returnPlate,'prop:plate','CU',10,8,32,{push:1.08}),
    K(T('returnPlate','ketukan'),'magee','MCU',-12,8,38,{move:'arc',lead:0.18,dur:0.85,push:1.08})]},
  {name:'crowd',why:'pull back to reveal the household and neighbours',keys:[K(R.crowd,['magee','grandma','man','woman','youngman'],'WS',0,12,42,{push:1.07})]},
  {name:'sandal',why:'object flight, then reaction group',keys:[
    K(R.sandal,'prop:sandal','CU',-8,10,34,{push:1.12}),
    K(T('sandal','terlempar'),'magee','MCU',-18,9,38,{move:'whip',lead:0.18,dur:0.48,blur:5,push:1.08})]},
  {name:'dawn',why:'cool down into a morning village wide',keys:[K(R.dawn,['magee','man','woman'],'WS',0,14,43,{push:1.05})]},
  {name:'witness',why:'quiet close-up for the newspaper reporter and oath',keys:[K(R.witness,'magee','CU',-10,5,34,{push:1.1})]},
  {name:'ending',why:'direct-to-camera question and clean end',keys:[K(R.ending,'arms:magee','MCU',-8,6,36,{push:1.08})]},
];
export const KICKS:Kick[]=[{t:T('knock','Tok',1)+0.08,a:0.12,z:0.08},{t:T('falling','jatuh')+0.12,a:0.15,z:0.1}];
export const WHIPS:Whip[]=[];
export const FLASHES:Flash[]=[];
