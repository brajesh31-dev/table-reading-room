export const columns=Object.freeze(['family','index','edition','tone']);
export const titles=Object.freeze({name:'Specimen',family:'Family',index:'Index',edition:'Edition',tone:'Tone'});
export const records=Object.freeze([
 {id:'arch',name:'Arch',family:'Paper',index:12,edition:2,tone:'Umber'},
 {id:'bloom',name:'Bloom',family:'Ink',index:7,edition:1,tone:'Blue'},
 {id:'cairn',name:'Cairn',family:'Paper',index:null,edition:2,tone:'Ochre'},
 {id:'drift',name:'Drift',family:'Cloth',index:7,edition:3,tone:null},
 {id:'echo',name:'Echo',family:'Ink',index:15,edition:1,tone:'Blue'},
 {id:'fold',name:'Fold',family:'Cloth',index:12,edition:3,tone:'Umber'},
 {id:'grain',name:'Grain',family:'Paper',index:null,edition:1,tone:'Ochre'},
 {id:'hinge',name:'Hinge',family:'Ink',index:3,edition:2,tone:'Blue'}
].map(Object.freeze));
const keys=['name',...columns];
export const initial=Object.freeze({order:Object.freeze(columns.slice()),visible:Object.freeze(columns.slice()),sort:null,direction:'asc'});
function normalize(c){if(!Array.isArray(c.order)||c.order.length!==columns.length||new Set(c.order).size!==columns.length||!c.order.every(x=>columns.includes(x))||!Array.isArray(c.visible)||new Set(c.visible).size!==c.visible.length||!c.visible.every(x=>columns.includes(x))||c.sort!==null&&!keys.includes(c.sort)||!['asc','desc'].includes(c.direction))throw Error('Invalid table settings');let visible=columns.filter(x=>c.visible.includes(x)),sort=c.sort;if(sort!==null&&sort!=='name'&&!visible.includes(sort))sort=null;return Object.freeze({order:Object.freeze(c.order.slice()),visible:Object.freeze(visible),sort,direction:sort===null?'asc':c.direction});}
export function table(c,rows=records){c=normalize(c);let sorted=rows.map((v,i)=>({v,i}));if(c.sort!==null)sorted.sort((a,b)=>{let x=a.v[c.sort],y=b.v[c.sort];if(x===null||y===null){if(x===y)return a.i-b.i;return x===null?1:-1}let rank=x<y?-1:x>y?1:0;return rank?(c.direction==='asc'?rank:-rank):a.i-b.i});return {c,columns:['name',...c.order.filter(x=>c.visible.includes(x))],rows:sorted.map(x=>x.v)};}
export class Editor{constructor(){this.reset()}reset(){this.current=initial;this.history=[]}
 set(c){let next=normalize(c);if(JSON.stringify(next)===JSON.stringify(this.current))return false;this.history.push(this.current);if(this.history.length>32)this.history.shift();this.current=next;return true}
 sort(key){if(!keys.includes(key)||key!=='name'&&!this.current.visible.includes(key))throw Error('Hidden or invalid sort key');return this.set({...this.current,sort:key,direction:this.current.sort===key&&this.current.direction==='asc'?'desc':'asc'});}
 toggle(key,visible){if(!columns.includes(key))throw Error('Fixed or invalid column');let next=this.current.visible.filter(x=>x!==key);if(visible)next.push(key);return this.set({...this.current,visible:next});}
 move(key,direction){if(!columns.includes(key)||![1,-1].includes(direction))throw Error('Invalid move');let order=this.current.order.slice(),i=order.indexOf(key),j=i+direction;if(j<0||j>=order.length)return false;[order[i],order[j]]=[order[j],order[i]];return this.set({...this.current,order});}
 undo(){if(!this.history.length)return false;this.current=this.history.pop();return true}}
