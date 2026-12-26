import {normalize} from './destinations.js';
export const methods=['UPI','Card','Net Banking'];
export function normalizeState(value){
 const s=value&&typeof value==='object'&&!Array.isArray(value)?value:{};
 return {...s,trips:Array.isArray(s.trips)?s.trips:[],saved:Array.isArray(s.saved)?s.saved:[],customDestinations:Array.isArray(s.customDestinations)?s.customDestinations:[]};
}
export function dateISO(offset=0,now=new Date()){
 const d=new Date(now);d.setDate(d.getDate()+offset);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}
export function validDate(v){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(v))return false;
 const d=new Date(v+'T00:00:00Z');
 return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===v;
}
export function nightsBetween(a,b){
 if(!validDate(a)||!validDate(b))return 0;
 return (Date.parse(b)-Date.parse(a))/86400000;
}
export function shiftDate(date,offset){
 if(!validDate(date))return '';
 const d=new Date(date+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+offset);return d.toISOString().slice(0,10);
}
export function quote(rate,nights,rooms){
 const subtotal=Math.round(Number(rate)*100)*Math.max(0,nights)*rooms;
 // Preserve the original demo fee rounded to a whole rupee.
 const fee=Math.round(subtotal/100*.05);
 return {subtotal:subtotal/100,fee,total:subtotal/100+fee};
}
export function bookingError(d,form,today=dateISO()){
 const {checkin,checkout,guests,rooms,traveller,method}=form;
 const nights=nightsBetween(checkin,checkout);
 if(!validDate(checkin)||!validDate(checkout)||checkin<today||nights<1||nights>30)return 'Choose a future or current check-in and a check-out 1–30 nights later.';
 if(!Number.isInteger(rooms)||rooms<1||rooms>3||!Number.isInteger(guests)||guests<1||guests>9||guests>rooms*3)return 'Choose up to three travellers per room, with one to three rooms.';
 if(!String(traveller??'').trim()||String(traveller).trim().length>60)return 'Enter a demo traveller name (1–60 characters).';
 if(!methods.includes(method)||!Number.isFinite(d.rate)||d.rate<=0)return 'Choose a valid demo package and payment method.';
 return '';
}
export function addTrip(state,trip,d,today=dateISO()){
 const s=normalizeState(state),err=bookingError(d,trip,today);if(err)throw Error(err);
 if(s.trips.some(t=>t.id===trip.id))throw Error('This reservation already exists.');
 const nights=nightsBetween(trip.checkin,trip.checkout);
 const {total}=quote(d.rate,nights,trip.rooms);
 return {...s,trips:[{...trip,destination:d.id,name:d.name,hotel:d.hotel,plan:d.plan,nights,total,traveller:trip.traveller.trim(),status:'Confirmed'},...s.trips]};
}
export function cancelTrip(state,id,now=new Date()){
 const s=normalizeState(state),trip=s.trips.find(t=>t.id===id);
 if(!trip||trip.status==='Cancelled')throw Error('This trip is already cancelled or unavailable.');
 return {...s,trips:s.trips.map(t=>t.id===id?{...t,status:'Cancelled',refund:t.total,refundStatus:'Simulated refunded',refundAt:now.toISOString(),refundRef:'WL-RF-'+t.id}:t)};
}
export function addCustom(state,name,id,catalog=[]){
 const s=normalizeState(state),display=String(name??'').trim(),key=normalize(display);
 if([...key].length<2||display.length>100)throw Error('Enter a city name of 2–100 characters.');
 if([...catalog,...s.customDestinations].some(d=>normalize(d.name)===key))throw Error('This destination already exists.');
 const d={id,name:display,region:'Custom destination',type:'Culture',rate:3000,score:0,hotel:'Demo accommodation',nights:3,art:'city',custom:true,plan:['Explore local attractions using Google Maps','Discover local food and culture','Explore at your own pace']};
 return {...s,customDestinations:[...s.customDestinations,d]};
}
export function toggleSaved(state,id){
 const s=normalizeState(state);return {...s,saved:s.saved.includes(id)?s.saved.filter(x=>x!==id):[...s.saved,id]};
}
export function itineraryFor(t){
 const nights=Number(t.nights);
 const count=Number.isInteger(nights)&&nights>0?Math.min(nights,30):0;
 return Array.from({length:count},(_,i)=>t.plan?.[i]||'Free day: explore at your own pace');
}
export function itineraryText(t,displayMoney){
 const refund=t.status==='Cancelled'?['Simulated refund: '+displayMoney(t.refund??t.total),'Refund reference: '+(t.refundRef||'Not recorded'),'Refund date: '+(t.refundAt||'Not recorded')]:[];
 return [`DEMO TRIP - ${t.name}`,t.hotel,`${t.checkin} to ${t.checkout}`,t.status,displayMoney(t.total),...refund,...itineraryFor(t).map((p,i)=>`Day ${i+1}: ${p}`),'No real reservation, payment or refund.'].join('\n');
}
