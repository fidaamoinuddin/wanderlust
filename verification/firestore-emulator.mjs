// Local-only security regression: never imports the production app configuration.
import assert from 'node:assert/strict';
import {initializeApp,deleteApp} from 'firebase/app';
import {getFirestore,connectFirestoreEmulator,doc,setDoc,getDocFromServer,deleteDoc,serverTimestamp,runTransaction,terminate,collection,getDocsFromServer} from 'firebase/firestore';
import {normalizeState,addCustom,cancelTrip,addTrip,dateISO} from '../src/travelModel.js';
const apps=[];let count=0;
function client(name,uid,verified){
 const app=initializeApp({projectId:'demo-wanderlust',apiKey:'demo-only-key',appId:'demo-only-app'},name);
 const db=getFirestore(app);
 connectFirestoreEmulator(db,'127.0.0.1',8087,uid?{mockUserToken:{sub:uid,user_id:uid,email:uid+'@example.test',email_verified:verified}}:{});
 apps.push({app,db});return db;
}
const owner=client('owner','buyer',true), second=client('second','buyer',true), intruder=client('intruder','other',true), unverified=client('unverified','buyer',false),guest=client('guest',null,false);
const ref=(db,uid='buyer',project='wanderlust')=>doc(db,'users',uid,'projects',project);
const payload=data=>({data,updatedAt:serverTimestamp()});
async function pass(name,fn){await fn();console.log('PASS',name);count++}
async function deny(name,fn){await assert.rejects(fn,e=>e.code==='permission-denied');console.log('PASS denied',name);count++}
try{
 await pass('verified owner may create own data',()=>setDoc(ref(owner),payload(normalizeState({}))));
 await pass('verified owner may read own data',async()=>assert((await getDocFromServer(ref(owner))).exists()));
 await deny('unauthenticated read',()=>getDocFromServer(ref(guest)));
 await deny('unauthenticated write',()=>setDoc(ref(guest),payload({})));
 await deny('unverified account read',()=>getDocFromServer(ref(unverified)));
 await deny('unverified account write',()=>setDoc(ref(unverified),payload({})));
 await deny('different UID reads account data',()=>getDocFromServer(ref(intruder)));
 await deny('different UID overwrites account data',()=>setDoc(ref(intruder),payload({})));
 await deny('different UID lists account projects',()=>getDocsFromServer(collection(intruder,'users','buyer','projects')));
 await deny('unknown project write',()=>setDoc(ref(owner,'buyer','unknown'),payload({})));
 await deny('extra top-level field',()=>setDoc(ref(owner),{...payload({}),role:'admin'}));
 await deny('non-map data',()=>setDoc(ref(owner),payload([])));
 await deny('client-controlled timestamp',()=>setDoc(ref(owner),{data:{},updatedAt:'fake'}));
 await deny('owner deletion',()=>deleteDoc(ref(owner)));
 for(const project of ['fintrack','cineverse','careerhub'])await pass('shared rules preserve '+project,()=>setDoc(ref(owner,'buyer',project),payload({fixture:project})));
 await pass('other account can write only its own data',()=>setDoc(ref(intruder,'other'),payload({bookings:[]})));
 const make=(db,id)=>runTransaction(db,async tx=>{const target=ref(db),snap=await tx.get(target);const next=addCustom(snap.data().data,'Fixture city',id);tx.set(target,payload(next));return next;});
 await pass('concurrent custom city duplicate rejected',async()=>{const r=await Promise.allSettled([make(owner,'c1'),make(second,'c2')]);assert.equal(r.filter(x=>x.status==='fulfilled').length,1);assert.equal((await getDocFromServer(ref(owner))).data().data.customDestinations.length,1);});
 const d={id:'test',name:'Demo',hotel:'Demo stay',rate:3000,plan:['First']};
 await pass('create demo reservation',()=>setDoc(ref(owner),payload(addTrip({}, {id:'t1',checkin:dateISO(1),checkout:dateISO(2),guests:1,rooms:1,traveller:'Fixture',method:'UPI'},d))));
 const cancel=(db)=>runTransaction(db,async tx=>{const target=ref(db),snap=await tx.get(target);const next=cancelTrip(snap.data().data,'t1');tx.set(target,payload(next));return next;});
 await pass('concurrent cancellation only records one refund',async()=>{const r=await Promise.allSettled([cancel(owner),cancel(second)]);assert.equal(r.filter(x=>x.status==='fulfilled').length,1);assert.equal((await getDocFromServer(ref(owner))).data().data.trips[0].refund,3150);});
 console.log('RULES CHECKS:',count,'passed');
}finally{for(const {app,db} of apps){await terminate(db);await deleteApp(app);}}
