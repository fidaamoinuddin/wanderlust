// Illustrative packages, not live hotel inventory or ratings.
// Each entry: destination, state/UT, type, demo nightly rate, aliases.
const rows = [
  ['Chennai','Tamil Nadu','Beach',3200,'Madras'],
  ['Ooty','Tamil Nadu','Mountains',3400,'Udhagamandalam Ootacamund'],
  ['Madurai','Tamil Nadu','Culture',2400,''],
  ['Kodaikanal','Tamil Nadu','Mountains',3100,'Kodai'],
  ['Coimbatore','Tamil Nadu','Culture',2600,'Kovai'],
  ['Rameswaram','Tamil Nadu','Beach',2500,'Rameshwaram'],
  ['Kanyakumari','Tamil Nadu','Beach',2700,'Cape Comorin'],
  ['Thanjavur','Tamil Nadu','Culture',2300,'Tanjore'],
  ['Mahabalipuram','Tamil Nadu','Beach',2800,'Mamallapuram'],
  ['Tiruchirappalli','Tamil Nadu','Culture',2300,'Trichy Tiruchi'],
  ['Mumbai','Maharashtra','Culture',4500,'Bombay'],
  ['Pune','Maharashtra','Culture',3200,''],
  ['Lonavala','Maharashtra','Mountains',3500,''],
  ['Mahabaleshwar','Maharashtra','Nature',3300,''],
  ['Nashik','Maharashtra','Culture',2500,'Nasik'],
  ['Bengaluru','Karnataka','Culture',3500,'Bangalore'],
  ['Hampi','Karnataka','Culture',2200,''],
  ['Gokarna','Karnataka','Beach',2900,''],
  ['Chikmagalur','Karnataka','Nature',3000,'Chikkamagaluru'],
  ['Mangaluru','Karnataka','Beach',2800,'Mangalore'],
  ['Kochi','Kerala','Culture',3200,'Cochin'],
  ['Alappuzha','Kerala','Nature',3400,'Alleppey'],
  ['Wayanad','Kerala','Nature',3000,''],
  ['Varkala','Kerala','Beach',2800,''],
  ['Thiruvananthapuram','Kerala','Culture',3000,'Trivandrum'],
  ['Hyderabad','Telangana','Culture',3200,''],
  ['Warangal','Telangana','Culture',2200,''],
  ['Visakhapatnam','Andhra Pradesh','Beach',3000,'Vizag Vishakhapatnam'],
  ['Tirupati','Andhra Pradesh','Culture',2300,''],
  ['Vijayawada','Andhra Pradesh','Culture',2500,''],
  ['Araku Valley','Andhra Pradesh','Nature',2800,'Araku'],
  ['New Delhi','Delhi','Culture',3600,'NCR Delhi'],
  ['Agra','Uttar Pradesh','Culture',2800,''],
  ['Varanasi','Uttar Pradesh','Culture',2700,'Banaras Benares Kashi'],
  ['Lucknow','Uttar Pradesh','Culture',2900,''],
  ['Ayodhya','Uttar Pradesh','Culture',2600,''],
  ['Udaipur','Rajasthan','Culture',3800,''],
  ['Jodhpur','Rajasthan','Culture',3100,''],
  ['Jaisalmer','Rajasthan','Culture',3500,''],
  ['Pushkar','Rajasthan','Culture',2400,''],
  ['Ahmedabad','Gujarat','Culture',3000,''],
  ['Dwarka','Gujarat','Culture',2600,''],
  ['Bhuj','Gujarat','Culture',2800,'Kutch'],
  ['Vadodara','Gujarat','Culture',2600,'Baroda'],
  ['Kolkata','West Bengal','Culture',3200,'Calcutta'],
  ['Darjeeling','West Bengal','Mountains',3400,''],
  ['Digha','West Bengal','Beach',2600,''],
  ['Shimla','Himachal Pradesh','Mountains',3800,'Simla'],
  ['Dharamshala','Himachal Pradesh','Mountains',3200,'Dharamsala McLeod Ganj'],
  ['Dalhousie','Himachal Pradesh','Mountains',3300,''],
  ['Mussoorie','Uttarakhand','Mountains',3400,''],
  ['Nainital','Uttarakhand','Mountains',3500,''],
  ['Rishikesh','Uttarakhand','Nature',2700,''],
  ['Haridwar','Uttarakhand','Culture',2400,''],
  ['Srinagar','Jammu and Kashmir','Mountains',4500,'Kashmir'],
  ['Gulmarg','Jammu and Kashmir','Mountains',5100,'Kashmir'],
  ['Pahalgam','Jammu and Kashmir','Mountains',4300,'Kashmir'],
  ['Jammu','Jammu and Kashmir','Culture',3000,''],
  ['Kargil','Ladakh','Mountains',4000,''],
  ['Amritsar','Punjab','Culture',2800,''],
  ['Ludhiana','Punjab','Culture',2500,''],
  ['Kurukshetra','Haryana','Culture',2200,''],
  ['Gurugram','Haryana','Culture',3500,'Gurgaon'],
  ['Chandigarh','Chandigarh','Culture',3000,''],
  ['Bhopal','Madhya Pradesh','Culture',2600,''],
  ['Ujjain','Madhya Pradesh','Culture',2400,''],
  ['Khajuraho','Madhya Pradesh','Culture',2800,''],
  ['Pachmarhi','Madhya Pradesh','Nature',3000,''],
  ['Raipur','Chhattisgarh','Culture',2500,''],
  ['Jagdalpur','Chhattisgarh','Nature',2600,'Bastar'],
  ['Ranchi','Jharkhand','Nature',2500,''],
  ['Deoghar','Jharkhand','Culture',2200,''],
  ['Patna','Bihar','Culture',2500,''],
  ['Bodh Gaya','Bihar','Culture',2300,'Bodhgaya'],
  ['Puri','Odisha','Beach',2800,''],
  ['Bhubaneswar','Odisha','Culture',2600,''],
  ['Konark','Odisha','Culture',2500,''],
  ['Guwahati','Assam','Culture',2900,''],
  ['Kaziranga','Assam','Nature',3800,''],
  ['Tawang','Arunachal Pradesh','Mountains',3900,''],
  ['Ziro','Arunachal Pradesh','Nature',3000,''],
  ['Gangtok','Sikkim','Mountains',3600,''],
  ['Pelling','Sikkim','Mountains',3300,''],
  ['Sohra','Meghalaya','Nature',3100,'Cherrapunji'],
  ['Kohima','Nagaland','Mountains',2900,''],
  ['Dimapur','Nagaland','Culture',2400,''],
  ['Imphal','Manipur','Culture',2600,''],
  ['Loktak Lake','Manipur','Nature',2800,'Loktak'],
  ['Aizawl','Mizoram','Mountains',2800,''],
  ['Agartala','Tripura','Culture',2400,''],
  ['Udaipur','Tripura','Culture',2200,''],
  ['Daman','Dadra and Nagar Haveli and Daman and Diu','Beach',2800,''],
  ['Diu','Dadra and Nagar Haveli and Daman and Diu','Beach',2900,''],
  ['Silvassa','Dadra and Nagar Haveli and Daman and Diu','Nature',2700,''],
  ['Kavaratti','Lakshadweep','Beach',5500,''],
  ['Agatti','Lakshadweep','Beach',6000,''],
  ['Sri Vijaya Puram','Andaman and Nicobar Islands','Beach',4300,'Port Blair'],
  ['Neil Island','Andaman and Nicobar Islands','Beach',4800,'Shaheed Dweep'],
  ['Karaikal','Puducherry','Beach',2300,''],
  ['Panaji','Goa','Culture',3300,'Panjim'],
  ['Calangute','Goa','Beach',3800,'']
];

const themes = {
  Beach: ['Explore the coastline','Discover local food and markets','Enjoy a relaxed beach day'],
  Mountains: ['Explore the town at a gentle pace','Discover scenic viewpoints','Enjoy local cafés and rest'],
  Nature: ['Discover local scenery','Explore accessible nature spots','Enjoy local food and a relaxed day'],
  Culture: ['Explore historic streets and local attractions','Visit cultural sites and markets','Discover regional food and crafts']
};
const art = {Beach:'beach',Mountains:'mountain',Nature:'forest',Culture:'city'};
export const normalize = value => String(value ?? '').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}\p{M}]+/gu,' ').trim();
export const compact = value => normalize(value).replace(/ /g,'');
const slug = value => normalize(value).replace(/ /g,'-');
export const extraDestinations = rows.map(([name,region,type,rate,aliases]) => ({
  id:'india-'+slug(region)+'-'+slug(name), name,region,type,rate,aliases,
  score:0, demo:true, hotel:'Demo accommodation',nights:3,art:art[type],plan:themes[type]
}));
const regionAliases = {
  'Tamil Nadu':'Tamilnadu TN',
  'Karnataka':'KA',
  'Andhra Pradesh':'AP Andhra',
  'Telangana':'TS TG',
  'Madhya Pradesh':'MP',
  'Uttar Pradesh':'UP',
  'Uttarakhand':'Uttaranchal UK',
  'Odisha':'Orissa',
  'Himachal Pradesh':'HP',
  'Jammu and Kashmir':'Jammu Kashmir JK J&K',
  'West Bengal':'WB Bengal',
  'Delhi':'NCT New Delhi',
  'Puducherry':'Pondicherry Pondy',
  'Andaman and Nicobar Islands':'Andaman Islands Andaman Nicobar',
  'Dadra and Nagar Haveli and Daman and Diu':'Dadra Nagar Haveli Daman Diu DNHDD'
};
export function regionOf(d) {
  return d.region==='Andaman Islands'?'Andaman and Nicobar Islands':d.region;
}
export function matchesDestination(d, query) {
  const q=normalize(query);
  if (!q) return !String(query??'').trim();
  const region=regionOf(d);
  const parts=[d.name,region,d.region,d.aliases,regionAliases[region],d.custom?'':'India'];
  if (q.length<=2) return parts.some(p=>normalize(p).split(' ').includes(q)||compact(p)===compact(q));
  if (parts.some(p=>compact(p).includes(compact(q)))) return true;
  const hay=normalize(parts.join(' '));
  return q.split(' ').every(word=>hay.includes(word));
}
