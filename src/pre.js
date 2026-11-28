"use strict";
const TAU=Math.PI*2, C=420, SIZE=840, GIANT=95, BELT=240, LOOK=16, ORDERS=3;
const $=id=>document.getElementById(id);
const RES=[{k:'fuel',name:'Fusion fuel',short:'fuel',job:'powers every module'},{k:'vol',name:'Volatiles',short:'volatiles',job:'pay for lanes, launches and raids'},{k:'met',name:'Metals',short:'metals',job:'build modules and habitats'},{k:'rare',name:'Rare elements',short:'rares',job:'pay for defences'}];
const RN=Object.fromEntries(RES.map(r=>[r.k,r.short]));
const TYPES={icy:{label:'Icy moon',yields:{vol:2,fuel:1}},rocky:{label:'Rocky moon',yields:{met:2}},volcanic:{label:'Volcanic moon',yields:{rare:1,met:1}}};
const KIND={icy:{n:0},rocky:{n:1},volcanic:{n:2}};
const MODS={
  reactor:{name:'Reactor',cost:{met:5},desc:'Burns 1 fuel a turn. Extractors, skimmers, docks and defences only work when they touch a reactor.'},
  extractor:{name:'Extractor',cost:{met:4},desc:'Mines what this moon offers. +1 for each habitation touching it.'},
  habitation:{name:'Habitation',cost:{met:4},desc:'Uses 1 volatiles a turn. Adds +1 to every extractor or skimmer touching it.'},
  skimmer:{name:'Skimmer',cost:{met:6},desc:'Low orbits only. Scoops 4 fuel from Maw, +1 per habitation touching it.'},
  dock:{name:'Dock',cost:{met:5},desc:'Launches, raids and guarding reach 20% further from here (up to 2 docks). You need a dock to raid.'},
  weapons:{name:'Defence',cost:{met:5,rare:1},desc:'Guards the lanes of this habitat against raids while they are short.'},
  shield:{name:'Shielding',cost:{met:3},desc:'Inside the radiation belt a habitat needs 3 of these, or its output is halved.'}
};
const HOLD=3, OC=['#f1dcae','#ff8f7a'];
const NAMES=['Cinder','Anvil','Tallow','Brine','Quarry','Rime','Gravel','Hoar','Sable','Wick','Flint','Cairn','Sleet','Ochre','Tarn','Husk'];
let S, stars=[];
let saved=null,demo=false;
let mode='title',hasSave=false,gate=true,soundOpen=false,tutRing=null,tutMoon=null;
