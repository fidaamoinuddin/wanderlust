import React,{useState,useEffect,useRef,createContext,useContext} from 'react';
import {Sun,Moon,LogOut,UserCircle,CheckCircle2,X,Menu,ArrowRight,Cloud,HardDrive,Info,Eye,EyeOff,MailCheck} from 'lucide-react';
import {initializeApp} from 'firebase/app';
import {getAuth,onAuthStateChanged,signInWithEmailAndPassword,createUserWithEmailAndPassword,signOut,sendPasswordResetEmail,updateProfile,sendEmailVerification,reload,getIdToken,connectAuthEmulator} from 'firebase/auth';
import {normalizeState} from './travelModel';
import {getFirestore,doc,onSnapshot,runTransaction,serverTimestamp,connectFirestoreEmulator} from 'firebase/firestore';
export const money=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(Number(n)||0);
export const uid=()=>globalThis.crypto?.randomUUID?.()||`${Date.now()}-${Math.random().toString(36).slice(2)}`;
export const dateISO=(offset=0)=>{const d=new Date();d.setDate(d.getDate()+offset);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
export const dateText=s=>s?new Date(s.length===10?s+'T12:00:00':s).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}):'—';
export function read(key,fallback){try{const s=localStorage.getItem(key);return s?JSON.parse(s):fallback}catch{return fallback}}
export function save(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}}
export function download(name,content,type='text/plain'){const url=URL.createObjectURL(new Blob([content],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),500)}
const env=import.meta.env;
const defaultFirebaseConfig={"apiKey":"AIzaSyBdFwigiek60J7D5mDK9HzfCmEZzpci6Rk","authDomain":"fidaa-apps.firebaseapp.com","projectId":"fidaa-apps","storageBucket":"fidaa-apps.firebasestorage.app","messagingSenderId":"24610099484","appId":"1:24610099484:web:b3b2b7d23ab40472c52ad9"};
const firebaseConfig={...defaultFirebaseConfig,apiKey:env.VITE_FIREBASE_API_KEY||defaultFirebaseConfig.apiKey,authDomain:env.VITE_FIREBASE_AUTH_DOMAIN||defaultFirebaseConfig.authDomain,projectId:env.VITE_FIREBASE_PROJECT_ID||defaultFirebaseConfig.projectId,appId:env.VITE_FIREBASE_APP_ID||defaultFirebaseConfig.appId};
export const cloudEnabled=Object.values(firebaseConfig).every(Boolean);
const localTest=env.DEV&&env.VITE_WANDERLUST_LOCAL_TEST==='true';
if(localTest&&!['localhost','127.0.0.1'].includes(window.location.hostname))throw Error('Local testing requires localhost.');
const app=cloudEnabled?initializeApp(localTest?{apiKey:'demo-only-key',authDomain:'demo-wanderlust.firebaseapp.com',projectId:'demo-wanderlust',appId:'demo-only-app'}:firebaseConfig):null;
const auth=app?getAuth(app):null;const db=app?getFirestore(app):null;
if(localTest){connectAuthEmulator(auth,'http://127.0.0.1:9097',{disableWarnings:true});connectFirestoreEmulator(db,'127.0.0.1',8087);}
const Context=createContext();
export const useSession=()=>useContext(Context);
function sessionFrom(u){return u?{id:u.uid,name:u.displayName||u.email?.split('@')[0]||'Member',email:u.email,emailVerified:u.emailVerified===true}:null}
function verificationError(e){return e.code==='auth/too-many-requests'?'Too many attempts. Wait a few minutes before trying again.':e.code==='auth/network-request-failed'?'Check your internet connection and try again.':'Unable to complete verification. Please try again.'}
export function Root({config,App,initial}){
 const key=config.slug;
 const [user,setUser]=useState(()=>cloudEnabled?null:read(`${key}:user`,null));
 const [authReady,setAuthReady]=useState(!cloudEnabled);
 const [theme,setTheme]=useState(()=>read(`${key}:theme`,config.theme||'dark'));
 const [verification,setVerification]=useState({sending:false,text:'',sentAt:0});
 useEffect(()=>{if(!auth)return;return onAuthStateChanged(auth,u=>{setUser(sessionFrom(u));setAuthReady(true);if(!u)setVerification({sending:false,text:'',sentAt:0})})},[]);
 useEffect(()=>{save(`${key}:theme`,theme);document.documentElement.dataset.theme=theme},[theme,key]);
 const logout=async()=>{if(auth)await signOut(auth);else{save(`${key}:user`,null);setUser(null)}};
 async function deliverVerification(u){
   if(!u||auth.currentUser?.uid!==u.uid)return;
   setVerification(v=>({...v,sending:true,text:'Sending verification email…'}));
   try{await sendEmailVerification(u);if(auth.currentUser?.uid===u.uid)setVerification({sending:false,text:'Verification email sent. Check your inbox and spam folder.',sentAt:Date.now()})}
   catch(e){if(auth.currentUser?.uid===u.uid)setVerification(v=>({...v,sending:false,text:verificationError(e)}))}
 }
 return <div className={`app ${key}`} data-theme={theme}>{!authReady?<div className="loading">Loading workspace…</div>:!user?<Auth config={config} onRegister={deliverVerification} onLogin={u=>{save(`${key}:user`,u);setUser(u)}}/>:cloudEnabled&&!user.emailVerified?<VerifyEmail config={config} user={user} verification={verification} onResend={()=>deliverVerification(auth.currentUser)} onVerified={u=>setUser(sessionFrom(u))} logout={logout}/>:<Workspace key={user.id} config={config} App={App} initial={initial} user={user} logout={logout} theme={theme} setTheme={setTheme}/>}</div>
}
function VerifyEmail({config,user,verification,onResend,onVerified,logout}){
 const [busy,setBusy]=useState(false),[message,setMessage]=useState(''),[now,setNow]=useState(Date.now);
 useEffect(()=>{const timer=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(timer)},[]);
 const wait=Math.max(0,Math.ceil((verification.sentAt+60000-now)/1000));
 async function check(){setBusy(true);setMessage('');try{
   const current=auth.currentUser;if(!current||current.uid!==user.id)return;
   await reload(current);
   if(!current.emailVerified){setMessage('Your email is not verified yet. Open the link in your email first.');return}
   await getIdToken(current,true);
   if(auth.currentUser?.uid===current.uid)onVerified(current);
 }catch(e){setMessage(verificationError(e))}finally{setBusy(false)}}
 return <main className="verify-page"><section className="verify-card"><div className="brand"><span className="brand-icon">{config.icon}</span>{config.name}</div><div className="verify-mail"><MailCheck size={32}/></div><h1>Verify your email</h1><p>Confirm that you own <strong>{user.email}</strong> before accessing your workspace.</p><p>Open the verification link in your inbox, then return here.</p>{(message||verification.text)&&<div className="notice" role="status">{message||verification.text}</div>}<button type="button" className="primary wide" onClick={check} disabled={busy||verification.sending}>{busy?'Checking…':"I've verified my email"} <ArrowRight size={17}/></button><button type="button" className="secondary wide" onClick={()=>{setMessage('');onResend()}} disabled={busy||verification.sending||wait>0}>{verification.sending?'Sending…':wait>0?`Resend in ${wait}s`:'Resend verification email'}</button><button type="button" className="ghost wide" onClick={logout} disabled={busy||verification.sending}>Sign out / use another email</button></section></main>
}
function Auth({config,onLogin,onRegister}){const [mode,setMode]=useState('login'),[name,setName]=useState(''),[email,setEmail]=useState(''),[password,setPassword]=useState(''),[showPassword,setShowPassword]=useState(false),[error,setError]=useState(''),[busy,setBusy]=useState(false);async function submit(e){e.preventDefault();setError('');setBusy(true);try{if(!cloudEnabled){const alias=name.trim()||'Demo user';onLogin({id:'demo:'+alias.toLowerCase(),name:alias,email:''});return}if(mode==='reset'){await sendPasswordResetEmail(auth,email);setError('If the account exists, check your inbox for reset instructions.');return}if(mode==='register'){const res=await createUserWithEmailAndPassword(auth,email,password);try{await updateProfile(res.user,{displayName:name.trim()||'Member'})}finally{await onRegister(res.user)}}else await signInWithEmailAndPassword(auth,email,password)}catch(e){setError(e.code==='auth/invalid-credential'?'Email or password could not be verified.':e.message.replace(/^Firebase: /,''))}finally{setBusy(false)}}
return <main className="auth-page"><section className="auth-art"><div className="brand auth-brand"><span className="brand-icon">{config.icon}</span>{config.name}</div><div className="auth-visual" aria-hidden="true"><span/><span/><span/><div>{config.icon}</div></div><div><h1>{config.tagline}</h1><p>{config.description}</p></div></section><section className="auth-form"><div className="eyebrow">{config.name} workspace</div><h2>{cloudEnabled?(mode==='register'?'Create account':mode==='reset'?'Reset password':'Welcome back'):'Welcome'}</h2><p>{cloudEnabled?'Sign in to your private workspace.':'Open a demo workspace. No real account or password needed.'}</p><form onSubmit={submit}>{(!cloudEnabled||mode==='register')&&<label>Display name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" maxLength={40} required/></label>}{cloudEnabled&&<><label>Email address<input type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label>{mode!=='reset'&&<div className="auth-password"><label htmlFor="auth-password">Password</label><div className="password-field"><input id="auth-password" type={showPassword?'text':'password'} minLength={6} autoComplete={mode==='register'?'new-password':'current-password'} value={password} onChange={e=>setPassword(e.target.value)} required/><button type="button" className="password-toggle" aria-label={showPassword?'Hide password':'Show password'} aria-pressed={showPassword} onClick={()=>setShowPassword(v=>!v)}>{showPassword?<EyeOff size={18}/>:<Eye size={18}/>}<span>{showPassword?'Hide':'Show'}</span></button></div></div>}</>}{error&&<div role="alert" className="notice">{error}</div>}<button className="primary wide" disabled={busy}>{busy?'Please wait…':cloudEnabled?(mode==='register'?'Create account':mode==='reset'?'Send reset email':'Sign in'):'Enter workspace'} <ArrowRight size={17}/></button></form>{!cloudEnabled?<><button className="ghost wide" onClick={()=>onLogin({id:'demo:guest',name:'Guest',email:''})}>Continue as guest</button><p className="tiny"><Info size={14}/> Demo data is saved in this browser only. Never enter real sensitive information.</p></>:<div className="auth-links"><button onClick={()=>{setMode(mode==='login'?'register':'login');setShowPassword(false);setError('')}}>{mode==='login'?'Create an account':'Back to sign in'}</button><button onClick={()=>{setMode('reset');setShowPassword(false);setError('')}}>Forgot password?</button></div>}</section></main>}
function Workspace({config,App,initial,user,logout,theme,setTheme}){
 const localKey=`${config.slug}:data:${user.id}`;
 const [state,setState]=useState(()=>normalizeState(read(localKey,initial())));
 const [ready,setReady]=useState(!cloudEnabled),[connected,setConnected]=useState(!cloudEnabled),[sync,setSync]=useState(cloudEnabled?'Connecting':'On this device'),[toast,setToast]=useState(''),[pending,setPending]=useState(false),[retry,setRetry]=useState(0);
 const timeout=useRef(null),working=useRef(false),online=useRef(!cloudEnabled),stateRef=useRef(state);
 const notify=s=>{setToast(s);clearTimeout(timeout.current);timeout.current=setTimeout(()=>setToast(''),5000)};
 useEffect(()=>()=>clearTimeout(timeout.current),[]);
 useEffect(()=>{
  if(!cloudEnabled)return;
  const target=doc(db,'users',user.id,'projects',config.slug);
  return onSnapshot(target,{includeMetadataChanges:true},snap=>{
   if(snap.metadata.fromCache){online.current=false;setConnected(false);setSync('Cloud unavailable · read only');setReady(true);return;}
   if(snap.metadata.hasPendingWrites)return;
   const next=normalizeState(snap.exists()?snap.data().data:read(localKey,initial()));
   stateRef.current=next;setState(next);save(localKey,next);online.current=true;setConnected(true);setReady(true);
   if(!working.current)setSync('Cloud saved');
  },()=>{online.current=false;setConnected(false);setSync('Cloud unavailable · read only');setReady(true);});
 },[config.slug,user.id,localKey,retry]);
 async function mutate(updater){
  if(working.current)throw Error('Please wait for the current save.');
  if(!online.current)throw Error('Cloud unavailable. Reconnect and retry before changing your bookings.');
  working.current=true;setPending(true);setSync('Saving…');
  try{
   let next;
   if(cloudEnabled){
    const target=doc(db,'users',user.id,'projects',config.slug);
    next=await runTransaction(db,async tx=>{
      const snap=await tx.get(target);
      const latest=normalizeState(snap.exists()?snap.data().data:read(localKey,initial()));
      const updated=updater(latest);
      tx.set(target,{data:updated,updatedAt:serverTimestamp()});
      return updated;
    });
   }else next=updater(stateRef.current);
   stateRef.current=next;setState(next);save(localKey,next);setSync(cloudEnabled?'Cloud saved':'On this device');return next;
  }catch(e){setSync(online.current?'Save not completed · retry':'Cloud unavailable · read only');throw e;}
  finally{working.current=false;setPending(false);}
 }
 async function safeLogout(){if(working.current){notify('Wait for your current save to finish.');return;}try{await logout();}catch{notify('Could not sign out. Try again.');}}
 return <Context.Provider value={{user,state,setState:mutate,notify,config,theme,setTheme,logout:safeLogout,sync,pending,connected}}>{!connected&&ready&&<div className="notice" role="status">Cloud unavailable. Bookings are read-only until the connection returns. <button className="secondary" onClick={()=>setRetry(x=>x+1)}>Retry connection</button></div>}{ready?<App/>:<div className="loading">Loading your data…</div>}{toast&&<div className="toast" role="status"><CheckCircle2 size={20}/><span>{toast}</span><button className="icon-btn" onClick={()=>setToast('')} aria-label="Dismiss"><X size={16}/></button></div>}</Context.Provider>
}
export function Shell({tabs,active,onTab,children}){const {config,user,theme,setTheme,logout,sync,pending}=useSession();const [menu,setMenu]=useState(false);return <><header className="topbar"><button className="brand" onClick={()=>onTab(tabs[0].id)}><span className="brand-icon">{config.icon}</span>{config.name}</button><nav className={menu?'nav open':'nav'} aria-label="Main navigation">{tabs.map(t=><button key={t.id} className={active===t.id?'active':''} onClick={()=>{onTab(t.id);setMenu(false)}}>{t.icon&&<t.icon size={17}/>} {t.label}</button>)}</nav><div className="top-actions"><span className="user-label"><UserCircle size={19}/>{user.name}</span><button className="icon-btn" aria-label="Toggle color theme" onClick={()=>setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?<Sun size={19}/>:<Moon size={19}/>}</button><button className="icon-btn" aria-label="Sign out" disabled={pending} onClick={logout}><LogOut size={19}/></button><button className="icon-btn mobile-menu" aria-label="Toggle navigation" onClick={()=>setMenu(!menu)}><Menu size={20}/></button></div></header><main className="page">{children}</main><footer><span>{config.name} · Educational demo</span><span>{cloudEnabled?<Cloud size={15}/>:<HardDrive size={15}/>} {sync}</span></footer></>}
export function Heading({title,subtitle,children}){return <div className="section-heading"><div><h1>{title}</h1>{subtitle&&<p>{subtitle}</p>}</div>{children}</div>}
export function Modal({title,subtitle,onClose,children}){useEffect(()=>{const fn=e=>{if(e.key==='Escape')onClose()};window.addEventListener('keydown',fn);const old=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{window.removeEventListener('keydown',fn);document.body.style.overflow=old}},[onClose]);return <div className="modal-backdrop" onClick={e=>{if(e.target===e.currentTarget)onClose()}}><section role="dialog" aria-modal="true" aria-label={title} className="modal"><div className="modal-head"><div><h2>{title}</h2>{subtitle&&<p>{subtitle}</p>}</div><button className="icon-btn" onClick={onClose} aria-label="Close dialog"><X size={20}/></button></div>{children}</section></div>}
export function Empty({title='Nothing here yet',text='Your items will appear here.',action}){return <div className="empty"><div className="empty-icon">✦</div><h3>{title}</h3><p>{text}</p>{action}</div>}
export function Status({children,tone='neutral'}){return <span className={`status ${tone}`}>{children}</span>}
export function Confirm({title,text,onCancel,onConfirm,button='Confirm',disabled=false}){return <Modal title={title} onClose={onCancel}><p className="muted">{text}</p><div className="modal-actions"><button className="secondary" onClick={onCancel}>Keep it</button><button className="danger" disabled={disabled} onClick={onConfirm}>{button}</button></div></Modal>}
export function Pagination({page,total,onPage}){if(total<=1)return null;return <div className="pagination"><button className="secondary" disabled={page<=1} onClick={()=>onPage(page-1)}>Previous</button><span>Page {page} / {total}</span><button className="secondary" disabled={page>=total} onClick={()=>onPage(page+1)}>Next</button></div>}
