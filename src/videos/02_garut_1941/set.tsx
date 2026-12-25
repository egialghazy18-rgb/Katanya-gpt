// Bespoke Cimurah 1941 set built in the kit's 3D stage; character rig, camera, renderer and lights remain kit-native.
import React from 'react';
import * as THREE from 'three';
import {useMats,type Mats} from '../../engine/kits/grocery/store';
import type {Tod} from '../../engine/look/look';
import type {Stage} from './stage';
import {SHOT_REAL} from './timeline';
export const AUDIO={voice:'audio/voice.mp3',bed:'audio/garut-night-bed.wav'};
export const useSetData=()=>useMats();
type P={d:Mats;f:number;st:Stage;cam:THREE.Vector3;vel:(THREE.Vector3|null)[];tod:Tod};
const smooth=(a:number,b:number,t:number)=>{const x=Math.max(0,Math.min(1,(t-a)/(b-a)));return x*x*(3-2*x);};
const wood='#60432f',darkWood='#35251f',bamboo='#a98b5e',wall='#b99a6d';
const Box:React.FC<{p:[number,number,number];s:[number,number,number];c:string;rz?:number}> = ({p,s,c,rz=0})=><mesh position={p} rotation={[0,0,rz]} castShadow receiveShadow><boxGeometry args={s}/><meshStandardMaterial color={c} roughness={0.92}/></mesh>;
const Plate:React.FC<{f:number}> = ({f})=>{
  const t=f/30, fall=SHOT_REAL.falling??48, up=SHOT_REAL.floating??52, back=SHOT_REAL.returnPlate??60;
  const down=smooth(fall,fall+0.42,t), rise=smooth(up,up+0.75,t), lower=smooth(back,back+0.55,t);
  const y=(0.89*(1-down)+0.075*down)*(1-rise)+(0.075+1.4*rise)*(1-lower)+0.89*lower;
  const spin=0.2*Math.sin(t*3)*(rise)*(1-lower);
  return <group position={[0,y,2.35]} rotation={[0,spin,spin*0.25]}>
    <mesh castShadow receiveShadow><cylinderGeometry args={[0.29,0.27,0.045,48]}/><meshStandardMaterial color="#e8e3d2" roughness={0.32} metalness={0.04}/></mesh>
    <mesh position={[0,0.027,0]} castShadow><torusGeometry args={[0.255,0.018,8,48]}/><meshStandardMaterial color="#c9c5b5" roughness={0.3}/></mesh>
    <mesh position={[0,0.025,0]}><cylinderGeometry args={[0.16,0.17,0.009,40]}/><meshStandardMaterial color="#f4f0e5" roughness={0.38}/></mesh>
  </group>;
};
const Newspaper:React.FC=()=>{
  const tex=React.useMemo(()=>{if(typeof document==='undefined')return null;const c=document.createElement('canvas');c.width=640;c.height=420;const g=c.getContext('2d')!;g.fillStyle='#e7dcc0';g.fillRect(0,0,640,420);g.fillStyle='#2d241b';g.textAlign='center';g.font='bold 34px Georgia';g.fillText('DE INDISCHE COURANT',320,52);g.font='bold 22px Georgia';g.fillText('6 NOVEMBER 1941',320,88);g.fillRect(28,104,584,4);g.textAlign='left';g.font='bold 28px Georgia';g.fillText('VREEMDE GEBEURTENIS',28,150);for(let i=0;i<10;i++){g.fillStyle=i%3===0?'#55483a':'#786b58';g.fillRect(28,180+i*21, i%2?270:250,4);g.fillRect(330,180+i*21,260-(i%3)*24,4);}return new THREE.CanvasTexture(c);},[]);
  return <group position={[1.25,0.89,2.2]} rotation={[-Math.PI/2,0,-0.12]}><mesh receiveShadow><planeGeometry args={[0.92,0.62]}/><meshStandardMaterial map={tex??undefined} color="#e7dcc0" roughness={0.95}/></mesh></group>;
};
const Lamp:React.FC=()=> <group position={[-2.2,0.82,1.75]}>
  <mesh castShadow><cylinderGeometry args={[0.13,0.17,0.12,20]}/><meshStandardMaterial color="#7a5430" metalness={0.25} roughness={0.55}/></mesh>
  <mesh position={[0,0.22,0]} castShadow><cylinderGeometry args={[0.075,0.095,0.34,20]}/><meshStandardMaterial color="#d8c7a2" transparent opacity={0.5} roughness={0.2}/></mesh>
  <mesh position={[0,0.4,0]}><sphereGeometry args={[0.055,16,12]}/><meshBasicMaterial color="#ffc777"/></mesh>
  <pointLight position={[0,0.42,0]} color="#ffbd70" intensity={3.4} distance={6} decay={2}/>
</group>;
const Interior:React.FC<{f:number}> = ({f})=>{
 const time=f/30;
 return <group>
  <mesh position={[0,-0.12,1.0]} receiveShadow><boxGeometry args={[10,0.22,13]}/><meshStandardMaterial color="#57402d" roughness={0.95}/></mesh>
  {Array.from({length:26},(_,i)=><Box key={'plank'+i} p={[-4.7+i*0.38,-0.005,1]} s={[0.018,0.012,12.6]} c="#77583b"/>)}
  {/* Back wall: bamboo slats with an open camera-facing side */}
  <Box p={[0,1.55,-4.9]} s={[9.5,3.1,0.18]} c={wall}/>
  {Array.from({length:34},(_,i)=><Box key={'slat'+i} p={[-4.5+i*0.27,1.5,-4.78]} s={[0.055,2.9,0.08]} c={i%3===0?bamboo:'#98764e'}/>)}
  <Box p={[0,3.05,-4.65]} s={[9.6,0.18,0.25]} c={darkWood}/>
  <Box p={[-4.72,1.45,1.2]} s={[0.18,2.9,11.5]} c={wood}/><Box p={[4.72,1.45,1.2]} s={[0.18,2.9,11.5]} c={wood}/>
  {/* window, cross braces and rafters */}
  <Box p={[-2.6,1.95,-4.64]} s={[1.55,1.12,0.06]} c="#26303a"/>
  <Box p={[-2.6,2.52,-4.55]} s={[1.68,0.07,0.12]} c={darkWood}/><Box p={[-2.6,1.38,-4.55]} s={[1.68,0.07,0.12]} c={darkWood}/>
  <Box p={[-3.42,1.95,-4.55]} s={[0.07,1.2,0.12]} c={darkWood}/><Box p={[-1.78,1.95,-4.55]} s={[0.07,1.2,0.12]} c={darkWood}/>
  {Array.from({length:7},(_,i)=><Box key={'rafter'+i} p={[-3+i,3.25,1.3]} s={[0.13,0.14,12]} c={darkWood} rz={-0.12}/>)}
  {/* table */}
  <Box p={[0,0.78,2.35]} s={[1.65,0.14,1.05]} c={wood}/>
  <Box p={[-2.2,0.68,1.75]} s={[0.58,0.10,0.58]} c={wood}/>
  {[-0.22,0.22].flatMap(x=>[-0.22,0.22].map(z=><Box key={`stool${x}${z}`} p={[-2.2+x,0.34,1.75+z]} s={[0.07,0.68,0.07]} c={darkWood}/>))}
  {[-0.68,0.68].flatMap((x)=>[-0.39,0.39].map((z,i)=><Box key={`leg${x}${z}`} p={[x,0.38,2.35+z]} s={[0.12,0.76,0.12]} c={darkWood}/>))}
  <Plate f={f}/><Newspaper/><Lamp/>
  {/* soft haze motes, restrained and deterministic */}
  {Array.from({length:12},(_,i)=><mesh key={'dust'+i} position={[(Math.sin(i*8.1+time*.18))*3,1.1+(i%4)*0.38,-1.4+(i%5)*1.25]}><sphereGeometry args={[0.018,6,6]}/><meshBasicMaterial color="#d7ba8a" transparent opacity={0.12+0.06*Math.sin(time+i)}/></mesh>)}
 </group>;
};
const Outside:React.FC=()=> <group>
 <mesh position={[0,-0.2,0]} receiveShadow><boxGeometry args={[180,0.35,180]}/><meshStandardMaterial color="#6c7047" roughness={1}/></mesh>
 <Box p={[0,1.1,-3.2]} s={[7,2.3,0.5]} c="#9c805b"/>
 <Box p={[0,2.42,-3.2]} s={[8.1,0.16,0.7]} c={darkWood}/>
 <mesh position={[0,3.2,-3.2]} rotation={[0,0,0]} castShadow><coneGeometry args={[4.6,1.9,4]}/><meshStandardMaterial color="#6c4933" roughness={1}/></mesh>
 <Box p={[-2.0,1.1,-2.9]} s={[1.1,1.4,0.1]} c="#302b25"/><Box p={[1.7,0.95,-2.9]} s={[0.9,1.8,0.1]} c="#3a291f"/>
 {[-12,-8,7,11].map((x,i)=><group key={x} position={[x,0,-10-(i%2)*4]}><mesh position={[0,2,0]} castShadow><cylinderGeometry args={[0.18,0.27,4,8]}/><meshStandardMaterial color="#57412b"/></mesh><mesh position={[0,4.3,0]} castShadow><sphereGeometry args={[2.2,10,8]}/><meshStandardMaterial color="#476746"/></mesh></group>)}
 <mesh position={[0,0.8,-32]} scale={[32,8,1]}><sphereGeometry args={[1,18,10]}/><meshStandardMaterial color="#a1a17d"/></mesh>
 </group>;
const Slipper:React.FC<{f:number}> = ({f})=>{
 const t=f/30, start=SHOT_REAL.sandal??61, p=smooth(start,start+1.15,t);
 return <group position={[-1.0+3.0*p,0.22+1.6*Math.sin(Math.PI*p),4.25-1.1*p]} rotation={[0,0.2+Math.PI*1.8*p,0.15+Math.PI*1.4*p]}>
  <mesh castShadow><boxGeometry args={[0.38,0.07,0.19]}/><meshStandardMaterial color="#674631" roughness={0.82}/></mesh>
  <mesh position={[0,0.065,0]} rotation={[0,0,0]}><torusGeometry args={[0.095,0.028,8,16,Math.PI]}/><meshStandardMaterial color="#b28b56" roughness={0.75}/></mesh>
 </group>;
};
export const SetBefore:React.FC<P>=({f,st})=><>
 {st.scene==='outside'?<Outside/>:<Interior f={f}/>}
 <Slipper f={f}/>
</>;
export const SetAfter:React.FC<P>=()=>null;
