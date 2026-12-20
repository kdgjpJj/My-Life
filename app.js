(()=>{
'use strict';
const VERSION='1.5.4', KEY='my-life:data:v1', SCHEMA=1;
const $=s=>document.querySelector(s), app=$('#app'), nav=$('#nav'), modal=$('#modal'), form=$('#modal-form');
const e=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
const pad=n=>String(n).padStart(2,'0');
const ds=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const dt=s=>{const [y,m,d]=String(s).split('-').map(Number);return new Date(y,m-1,d,12);};
const today=()=>ds(new Date()); const month=s=>s.slice(0,7); const days=['日','月','火','水','木','金','土'];
const shortDate=s=>s?`${dt(s).getMonth()+1}月${dt(s).getDate()}日（${days[dt(s).getDay()]}）`:'期限なし';
const diffDays=(a,b)=>Math.round((Date.UTC(...a.split('-').map((x,i)=>Number(x)-(i===1?1:0)))-Date.UTC(...b.split('-').map((x,i)=>Number(x)-(i===1?1:0))))/86400000);
const dateOK=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&ds(dt(s))===s;
const timeOK=s=>typeof s==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(s);
const colors=['#5277bb','#8d70b5','#539775','#c56a62','#b98b48','#c67a97','#78838d','#4596a6'];
const color=c=>colors.includes(c)?c:colors[0];
const icons={home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',book:'<path d="M4 19V5a2 2 0 0 1 2-2h14v18H6a2 2 0 0 1 0-4h14M8 7h8M8 11h6"/>',gym:'<path d="m6 6 12 12M4 8l4-4M16 20l4-4M2 6l4-4M18 22l4-4M6 10l4-4M14 18l4-4"/>',school:'<path d="m2 9 10-5 10 5-10 5zM6 11v6c3 3 9 3 12 0v-6M22 9v8"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M16 3v4M8 3v4M3 10h18M8 14h2m4 0h2m-8 4h2"/>',cart:'<path d="M3 3h2l2.3 12h11.2l2-8H6M9 21h.01M18 21h.01"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',heart:'<path d="M20.8 8.6c0 4.1-8.8 10.4-8.8 10.4S3.2 12.7 3.2 8.6C3.2 3.8 9 2.6 12 7c3-4.4 8.8-3.2 8.8 1.6z"/>',work:'<rect x="3" y="7" width="18" height="14" rx="3"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12a22 22 0 0 0 18 0M12 13v3"/>',note:'<path d="M20 15 14 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2zM14 21v-6h6M7 8h9M7 12h5"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="m9 3-1 3-3 1-2 4 2 2 1 3 3 1 1 4h4l1-4 3-1 1-3 2-2-2-4-3-1-1-3z"/>',plus:'<path d="M12 5v14M5 12h14"/>',left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',search:'<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',edit:'<path d="m14 5 5 5M4 20l5-1 12-12-5-5L4 14z"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',repeat:'<path d="m17 2 4 4-4 4M21 6H7a4 4 0 0 0-4 4m4 12-4-4 4-4M3 18h14a4 4 0 0 0 4-4"/>',pin:'<path d="m16 3 5 5-4 2-3 5-3 1-3-3 1-3 5-3zM11 16l-7 5"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',upload:'<path d="M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4"/>',refresh:'<path d="M20 7v5h-5M4 17v-5h5M5 8a8 8 0 0 1 14-2l1 6M19 16a8 8 0 0 1-14 2l-1-6"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',check:'<path d="m5 12 4 4 10-10"/>',dots:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',bell:'<path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8M10 20h4"/>',trash:'<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>',up:'<path d="m6 15 6-6 6 6"/>',down:'<path d="m6 9 6 6 6-6"/>'};
icons.mic='<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3m-4 0h8"/>';
icons.speaker='<path d="M3 9h4l5-4v14l-5-4H3zM16 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12"/>';
icons.speakerOff='<path d="M3 9h4l5-4v14l-5-4H3zM16 9l5 6m0-6-5 6"/>';
icons.stop='<rect x="6" y="6" width="12" height="12" rx="2"/>';
icons.sparkles='<path d="M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2zM20 2v4M18 4h4"/>';
const icon=n=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${icons[n]||icons.info}</svg>`;
const features={tasks:{name:'課題管理',icon:'book',color:'#5277bb'},gym:{name:'ジム管理',icon:'gym',color:'#555963'},timetable:{name:'時間割',icon:'school',color:'#8d70b5'},schedule:{name:'予定管理',icon:'calendar',color:'#c56a62'},shopping:{name:'買い物リスト',icon:'cart',color:'#539775'},wishes:{name:'欲しいものリスト',icon:'heart',color:'#c67a97'},shifts:{name:'バイト管理',icon:'work',color:'#b98b48'},notes:{name:'メモ',icon:'note',color:'#78838d'}};
features.alarms={name:'目覚まし',icon:'bell',color:'#d18b36'};
const featureKeys=['tasks','gym','timetable','schedule','shopping','alarms','shifts','notes'];
const defaultPeriods=[['08:50','10:20'],['10:30','12:00'],['13:10','14:40'],['14:50','16:20'],['16:30','18:00']];
// Weather is independent of the existing eight features and their data schema.
const WEATHER_KEY='my-life:weather-cache:v1';
const defaultWeather=()=>({enabled:true,name:'大分市',lat:33.2396,lon:131.6093});
function normalizeWeather(w){const base=defaultWeather();if(!w||typeof w!=='object')return base;const valid=typeof w.lat==='number'&&Number.isFinite(w.lat)&&Math.abs(w.lat)<=90&&typeof w.lon==='number'&&Number.isFinite(w.lon)&&Math.abs(w.lon)<=180;return {enabled:w.enabled!==false,name:valid&&typeof w.name==='string'&&w.name.trim()?w.name.trim().slice(0,80):base.name,lat:valid?w.lat:base.lat,lon:valid?w.lon:base.lon};}
function defaults(){return {schema:SCHEMA,tasks:[],gym:[],terms:[{id:'default',name:'時間割',from:'',to:''}],termId:'default',classes:[],periods:defaultPeriods.map(x=>[...x]),events:[],shifts:[],shopping:[],wishes:[],notes:[],alarms:[],settings:{theme:'light',order:[...featureKeys],hidden:[],weather:defaultWeather(),filters:['event','class','task','shift']}};}
function validData(raw){
 if(!raw||raw.schema!==SCHEMA||!['tasks','gym','terms','classes','periods','events','shifts','shopping','wishes','notes'].every(k=>Array.isArray(raw[k]))||!raw.settings||typeof raw.settings!=='object')throw Error('My Life の対応するバックアップ形式ではありません。');
 const d=defaults(), str=(v,max=20000)=>typeof v==='string'?v.slice(0,max):'', id=v=>str(v,150)||uid(), arr=a=>Array.isArray(a)?a:[], textRec=(r)=>r&&typeof r==='object'&&!Array.isArray(r);
 const map=(k,fn)=>raw[k].filter(textRec).map(fn).filter(Boolean);
 d.tasks=map('tasks',r=>str(r.title).trim()?{id:id(r.id),title:str(r.title,300),subject:str(r.subject,120),due:dateOK(r.due)?r.due:'',time:timeOK(r.time)?r.time:'',status:['todo','doing','done'].includes(r.status)?r.status:'todo',color:color(r.color),memo:str(r.memo)}:null);
 d.gym=[...new Set(raw.gym.filter(dateOK))];
 d.terms=map('terms',r=>str(r.name).trim()?{id:id(r.id),name:str(r.name,100),from:dateOK(r.from)?r.from:'',to:dateOK(r.to)?r.to:''}:null); if(!d.terms.length)d.terms=defaults().terms;
 d.termId=d.terms.some(t=>t.id===raw.termId)?raw.termId:d.terms[0].id;
 const periods=raw.periods.filter(p=>Array.isArray(p)&&timeOK(p[0])&&timeOK(p[1])&&p[0]<p[1]).slice(0,8);if(periods.length)d.periods=periods.map(p=>[p[0],p[1]]);
 d.classes=map('classes',r=>str(r.title).trim()&&d.terms.some(t=>t.id===r.term)&&Number.isInteger(r.day)&&r.day>=1&&r.day<=5&&Number.isInteger(r.period)&&r.period>=0&&r.period<d.periods.length?{id:id(r.id),term:r.term,day:r.day,period:r.period,title:str(r.title,200),room:str(r.room,100),teacher:str(r.teacher,100),color:color(r.color),memo:str(r.memo),skip:arr(r.skip).filter(dateOK)}:null);
 const series=(r,isShift)=>{if(!dateOK(r.date)||(!isShift&&!str(r.title).trim()))return null;const weekly=r.repeat==='weekly',weekdays=[...new Set(arr(r.weekdays).filter(x=>Number.isInteger(x)&&x>=0&&x<=6))];const exceptions={};if(r.exceptions&&typeof r.exceptions==='object')for(const [k,v] of Object.entries(r.exceptions)){if(!dateOK(k))continue;if(v===null){exceptions[k]=null;continue;}if(textRec(v))exceptions[k]={title:str(v.title,200),start:timeOK(v.start)?v.start:'',end:timeOK(v.end)?v.end:'',allDay:!isShift&&!!v.allDay,memo:str(v.memo)};}return {id:id(r.id),title:isShift?(str(r.title,200)||'アルバイト'):str(r.title,200),date:r.date,start:timeOK(r.start)?r.start:'',end:timeOK(r.end)?r.end:'',allDay:!isShift&&!!r.allDay,repeat:weekly?'weekly':'once',weekdays:weekdays.length?weekdays:[dt(r.date).getDay()],until:dateOK(r.until)?r.until:'',memo:str(r.memo),exceptions};};
 d.events=map('events',r=>series(r,false));d.shifts=map('shifts',r=>series(r,true));
 for(const k of ['shopping','wishes'])d[k]=map(k,r=>str(r.title).trim()?{id:id(r.id),title:str(r.title,300),done:!!r.done}:null);
 d.notes=map('notes',r=>str(r.title).trim()||str(r.body).trim()?{id:id(r.id),title:str(r.title,300),body:str(r.body),pinned:!!r.pinned,updated:str(r.updated,40)||new Date().toISOString()}:null);
 d.alarms=(Array.isArray(raw.alarms)?raw.alarms:[]).filter(r=>textRec(r)&&timeOK(r.time)).slice(0,100).map(r=>({id:id(r.id),time:r.time,title:str(r.title,100)||'起床'}));
 d.settings.theme=['light','dark','system'].includes(raw.settings.theme)?raw.settings.theme:'light';
 const oldOrder=arr(raw.settings.order),oldHidden=arr(raw.settings.hidden),oldLayout=oldOrder.includes('wishes')&&!oldOrder.includes('alarms');
 d.settings.order=[...new Set([...oldOrder.map(k=>k==='wishes'?'alarms':k).filter(k=>featureKeys.includes(k)),...featureKeys])]; d.settings.hidden=[...new Set(oldHidden.filter(k=>featureKeys.includes(k)))];if(oldLayout&&!(oldHidden.includes('shopping')&&oldHidden.includes('wishes')))d.settings.hidden=d.settings.hidden.filter(k=>k!=='shopping');
 d.settings.filters=Array.isArray(raw.settings.filters)?[...new Set(raw.settings.filters.filter(k=>['event','class','task','shift'].includes(k)))]:defaults().settings.filters;
 d.settings.weather=normalizeWeather(raw.settings.weather);
 return d;
}
let data,loadError='';try{const s=localStorage.getItem(KEY);data=s?validData(JSON.parse(s)):defaults();}catch(err){data=defaults();loadError='保存データを読み込めませんでした。上書きを防ぐため編集を停止しています。設定からバックアップを復元してください。';}
let toastTimer;function toast(s){const t=$('#toast');t.textContent=s;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2600);}
function commit(fn,success='保存しました'){if(loadError){toast(loadError);return false;}const old=data;try{data=JSON.parse(JSON.stringify(data));fn(data);localStorage.setItem(KEY,JSON.stringify(data));}catch(err){data=old;toast('保存できませんでした。空き容量やブラウザの設定をご確認ください。');return false;}render();if(success)toast(success);if(!syncBusy)syncQueue();return true;}
const UI={page:'home',cal:{},taskFilter:'open',search:'',noteSearch:'',update:null,updateText:'',reg:null,applying:false};
const getCal=k=>UI.cal[k]||(UI.cal[k]={month:month(today()),selected:today()});
function go(page){if(UI.page==='ai'&&page!=='ai')aiVoiceLeave();if(!['home','settings','search','ai','wishes',...featureKeys].includes(page))page='home';if(UI.page!==page){UI.page=page;window.scrollTo(0,0);}render();}
const btn=(label,act,cls='secondary',extra='')=>`<button type="button" class="${cls}" data-act="${act}" ${extra}>${label}</button>`;
const ib=(name,act,label,extra='')=>btn(icon(name),act,'icon-btn',`aria-label="${e(label)}" ${extra}`);
const top=(title,action='',isHome=false)=>`<header class="top ${isHome?'home':''}">${isHome?'':ib('left','go-home','ホームへ')}<h1>${e(title)}</h1>${action}</header>`;
const section=(title,right='')=>`<div class="section"><h2>${e(title)}</h2>${right}</div>`;
const card=(html,cls='')=>`<section class="card ${cls}">${html}</section>`;
const empty=(msg,ic='info')=>`<div class="empty">${icon(ic)}${e(msg)}</div>`;
const accent=c=>`style="--accent:${e(c)}"`;
const eventTypes={event:{name:'予定',color:features.schedule.color},class:{name:'授業',color:features.timetable.color},task:{name:'課題',color:features.tasks.color},shift:{name:'バイト',color:features.shifts.color}};
function occurrence(r,date){if(date<r.date)return null;if(r.repeat==='weekly'){if(r.until&&date>r.until||!r.weekdays.includes(dt(date).getDay()))return null;}else if(date!==r.date)return null;if(Object.prototype.hasOwnProperty.call(r.exceptions||{},date)){const x=r.exceptions[date];if(x===null)return null;return {...r,...x,occDate:date};}return {...r,occDate:date};}
function classesOn(date){return data.classes.filter(c=>{const t=data.terms.find(t=>t.id===c.term);return t&&((t.from||t.to)||t.id===data.termId)&&(!t.from||date>=t.from)&&(!t.to||date<=t.to)&&dt(date).getDay()===c.day&&!c.skip.includes(date);}).map(c=>({...c,start:data.periods[c.period]?.[0]||'',end:data.periods[c.period]?.[1]||''}));}
function allEvents(date,filters=Object.keys(eventTypes)){
 const a=[];if(filters.includes('event'))for(const r of data.events){const o=occurrence(r,date);if(o)a.push({...o,kind:'event',date});}
 if(filters.includes('shift'))for(const r of data.shifts){const o=occurrence(r,date);if(o)a.push({...o,kind:'shift',date});}
 if(filters.includes('class'))for(const c of classesOn(date))a.push({...c,kind:'class',date});
 if(filters.includes('task'))for(const t of data.tasks.filter(t=>t.due===date&&t.status!=='done'))a.push({...t,kind:'task',start:t.time,date,title:t.title});
 if(filters.includes('event'))a.push(...syncExternal(date));
 if(filters===data.settings.filters)a.push(...davExternal(date),...gdsExternal(date));
 return a.sort((a,b)=>(a.allDay?'':a.start||'').localeCompare(b.allDay?'':b.start||'')||a.title.localeCompare(b.title,'ja'));
}
function nextEvent(k){const now=new Date(),hm=`${pad(now.getHours())}:${pad(now.getMinutes())}`,d=dt(today());for(let i=0;i<366;i++){const s=ds(d);const match=allEvents(s,[k]).find(x=>i>0||!x.start||(x.end||x.start)>=hm||x.end&&x.end<x.start);if(match)return match;d.setDate(d.getDate()+1);}return null;}
function eventLine(a){const type=davType(a);return `<button type="button" class="event-line" style="width:100%;text-align:left" data-act="open-event" data-kind="${a.kind}" data-id="${e(a.id)}" data-date="${e(a.date)}"><span class="bar" ${accent(type.color)}></span><span class="event-time">${e(a.allDay?'終日':a.start||'時刻なし')}${a.end?`<br>${e(a.end)}`:''}</span><span class="grow"><span class="event-name">${e(a.title)}</span><br><span class="event-kind">${e(type.name)}${a.google?' ・ Google':''}${a.room?' ・ '+e(a.room):''}${a.repeat==='weekly'?' ・ 毎週':''}</span></span>${icon('right')}</button>`;}
// Schedule month view only: keep the original calendar for other modules.
function scheduleMonth(){
 const k='schedule',c=getCal(k),[y,m]=c.month.split('-').map(Number),first=new Date(y,m-1,1,12),offset=first.getDay(),last=new Date(y,m,0,12).getDate(),total=Math.ceil((last+offset)/7)*7,limit=6;
 let html=days.map(d=>`<span class="weekday">${d}</span>`).join('');
 for(let n=0;n<total;n++){
  const d=new Date(y,m-1,n-offset+1,12),s=ds(d),found=allEvents(s,data.settings.filters),more=Math.max(0,found.length-limit),outside=month(s)!==c.month;
  const label=a=>[a.allDay?'終日':a.start||'',a.title].filter(Boolean).join(' ');
  const bars=found.slice(0,limit).map(a=>`<span class="month-event" ${accent(davType(a).color)} title="${e(label(a))}">${!a.allDay&&a.start?`<span class="month-time">${e(a.start.replace(/^0/,''))}</span>`:''}<span class="month-title">${e(a.title)}</span></span>`).join('');
  html+=`<button type="button" class="day schedule-day ${outside?'outside':''} ${c.selected===s?'selected':''} ${s===today()?'today':''} ${d.getDay()===0?'sunday':d.getDay()===6?'saturday':''}" data-act="cal-day" data-cal="schedule" data-date="${s}" aria-label="${e(shortDate(s)+' '+found.length+'件 '+found.map(label).join('、'))}" aria-pressed="${c.selected===s}"><span class="schedule-day-head"><span class="day-num">${d.getDate()}</span>${more?`<span class="month-more">+${more}</span>`:''}</span><span class="month-events">${bars}</span></button>`;
 }
 return card(`<div class="calendar-head">${ib('left','cal-prev','前月',`data-cal="${k}"`)}<strong>${y}年${m}月</strong>${ib('right','cal-next','翌月',`data-cal="${k}"`)}</div><div class="calendar schedule-grid">${html}</div><div class="row between schedule-footer"><span class="muted">${e(shortDate(c.selected))}</span>${btn('今日','cal-today','text-btn',`data-cal="${k}"`)}</div>`, 'schedule-calendar');
}
function calendar(k){if(k==='schedule')return scheduleMonth();const c=getCal(k),[y,m]=c.month.split('-').map(Number),first=new Date(y,m-1,1,12),offset=first.getDay(),last=new Date(y,m,0,12).getDate(),total=Math.ceil((last+offset)/7)*7;let html=days.map(d=>`<span class="weekday">${d}</span>`).join('');for(let n=0;n<total;n++){const day=n-offset+1;if(day<1||day>last){html+='<span class="day blank"></span>';continue;}const s=`${y}-${pad(m)}-${pad(day)}`,sel=c.selected===s,now=s===today();let marker='',hit=false;
 if(k==='tasks'){const found=data.tasks.filter(t=>t.due===s&&t.status!=='done');marker=found.slice(0,3).map(t=>`<i class="dot" ${accent(color(t.color))}></i>`).join('')+(found.length>3?'<span class="day-overflow">+</span>':'');}
 if(k==='schedule'){const found=allEvents(s,data.settings.filters);marker=[...new Set(found.map(a=>a.kind))].map(t=>`<i class="dot" ${accent(eventTypes[t].color)}></i>`).join('');}
 if(k==='gym')hit=data.gym.includes(s);
 if(k==='shifts'){const found=allEvents(s,['shift']);hit=found.length>0;marker=hit?`<span class="shift-time">${e(found[0].start||'勤務')}${found.length>1?'+':''}</span>`:'';}
 html+=`<button type="button" class="day ${k==='gym'?'gym':k==='tasks'?'assignment':k==='shifts'?'shift':''} ${hit?'hit':''} ${sel?'selected':''} ${now?'today':''}" data-act="cal-day" data-cal="${k}" data-date="${s}" aria-label="${e(shortDate(s)+(hit?' 記録あり':''))}" ${k==='gym'?`aria-pressed="${hit}"`:''}><span class="day-num">${day}</span>${k==='tasks'||k==='schedule'?`<span class="dots">${marker}</span>`:marker}</button>`;}
 return card(`<div class="calendar-head">${ib('left','cal-prev','前月',`data-cal="${k}"`)}<strong>${y}年${m}月</strong>${ib('right','cal-next','翌月',`data-cal="${k}"`)}</div><div class="calendar">${html}</div><div class="row between" style="margin-top:8px"><span class="muted">${e(shortDate(c.selected))}</span>${btn('今日','cal-today','text-btn',`data-cal="${k}"`)}</div>`);}
function home(){const s=today(),events=allEvents(s,data.settings.filters),cls=nextEvent('class'),shift=nextEvent('shift');const subtitles={tasks:`未提出 ${data.tasks.filter(t=>t.status!=='done').length}件`,gym:`今月の利用 ${data.gym.filter(d=>month(d)===month(s)).length}回`,timetable:cls?`${cls.date===s?'次：':shortDate(cls.date)+' '}${cls.title}`:'時間割を確認',schedule:`今日の予定 ${events.length}件`,shopping:`買い物 ${data.shopping.filter(t=>!t.done).length}件・欲しいもの ${data.wishes.filter(t=>!t.done).length}件`,alarms:'iPhoneの時計を開く',wishes:`登録済み ${data.wishes.filter(t=>!t.done).length}件`,shifts:shift?`${shift.date===s?'今日':shortDate(shift.date)} ${shift.start}〜`:'シフトを確認',notes:`保存済み ${data.notes.length}件`};
 return homeHeader(s)+updateBanner()+card(`<div class="row between"><h2>今日の予定</h2>${btn('予定を開く '+icon('right'),'go-schedule','text-btn')}</div>${events.length?events.map(eventLine).join(''):empty('今日の予定はありません','calendar')}`)+`<div class="tile-grid">${data.settings.order.filter(k=>!data.settings.hidden.includes(k)).map(k=>{const f=features[k];return `<button class="tile" data-act="${k==='alarms'?'clock-open':'go-'+k}" ${accent(f.color)}><span class="tile-icon">${icon(f.icon)}</span><span class="tile-title">${k==='shopping'?'買い物・欲しいもの':f.name}</span><span class="tile-sub clamp">${e(subtitles[k])}</span></button>`;}).join('')}</div>`;}
function taskRow(t){const n=t.due?diffDays(t.due,today()):null,status=t.status==='done'?'提出済み':t.status==='doing'?'作業中':'未着手';const due=n===null?'期限なし':n<0?`${-n}日超過`:n===0?'今日まで':n===1?'明日まで':`残り${n}日`;return `<div class="item-row"><input class="check" type="checkbox" aria-label="${e(t.title)} 提出済み" data-change="task-check" data-id="${e(t.id)}" ${t.status==='done'?'checked':''}><span class="color-dot" ${accent(color(t.color))}></span><button class="grow" style="text-align:left;padding:4px 0" data-act="edit-task" data-id="${e(t.id)}"><div class="strong wrap ${t.status==='done'?'done':''}">${e(t.title)}</div><div class="muted">${e([t.subject,t.due?shortDate(t.due)+(t.time?' '+t.time:''):'期限なし',status].filter(Boolean).join(' ・ '))}</div></button><span class="small" style="color:${t.status!=='done'&&n!==null&&n<=1?'var(--danger)':'var(--muted)'};white-space:nowrap">${e(t.status==='done'?'提出済':due)}</span></div>`;}
function tasks(){const c=getCal('tasks'),a=data.tasks,open=a.filter(t=>t.status!=='done').length,doing=a.filter(t=>t.status==='doing').length,done=a.length-open;let rows=a.filter(t=>UI.taskFilter==='all'||UI.taskFilter==='open'&&t.status!=='done'||UI.taskFilter==='done'&&t.status==='done'||UI.taskFilter==='day'&&t.due===c.selected).sort((a,b)=>(a.status==='done')-(b.status==='done')||(a.due||'9999').localeCompare(b.due||'9999')||a.time.localeCompare(b.time));return top('課題管理',ib('plus','add-task','課題を追加'))+`<div class="stat-grid">${[[open,'未提出','#5277bb'],[doing,'うち作業中','#b98b48'],[done,'提出済み','#539775']].map(([n,l,col])=>`<div class="stat"><b style="color:${col}">${n}</b><span>${l}</span></div>`).join('')}</div>`+calendar('tasks')+`<div class="pill-row">${[['open','未提出'],['all','すべて'],['done','提出済み'],['day',shortDate(c.selected)]].map(([k,l])=>btn(e(l),'task-filter','pill '+(UI.taskFilter===k?'active':''),`data-filter="${k}"`)).join('')}</div>`+card(rows.length?rows.map(taskRow).join(''):empty('課題はありません','book'))+btn(icon('plus')+' 課題を追加','add-task','primary wide');}
function gym(){const c=getCal('gym'),n=data.gym.filter(d=>month(d)===c.month).length,hit=data.gym.includes(today());return top('ジム管理')+card(`<div class="stat-large"><p class="muted">${Number(c.month.slice(5))}月の利用回数</p><b>${n}</b> 回</div>`)+calendar('gym')+btn(hit?'今日の利用記録を取り消す':icon('check')+' 今日ジムに行った','gym-today','primary wide')+`<p class="muted" style="text-align:center;margin-top:12px">日付をタップして利用記録を追加・取り消しできます。</p>`;}
function timetable(){const term=data.terms.find(t=>t.id===data.termId),next=nextEvent('class');let table='<span></span>'+days.slice(1,6).map(x=>`<div class="tt-label"><b>${x}</b></div>`).join('');for(let p=0;p<data.periods.length;p++){table+=`<div class="tt-label"><b>${p+1}限</b><span>${data.periods[p][0]}</span><span>${data.periods[p][1]}</span></div>`;for(let day=1;day<=5;day++){const c=data.classes.find(c=>c.term===data.termId&&c.day===day&&c.period===p);table+=`<button class="tt-cell ${c?'filled':''}" ${c?accent(color(c.color)):''} data-act="class-cell" data-day="${day}" data-period="${p}" ${c?`data-id="${e(c.id)}"`:''} aria-label="${days[day]}曜 ${p+1}限 ${e(c?.title||'空き')}" >${c?`<b>${e(c.title)}</b><span>${e(c.room)}</span>`:icon('plus')}</button>`;}}
 return top('時間割',ib('settings','tt-settings','時間割設定'))+`<div class="row" style="margin-bottom:12px"><select class="entry grow" aria-label="学期" data-change="term">${data.terms.map(t=>`<option value="${e(t.id)}" ${t.id===data.termId?'selected':''}>${e(t.name)}</option>`).join('')}</select>${btn(icon('plus'),'add-term','secondary','aria-label="学期を追加"')}</div>`+card(`<div class="tt">${table}</div>`)+`<p class="muted" style="margin:0 0 14px">${term.from||term.to?e((term.from||'開始日未設定')+' 〜 '+(term.to||'終了日未設定')):'日付の設定がない学期は選択中のみ予定に反映します。'}<br>マスをタップして授業を登録・編集できます。</p>`+card(`<p class="muted">次の授業</p>${next?`<h2 style="margin-top:6px">${e(next.title)}</h2><p class="muted">${e(shortDate(next.date)+' ・ '+(next.period+1)+'限 ・ '+next.start+'〜'+next.end+(next.room?' ・ '+next.room:''))}</p>`:empty('登録された授業がありません','school')}`);}
function schedule(){const c=getCal('schedule'),rows=allEvents(c.selected,data.settings.filters);return top('予定管理',ib('plus','add-event','予定を追加'))+calendar('schedule')+`<div class="pill-row">${Object.entries(eventTypes).map(([k,v])=>btn(v.name,'schedule-filter','pill filter '+(data.settings.filters.includes(k)?'active':''),`data-filter="${k}" ${accent(v.color)} aria-pressed="${data.settings.filters.includes(k)}"`)).join('')}</div>`+gdsScheduleControls()+davScheduleControls()+section(shortDate(c.selected)+'の予定',btn(icon('plus')+' 追加','add-event','text-btn'))+card(rows.length?rows.map(eventLine).join(''):empty('表示する予定はありません','calendar'))+(data.events.some(r=>r.repeat==='weekly')?section('繰り返し予定')+card(data.events.filter(r=>r.repeat==='weekly').map(r=>`<button class="press-row" data-act="edit-series" data-kind="event" data-id="${e(r.id)}">${icon('repeat')}<span class="grow"><span class="strong wrap">${e(r.title)}</span><br><span class="muted">毎週 ${e(r.weekdays.slice().sort().map(d=>days[d]).join('・'))}曜日</span></span>${icon('right')}</button>`).join('')):'');}
function shifts(){const c=getCal('shifts'),next=nextEvent('shift'),rows=allEvents(c.selected,['shift']),rules=data.shifts.filter(r=>r.repeat==='weekly');return top('バイト管理',ib('plus','add-shift','シフトを追加'))+card(`<p class="muted">次のバイト</p>${next?`<h2 style="margin-top:5px">${e(shortDate(next.date))}</h2><h2 style="color:#b98b48;margin-top:4px;font-size:21px">${e(next.start)} 〜 ${e(next.end)}</h2>`:empty('シフトが登録されていません','work')}`)+calendar('shifts')+section(shortDate(c.selected),btn(icon('plus')+' 追加','add-shift','text-btn'))+card(rows.length?rows.map(eventLine).join(''):empty('バイトの予定なし','clock'))+section('繰り返しシフト')+card(rules.length?rules.map(r=>`<button class="press-row" data-act="edit-series" data-kind="shift" data-id="${e(r.id)}">${icon('repeat')}<span class="grow"><span class="strong">毎週 ${e(r.weekdays.slice().sort().map(d=>days[d]).join('・'))}曜日</span><br><span class="muted">${e(r.start+'〜'+r.end+(r.until?' ・ '+r.until+'まで':''))}</span></span>${icon('right')}</button>`).join(''):empty('「＋」から毎週のシフトを登録できます','repeat'));}
function listPage(k){const f=features[k],a=data[k],open=a.filter(x=>!x.done).length;return top('買い物・欲しいもの')+`<div class="alarm-tabs" role="group" aria-label="リスト切り替え">${btn('買い物','go-shopping',k==='shopping'?'primary':'secondary',`aria-pressed="${k==='shopping'}"`)}${btn('欲しいもの','go-wishes',k==='wishes'?'primary':'secondary',`aria-pressed="${k==='wishes'}"`)}</div><form class="inline-add" data-inline="${k}"><input class="entry" name="title" aria-label="項目名" maxlength="300" placeholder="${k==='shopping'?'買うもの':'欲しいもの'}を追加" required><button class="primary" type="submit">${icon('plus')} 追加</button></form>`+section(`残り ${open}件`,a.some(x=>x.done)?btn('完了分を削除','clear-done','text-btn',`data-list="${k}"`):'')+card(a.length?a.map(x=>`<div class="item-row"><input class="check" type="checkbox" aria-label="${e(x.title)} 完了" data-change="list-check" data-list="${k}" data-id="${e(x.id)}" ${x.done?'checked':''}><span class="grow wrap ${x.done?'done':''}">${e(x.title)}</span>${ib('dots','edit-list','項目を編集',`data-list="${k}" data-id="${e(x.id)}"`)}</div>`).join(''):empty('まだ項目がありません',f.icon));}
function notes(){let q=UI.noteSearch.trim().toLowerCase(),a=data.notes.filter(n=>`${n.title}\n${n.body}`.toLowerCase().includes(q)).sort((a,b)=>b.updated.localeCompare(a.updated));const note=n=>`<button class="note" data-act="edit-note" data-id="${e(n.id)}"><span class="strong wrap">${n.pinned?icon('pin')+' ':''}${e(n.title||'無題')}</span><span class="note-preview">${e(n.body||'本文なし')}</span><span class="muted">${e(n.updated.slice(0,10))}</span></button>`;return top('メモ',ib('plus','add-note','メモを追加'))+`<input class="entry" style="background:var(--surface)" id="note-search" type="search" placeholder="メモを検索" aria-label="メモを検索" value="${e(UI.noteSearch)}">`+`<div id="note-results">${a.some(n=>n.pinned)?section('固定したメモ')+`<div class="note-grid">${a.filter(n=>n.pinned).map(note).join('')}</div>`:''}${section('すべてのメモ')}${a.some(n=>!n.pinned)?`<div class="note-grid">${a.filter(n=>!n.pinned).map(note).join('')}</div>`:card(empty(q?'一致するメモはありません':'まだメモがありません','note'))}</div>`;}
function searchPage(){let q=UI.search.trim().toLowerCase();const groups=[['tasks',data.tasks,'edit-task'],['timetable',data.classes,'edit-class'],['schedule',data.events,'edit-series'],['shifts',data.shifts,'edit-series'],['shopping',data.shopping,'edit-list'],['wishes',data.wishes,'edit-list'],['notes',data.notes,'edit-note']];let results='';if(q)for(const [k,items,act] of groups){const found=items.filter(x=>[x.title,x.subject,x.memo,x.body,x.room,x.teacher,x.start,x.end,x.date,x.due].filter(Boolean).join(' ').toLowerCase().includes(q));if(found.length)results+=section(features[k].name)+card(found.map(x=>`<button class="press-row" data-act="${act}" data-id="${e(x.id)}" data-list="${k}" data-kind="${k==='shifts'?'shift':'event'}">${icon(features[k].icon)}<span class="grow wrap">${e(x.title||'無題')}</span>${icon('right')}</button>`).join(''));}return top('検索')+`<input class="entry" style="background:var(--surface)" id="global-search" type="search" aria-label="全体を検索" placeholder="課題・予定・メモなどを検索" value="${e(UI.search)}"><div id="search-results">${results||card(empty(q?'一致する項目はありません':'キーワードを入力してください','search'))}</div>`;}
function settingRow(ic,label,act,val=''){return `<button class="press-row" data-act="${act}">${icon(ic)}<span class="grow">${e(label)}</span>${val?`<span class="settings-value">${e(val)}</span>`:''}${icon('right')}</button>`;}
function updateBanner(){return UI.update?`<div class="banner"><div class="row">${icon('download')}<div class="grow"><b>アップデートがあります</b><p class="muted">${e(VERSION)} → ${e(UI.update.version||'新バージョン')}</p></div>${btn('確認','show-update','secondary')}</div></div>`:'';}
function settings(){return top('設定')+updateBanner()+section('外観')+card(settingRow('sun','テーマ','theme',({light:'ライト',dark:'ダーク',system:'端末に合わせる'})[data.settings.theme])+settingRow('grid','ホーム画面の編集','home-settings'))+section('天気予報')+card(settingRow('sun','ホーム画面の天気','weather-settings',data.settings.weather.enabled?'表示':'非表示')+settingRow('pin','表示する地域','weather-region',data.settings.weather.name))+section('カレンダー連携')+card(settingRow('calendar','Googleカレンダー連携','sync-open',syncMessage)+settingRow('calendar','GDSカレンダー連携','gds-manage',gdsState.rows.length+'件')+settingRow('calendar','外部カレンダー（CalDAV）','dav-manage',davAccounts.length+'件'))+section('目覚まし')+card(settingRow('bell','時計の開き方','clock-open-settings',clockOpenMode==='shortcut'?'ショートカット':'直接開く')+settingRow('clock','従来のアラーム連携・控え','go-alarms'))+section('データ管理')+card(settingRow('download','バックアップを保存','export')+settingRow('upload','バックアップから復元','import'))+`<p class="muted">データはこの端末内に保存されます。機種変更やサイトデータ削除の前にバックアップを保存してください。</p>`+section('アプリ情報')+card(settingRow('refresh','アップデートを確認','check-update',UI.updateText)+settingRow('info','アップデート履歴','history')+settingRow('home','iPhoneへの追加方法','install-help'))+`<div class="version"><b>My Life</b><p class="muted">Version ${VERSION}</p></div>`;}
function applyTheme(){const dark=data.settings.theme==='dark'||data.settings.theme==='system'&&matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.dataset.theme=dark?'dark':'light';document.querySelector('meta[name="theme-color"]').content=dark?'#15161a':'#f4f5f8';}
function render(){const prior=UI.page==='ai'?$('.ai-thread'):null;const scroll=prior?{id:prior.dataset.chat,count:prior.dataset.count,top:prior.scrollTop,atEnd:prior.scrollHeight-prior.clientHeight-prior.scrollTop<45}:null;app.classList.toggle('ai-active',UI.page==='ai');applyTheme();const views={home,tasks,gym,timetable,schedule,shifts,shopping:()=>listPage('shopping'),wishes:()=>listPage('wishes'),alarms:alarmPage,notes,settings,search:searchPage,ai:aiPage};app.innerHTML=(loadError?`<div class="banner warning">${e(loadError)}</div>`:'')+(views[UI.page]||home)();nav.innerHTML=`<div class="nav-inner">${[['home','home','ホーム'],['schedule','calendar','予定'],['quick','plus','追加'],['ai','sparkles','AI'],['settings','settings','設定']].map(([p,ic,l])=>`<button class="nav-btn ${UI.page===p?'active':''}" data-act="${p==='quick'?'quick':'go-'+p}" ${UI.page===p?'aria-current="page"':''}>${p==='quick'?`<span class="nav-plus">${icon(ic)}</span>`:icon(ic)}<span>${l}</span></button>`).join('')}</div>`;if(UI.page==='ai'){const thread=$('.ai-thread');if(thread)thread.scrollTop=scroll&&scroll.id===thread.dataset.chat&&scroll.count===thread.dataset.count&&!scroll.atEnd?scroll.top:thread.scrollHeight;}davQueue();}
// All editors use the same native dialog; form data is escaped before display.
const field=(label,name,val='',type='text',extra='')=>`<div class="field"><label for="f-${name}">${e(label)}</label><input class="entry" id="f-${name}" name="${name}" type="${type}" value="${e(val)}" ${extra}></div>`;
const area=(label,name,val='',extra='')=>`<div class="field"><label for="f-${name}">${e(label)}</label><textarea class="entry" id="f-${name}" name="${name}" ${extra}>${e(val)}</textarea></div>`;
const select=(label,name,options,val)=>`<div class="field"><label for="f-${name}">${e(label)}</label><select class="entry" id="f-${name}" name="${name}">${options.map(([v,l])=>`<option value="${e(v)}" ${String(v)===String(val)?'selected':''}>${e(l)}</option>`).join('')}</select></div>`;
const checkField=(label,name,value)=>`<label class="row" style="margin:10px 0 14px"><input type="checkbox" class="check" name="${name}" ${value?'checked':''}>${e(label)}</label>`;
const colorNames=['ブルー','パープル','グリーン','レッド','ゴールド','ピンク','グレー','水色'];
const colorField=v=>select('色','color',colors.map((c,i)=>[c,colorNames[i]]),v);
let onSubmit=null,modalExtra={};
function openModal(title,body,handler=null,opts={}){if(UI.page==='ai')aiVoiceLeave();if(modal.open)modal.close();$('#modal-title').textContent=title;$('#modal-body').innerHTML=body;$('#modal-actions').innerHTML=(handler?`<button type="button" class="secondary" data-close>キャンセル</button><button type="submit" class="primary">${e(opts.save||'保存')}</button>`:`<button type="button" class="secondary" data-close>閉じる</button>`)+(opts.remove?`<button type="button" class="danger" data-act="modal-remove">${icon('trash')} ${e(opts.removeLabel||'削除')}</button>`:'');onSubmit=handler;modalExtra=opts;modal.showModal();}
function closeModal(){if(modal.open)modal.close();onSubmit=null;modalExtra={};}
function removeRec(k,id,label='この項目'){if(confirm(`${label}を削除しますか？`)){if(commit(d=>{d[k]=d[k].filter(x=>x.id!==id);},'削除しました'))closeModal();}}
function editTask(id){const r=data.tasks.find(x=>x.id===id),c=getCal('tasks');const x=r||{title:'',subject:'',due:UI.page==='tasks'?c.selected:today(),time:'',status:'todo',color:colors[0],memo:''};openModal(r?'課題を編集':'課題を追加',field('課題名','title',x.title,'text','required maxlength="300"')+field('科目名（任意）','subject',x.subject,'text','maxlength="120" list="subjects"')+`<datalist id="subjects">${[...new Set([...data.tasks.map(t=>t.subject),...data.classes.map(t=>t.title)].filter(Boolean))].map(t=>`<option value="${e(t)}"></option>`).join('')}</datalist>`+`<div class="two">${field('提出期限','due',x.due,'date')}${field('時刻（任意）','time',x.time,'time')}</div>`+select('状態','status',[['todo','未着手'],['doing','作業中'],['done','提出済み']],x.status)+colorField(x.color)+area('メモ（任意）','memo',x.memo,'maxlength="20000"'),f=>{const title=f.get('title').trim();if(!title)return toast('課題名を入力してください。');const item={id:r?.id||uid(),title,subject:f.get('subject').trim(),due:f.get('due'),time:f.get('time'),status:f.get('status'),color:color(f.get('color')),memo:f.get('memo')};if(item.time&&!item.due)return toast('時刻を指定する場合は提出期限も設定してください。');if(commit(d=>{d.tasks=r?d.tasks.map(t=>t.id===r.id?item:t):[...d.tasks,item];}))closeModal();},{remove:r?()=>removeRec('tasks',r.id,'課題'):null});}
function editClass(id,day,period){const r=data.classes.find(x=>x.id===id);const x=r||{day,period,title:'',room:'',teacher:'',memo:'',color:colors[1],skip:[]};openModal(`${days[x.day]}曜日 ${x.period+1}限`,field('科目名','title',x.title,'text','required maxlength="200"')+field('教室（任意）','room',x.room,'text','maxlength="100"')+field('担当教員（任意）','teacher',x.teacher,'text','maxlength="100"')+colorField(x.color)+area('メモ（任意）','memo',x.memo)+ (r&&r.skip.length?`<div class="field"><span class="field-label">休講日</span>${r.skip.slice().sort().map(s=>`<div class="row between"><span>${e(shortDate(s))}</span>${btn('取り消し','restore-class','text-btn',`data-id="${e(r.id)}" data-date="${s}"`)}</div>`).join('')}</div>`:''),f=>{const title=f.get('title').trim();if(!title)return toast('科目名を入力してください。');const item={...x,id:r?.id||uid(),term:r?.term||data.termId,title,room:f.get('room').trim(),teacher:f.get('teacher').trim(),color:color(f.get('color')),memo:f.get('memo')};if(commit(d=>{d.classes=r?d.classes.map(c=>c.id===r.id?item:c):[...d.classes,item];}))closeModal();},{remove:r?()=>removeRec('classes',r.id,'授業'):null});}
function editTerm(id){const r=data.terms.find(t=>t.id===id),x=r||{name:'',from:'',to:''};openModal(r?'学期を編集':'学期を追加',field('学期名','name',x.name,'text','required maxlength="100" placeholder="例：2027年度 前期"')+field('開始日（任意）','from',x.from,'date')+field('終了日（任意）','to',x.to,'date')+`<p class="muted">学期の日付を設定すると、その期間だけ授業が予定管理に表示されます。</p>`,f=>{const name=f.get('name').trim(),from=f.get('from'),to=f.get('to');if(!name||from&&to&&from>to)return toast('学期名と日付をご確認ください。');const item={id:r?.id||uid(),name,from,to};if(commit(d=>{d.terms=r?d.terms.map(t=>t.id===r.id?item:t):[...d.terms,item];d.termId=item.id;}))closeModal();},{remove:r&&data.terms.length>1?()=>{if(confirm('学期とその授業を削除しますか？')){if(commit(d=>{d.terms=d.terms.filter(t=>t.id!==r.id);d.classes=d.classes.filter(c=>c.term!==r.id);d.termId=d.terms[0].id;}))closeModal();}}:null});}
function ttSettings(){openModal('時間割の設定',`<div class="field"><span class="field-label">学期</span>${btn('現在の学期を編集','edit-term','secondary wide',`data-id="${e(data.termId)}"`)}</div>${select('時限数','count',Array.from({length:8},(_,i)=>[i+1,`${i+1}限まで`]),data.periods.length)}<div id="period-fields">${periodFields(data.periods.length,data.periods)}</div><p class="muted">時間は例として設定しています。実際の大学の授業時間に変更してください。</p>`,f=>{const n=Number(f.get('count')),periods=Array.from({length:n},(_,i)=>[f.get('start'+i),f.get('end'+i)]);if(periods.some(p=>!timeOK(p[0])||!timeOK(p[1])||p[0]>=p[1]))return toast('各時限の開始・終了時刻をご確認ください。');if(data.classes.some(c=>c.period>=n)&&!confirm('削減した時限に登録されている授業を削除しますか？'))return;if(commit(d=>{d.periods=periods;d.classes=d.classes.filter(c=>c.period<n);}))closeModal();});}
function periodFields(n,values){return Array.from({length:n},(_,i)=>`<div class="field-label" style="margin-bottom:6px">${i+1}限</div><div class="two">${field('開始','start'+i,values[i]?.[0]||'','time','required')}${field('終了','end'+i,values[i]?.[1]||'','time','required')}</div>`).join('');}
function seriesEditor(kind,id,date){const k=kind==='shift'?'shifts':'events',isShift=kind==='shift',r=data[k].find(x=>x.id===id),s=date||(UI.page===(isShift?'shifts':'schedule')?getCal(isShift?'shifts':'schedule').selected:today());const x=r||{title:isShift?'アルバイト':'',date:s,start:isShift?'18:00':'',end:isShift?'22:00':'',allDay:false,repeat:'once',weekdays:[dt(s).getDay()],until:'',memo:'',exceptions:{}};let body=(!isShift?field('予定名','title',x.title,'text','required maxlength="200"'):'')+select('繰り返し','repeat',[['once','指定した日だけ'],['weekly','毎週繰り返す']],x.repeat)+field('日付（毎週の場合は開始日）','date',x.date,'date','required')+`<div id="weekly-fields" ${x.repeat==='weekly'?'':'hidden'}><div class="field"><span class="field-label">曜日（複数選択可）</span><div class="day-picker">${days.map((d,i)=>`<label class="day-choice"><input type="checkbox" name="weekdays" value="${i}" ${x.weekdays.includes(i)?'checked':''} aria-label="${d}曜日">${d}</label>`).join('')}</div></div>${field('繰り返し終了日（任意）','until',x.until,'date')}</div>`+(!isShift?checkField('終日予定','allDay',x.allDay):'')+`<div id="time-fields" ${x.allDay?'hidden':''}><div class="two">${field('開始時間','start',x.start,'time')}${field('終了時間','end',x.end,'time')}</div></div>`+(!isShift?area('メモ（任意）','memo',x.memo):'')+ (r&&Object.keys(r.exceptions||{}).length?`<div class="field"><span class="field-label">個別の変更・休み</span>${Object.entries(r.exceptions).sort(([a],[b])=>a.localeCompare(b)).map(([day,value])=>`<div class="row between"><span class="small">${e(shortDate(day))} ・ ${value===null?'休み':e(value.allDay?'終日':(value.start||'時刻なし')+(value.end?'〜'+value.end:''))}</span>${btn('元に戻す','restore-series-date','text-btn',`data-kind="${kind}" data-id="${e(r.id)}" data-date="${day}"`)}</div>`).join('')}<small>日付や曜日を変更すると、対象外になった個別変更は表示されません。</small></div>`:'');
 openModal(r?(isShift?'シフト設定を編集':'予定を編集'):(isShift?'シフトを追加':'予定を追加'),body,f=>{const title=isShift?'アルバイト':f.get('title').trim(),date=f.get('date'),repeat=f.get('repeat'),weekly=repeat==='weekly',weekdays=f.getAll('weekdays').map(Number),until=weekly?f.get('until'):'',allDay=!isShift&&f.has('allDay'),start=allDay?'':f.get('start'),end=allDay?'':f.get('end');if(!title||!dateOK(date))return toast('名前と日付を入力してください。');if(weekly&&!weekdays.length)return toast('曜日を1つ以上選択してください。');if(until&&until<date)return toast('終了日は開始日以降にしてください。');if(isShift&&(!start||!end))return toast('開始・終了時間を入力してください。');if(!allDay&&end&&!start)return toast('開始時間を入力してください。');if(start&&end&&start===end)return toast('開始と終了は異なる時刻にしてください。');const item={id:r?.id||uid(),title,date,repeat,weekdays:weekly?weekdays:[dt(date).getDay()],until,allDay,start,end,memo:isShift?'':f.get('memo'),exceptions:r?.exceptions||{}};if(repeat==='once')item.exceptions={};if(commit(d=>{d[k]=r?d[k].map(t=>t.id===r.id?item:t):[...d[k],item];}))closeModal();},{remove:r?()=>removeRec(k,r.id,isShift?'シフト（繰り返しを含む）':'予定（繰り返しを含む）'):null});}
function editOccurrence(kind,id,date){const k=kind==='shift'?'shifts':'events',isShift=kind==='shift',r=data[k].find(x=>x.id===id);if(!r)return;if(r.repeat!=='weekly')return seriesEditor(kind,id,date);const x=occurrence(r,date);if(!x)return;openModal(`${shortDate(date)} ${isShift?'のシフト':'の予定'}`,(!isShift?field('予定名','title',x.title,'text','required maxlength="200"'):'')+(!isShift?checkField('終日予定','allDay',x.allDay):'')+`<div id="time-fields" ${x.allDay?'hidden':''}><div class="two">${field('開始時間','start',x.start,'time')}${field('終了時間','end',x.end,'time')}</div></div>`+(!isShift?area('メモ（任意）','memo',x.memo):'')+`<p class="muted">この日だけ変更します。毎週の設定はそのままです。</p><div class="stack">${btn('この日だけ休み・削除','skip-occurrence','secondary wide',`data-kind="${kind}" data-id="${e(id)}" data-date="${date}"`)}${btn('毎週の設定を編集','edit-series','secondary wide',`data-kind="${kind}" data-id="${e(id)}"`)}${Object.prototype.hasOwnProperty.call(r.exceptions,date)?btn('この日の変更を取り消す','restore-occurrence','secondary wide',`data-kind="${kind}" data-id="${e(id)}" data-date="${date}"`):''}</div>`,f=>{const title=isShift?'アルバイト':f.get('title').trim(),allDay=!isShift&&f.has('allDay'),start=allDay?'':f.get('start'),end=allDay?'':f.get('end');if(!title||isShift&&(!start||!end)||end&&!start||start&&end&&start===end)return toast('名前・開始終了時間をご確認ください。');if(commit(d=>{d[k].find(t=>t.id===id).exceptions[date]={title,start,end,allDay,memo:isShift?'':f.get('memo')};}))closeModal();});}
function editList(k,id){if(!['shopping','wishes'].includes(k))return;const r=data[k].find(x=>x.id===id);if(!r)return;const idx=data[k].findIndex(x=>x.id===id);openModal('項目を編集',field('項目名','title',r.title,'text','required maxlength="300"')+checkField('購入済み・完了','done',r.done)+`<div class="two">${btn(icon('up')+' 上へ','move-item','secondary',`data-list="${k}" data-id="${e(id)}" data-dir="-1" ${idx===0?'disabled':''}`)}${btn(icon('down')+' 下へ','move-item','secondary',`data-list="${k}" data-id="${e(id)}" data-dir="1" ${idx===data[k].length-1?'disabled':''}`)}</div>`,f=>{const title=f.get('title').trim();if(!title)return toast('項目名を入力してください。');if(commit(d=>{Object.assign(d[k].find(x=>x.id===id),{title,done:f.has('done')});}))closeModal();},{remove:()=>removeRec(k,id,'項目')});}
function addList(k){openModal(features[k].name+'に追加',field('項目名','title','','text','required maxlength="300"'),f=>{const title=f.get('title').trim();if(!title)return toast('項目名を入力してください。');if(commit(d=>{d[k].push({id:uid(),title,done:false});}))closeModal();});}
function editNote(id){const r=data.notes.find(n=>n.id===id),x=r||{title:'',body:'',pinned:false};openModal(r?'メモを編集':'メモを追加',field('タイトル','title',x.title,'text','maxlength="300"')+area('本文','body',x.body,'rows="8" maxlength="20000" placeholder="自由に記入できます"')+checkField('上部に固定する','pinned',x.pinned),f=>{const title=f.get('title').trim(),body=f.get('body');if(!title&&!body.trim())return toast('タイトルまたは本文を入力してください。');const item={id:r?.id||uid(),title,body,pinned:f.has('pinned'),updated:new Date().toISOString()};if(commit(d=>{d.notes=r?d.notes.map(n=>n.id===r.id?item:n):[...d.notes,item];}))closeModal();},{remove:r?()=>removeRec('notes',r.id,'メモ'):null});}
function homeSettings(){openModal('ホーム画面の編集',`<p class="muted" style="margin-bottom:10px">上下のボタンで並び替え、チェックで表示を切り替えます。変更はその場で保存されます。</p>`+data.settings.order.map((k,i)=>`<div class="item-row"><input class="check" type="checkbox" data-change="home-visible" data-id="${k}" aria-label="${features[k].name}を表示" ${data.settings.hidden.includes(k)?'':'checked'}><span class="grow wrap">${features[k].name}</span>${btn(icon('up'),'home-move','icon-btn small',`data-id="${k}" data-dir="-1" aria-label="上へ" ${i===0?'disabled':''}`)}${btn(icon('down'),'home-move','icon-btn small',`data-id="${k}" data-dir="1" aria-label="下へ" ${i===featureKeys.length-1?'disabled':''}`)}</div>`).join(''));}
function quick(){openModal('クイック追加',`<div class="quick-grid">${[['課題','tasks','add-task'],['予定','schedule','add-event'],['シフト','shifts','add-shift'],['買い物・欲しいもの','shopping','quick-lists'],['目覚まし','alarms','alarm-add'],['メモ','notes','add-note'],['ジムの利用記録','gym','quick-gym'],['時間割','timetable','go-timetable']].map(([l,k,act])=>{const f=features[k];return `<button type="button" class="quick-tile" data-act="${act}" ${accent(f.color)}><span class="tile-icon">${icon(f.icon)}</span><span>${e(l)}</span></button>`;}).join('')}</div>`);}
function exportData(){try{const blob=new Blob([JSON.stringify({app:'My Life',version:VERSION,exportedAt:new Date().toISOString(),data},null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`MyLife-backup-${today()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);toast('バックアップを書き出しました。');}catch(err){toast('バックアップを書き出せませんでした。');}}
$('#import-file').addEventListener('change',async ev=>{const file=ev.target.files[0];ev.target.value='';if(!file)return;try{if(file.size>20*1024*1024)throw Error('バックアップファイルが大きすぎます。');const raw=JSON.parse(await file.text()),next=validData(raw.data||raw);if(!confirm('現在のデータをこのバックアップで置き換えますか？'))return;if(syncBusy){toast('同期中です。少し後に復元してください。');return;}syncDisconnectForRestore();localStorage.setItem(KEY,JSON.stringify(next));data=next;loadError='';render();refreshWeather();toast('バックアップを復元しました。');}catch(err){toast(err.message||'復元できませんでした。');}});
function installHelp(){openModal('iPhoneへの追加方法',`<p class="preline" style="line-height:1.8">1. Safariで公開URLを開く。\n2. 共有ボタンをタップ。\n3. 「ホーム画面に追加」を選ぶ。\n4. 名前が「My Life」であることを確認して追加。\n\nホーム画面のアイコンから起動できます。最初の読み込みにはインターネット接続が必要です。</p><div class="divider"></div><p class="muted">Safariとホーム画面版では保存領域が異なる場合があります。データはホーム画面から起動したアプリで登録することをおすすめします。</p>`);}
// Keep earlier entries when adding a new release. Newest first.
const releaseHistory=[
  {"version": "1.5.4", "title": "時計アプリへの直接アクセス", "changes": ["ホームの目覚ましからiPhone標準の時計アプリを直接開く方式に変更（iOS依存）", "直接開けない場合は時計を開くだけのショートカットを選択可能", "従来の目覚ましの控え・AI登録・ON/OFF連携は設定から利用可能。既存データは保持"]},
  {"version": "1.5.3", "title": "目覚まし自動復帰・状態確認", "changes": ["ショートカット実行後に目覚まし画面へ戻る自動復帰を追加（成功・中止・エラー）", "完了通知と時計のON・OFF状態を区別。任意の状態確認ショートカットから確認結果を受け取る機能を追加", "確認結果がある場合はスイッチ表示。未確認時は従来のON・OFF指示を維持"]},
  {"version": "1.5.2", "title": "目覚まし操作の簡略化", "changes": ["目覚まし一覧のON・OFFを押すと、確認ダイアログなしでショートカットを起動", "AI経由の操作や新規登録時の確認、時計の状態が未確認である表示は維持"]},
  {"version": "1.5.1", "title": "目覚ましON・OFF連携", "changes": ["目覚ましにON・OFFの個別指示を追加。同時刻の控えは再利用し、時計側の重複防止用ショートカットを利用", "時計への操作は明示的なON・OFF指定。時計アプリの実際の状態は未同期として表示", "AIから時刻指定でON・OFFを確認して送信できるように改善"]},
  {"version": "1.5.0", "title": "目覚まし・生活管理拡張", "changes": ["買い物と欲しいものを1画面のタブに統合。既存データは別々に保持", "目覚ましの時刻・名前の下書きと、iPhoneの時計アプリへのショートカット連携を追加", "AIから目覚まし登録画面を開く機能を追加。時計側の状態は未同期として表示"]},
  {"version": "1.4.7", "title": "AI音声入力・読み上げ", "changes": ["AIチャットに日本語音声入力と途中の文字表示を追加。送信前に編集可能", "回答ごとの読み上げ・停止、自動読み上げの切替に対応", "非対応時は端末のキーボード音声入力を案内。既存の生活管理・同期を維持"]},
  {"version": "1.4.6", "title": "日本語の表記ゆれ対応", "changes": ["数字・漢数字・ひらがな・全角の日時表現を統一して解析", "予定・課題・バイトなどのひらがな入力、カタカナ表記ゆれに対応", "引用内の原文を保持し、曖昧な時刻は聞き返す。既存の同期・確認処理を維持"]},
  {"version": "1.4.5", "title": "対話型データ操作の強化", "changes": ["自然な日付・時間表現を拡張し、不足情報を会話で確認", "チャット内で下書きを修正・候補選択・確定・キャンセル", "買い物・欲しいもの・同一予定の複数日登録、毎週の予定、相対的な時刻変更に対応", "確認前の保存を防ぎ、既存の同期・データ・画面を維持"]},
  {"version": "1.4.4", "title": "AIチャット・クイック追加の画面改善", "changes": ["クイック追加の8項目をホームと同じカラーアイコンに変更", "AI画面をチャット中心に整理。会話AIの操作と説明をコンパクトに集約", "ChatGPTへのリンクを会話履歴の隣の小さなアイコンに移動", "チャット欄をスクロール可能にし、入力欄と5つの下部メニューを維持"]},
  {"version": "1.4.3", "title": "統合型AIアシスタント", "changes": ["生活管理と端末内の自由会話を一つのチャットに統合（自動判定）", "8つの生活管理機能・天気・GDSの確認、日週まとめ、空き時間・重複・集計・検索を追加", "会話から登録・編集・削除の確認画面を開く（対応する指示形式）", "会話履歴・5メニュー・Google/GDS同期を維持。端末内会話AIは試験機能"]},
  {"version": "1.4.2", "title": "端末内生成AIの試験機能", "changes": ["WebLLMによる端末内会話の試験機能を追加（軽量Qwen2.5 0.5B）", "初回は任意でモデルを読み込み、進捗・停止・エラー表示に対応", "予定・天気・課題の生活管理モードと会話モードを切り替え", "既存データ、5つの下部メニュー、Google・GDS同期を維持"]},
  {"version": "1.4.1", "title": "AIアシスタントの天気・会話改善", "changes": ["AIタブで今日・明日・明後日の天気、降水確率、傘の目安を確認", "会話内で日付と話題を引き継ぎ、予定・空き時間・天気の追加質問に対応", "取得済みの気象庁・Open-Meteo予報を利用し、情報不足や古い予報を明示", "既存の5つのメニュー、会話履歴、Google・GDS同期を維持。外部生成AIは未接続"]},
  {"version": "1.4.0", "title": "AIタブ・ホームの検索配置改善", "changes": ["下部メニューを5つに維持し、検索をホーム右上へ移動", "AIタブに端末内の予定・課題・空き時間アシスタント、会話履歴、ChatGPTへのリンクを追加", "外部生成AIは未接続（利用条件を確認するまで無効）", "既存のGoogle・GDS同期と保存データを維持"]},
  {
    "version": "1.3.3",
    "title": "ホーム画面とアップデート履歴の改善",
    "changes": [
      "ホームの「今日の予定」下の「マイライフ」見出しを削除",
      "アップデート履歴に初期版からの各バージョンと変更内容を表示",
      "Googleカレンダー・GDSの同期機能と既存データを維持"
    ]
  },
  {
    "version": "1.3.2",
    "title": "GDS定期自動同期",
    "changes": [
      "GDSの定期送信・自動取得に対応（任意設定）",
      "GDS送信データは暗号化保存・Googleとは分離",
      "手動取り込みと既存機能を維持"
    ]
  },
  {
    "version": "1.3.1",
    "title": "GDSショートカット連携",
    "changes": [
      "iPhoneショートカットからGDS予定を端末内に取り込む",
      "GDS Laboratory・GDS Absenceの色分けと表示切り替え",
      "Google同期・CalDAV・既存機能は維持"
    ]
  },
  {
    "version": "1.3.0",
    "title": "外部カレンダー連携",
    "changes": [
      "外部CalDAVカレンダーの追加・表示・自動更新（読み取り専用）",
      "Google双方向同期と既存の機能を維持"
    ]
  },
  {
    "version": "1.2.2",
    "title": "絞り込みボタンの配置改善",
    "changes": [
      "予定管理の絞り込みボタン（予定・授業・課題・バイト）を月カレンダーの下に移動",
      "その他の機能・表示・同期設定は維持"
    ]
  },
  {
    "version": "1.2.1",
    "title": "月カレンダーの表示改善",
    "changes": [
      "予定管理の月カレンダーを白背景・色付き予定帯に変更",
      "開始時刻と予定名を1日最大6件表示・超過件数を表示",
      "Googleカレンダー双方向同期と既存機能を維持"
    ]
  },
  {
    "version": "1.2.0",
    "title": "Googleカレンダー連携",
    "changes": [
      "Googleカレンダー連携・アプリ起動中の自動同期（試験版）",
      "通常予定の双方向同期",
      "課題・時間割・バイト・繰り返し予定の日付別書き出し",
      "既存のデザイン・天気予報・保存データを維持"
    ]
  },
  {
    "version": "1.1.1",
    "title": "天気予報の精度・表示改善",
    "changes": [
      "天気アイコンを細い線のシンプルなデザインに変更",
      "気象庁の時間帯別降水確率（6時間）を優先",
      "天気の変化（のち・時々・一時）を複合アイコンで表示",
      "取得できない場合はOpen-Meteoの1時間予報で代替",
      "既存のホーム画面・8機能・保存データ・アイコンを維持"
    ]
  },
  {
    "version": "1.1.0",
    "title": "天気予報を追加",
    "changes": [
      "ホーム画面に天気予報を追加",
      "地域変更・現在地・表示切替",
      "24時間・週間予報と前回情報の保存",
      "既存データとアイコンは維持"
    ]
  },
  {
    "version": "1.0.1",
    "title": "初期画面の不具合修正",
    "changes": [
      "ブラウザ標準機能と変数名が衝突し、初期画面が表示されない不具合を修正",
      "既存データの保存形式を維持"
    ]
  },
  {
    "version": "1.0.0",
    "title": "初期リリース",
    "changes": [
      "課題管理・ジム管理・時間割・予定管理・買い物リスト・欲しいものリスト・バイト管理・メモを搭載",
      "iPhoneのホーム画面・オフライン利用に対応",
      "バックアップ・アプリ内更新確認に対応"
    ]
  }
];
function history(){openModal('アップデート履歴',`<p class="muted release-summary">初期版から現在までの変更内容（${releaseHistory.length}バージョン）</p><div class="release-history">${releaseHistory.map(r=>`<section class="release-entry"><div class="row between"><h3>Version ${e(r.version)}</h3>${r.version===VERSION?'<span class="release-current">使用中</span>':''}</div><p class="release-title">${e(r.title)}</p><ul class="release-changes">${r.changes.map(t=>`<li>${e(t)}</li>`).join('')}</ul></section>`).join('')}</div>`);}
async function checkUpdate(manual=false){if(!navigator.serviceWorker||!UI.reg){if(manual)toast('公開URLからアプリを開いてください。');return;}try{const resp=await fetch('./version.json?check='+Date.now(),{cache:'no-store'});if(!resp.ok)throw Error('network');const v=await resp.json();if(typeof v.version==='string'&&v.version!==VERSION){UI.update={version:v.version,changes:Array.isArray(v.changes)?v.changes.filter(x=>typeof x==='string'):[]};UI.updateText='更新あり';}else if(!UI.reg.waiting){UI.update=null;UI.updateText='最新版';}await UI.reg.update();if(UI.reg.waiting&&!UI.update)UI.update={version:'新バージョン',changes:[]};if(!modal.open)render();if(manual)toast(UI.update?'アップデートがあります。':'最新版です。');}catch(err){if(manual)toast('更新を確認できません。通信状況をご確認ください。');}}
function showUpdate(){if(!UI.update)return;openModal('アップデートがあります',`<p class="strong">${VERSION} → ${e(UI.update.version||'新バージョン')}</p><div class="divider"></div>${(UI.update.changes||[]).map(t=>`<p style="margin:8px 0">・${e(t)}</p>`).join('')}<p class="muted" style="margin:14px 0">登録済みのデータを保持したままアプリを更新します。大切なデータは事前にバックアップしてください。</p>${btn('今すぐアップデート','apply-update','primary wide')}`);}
async function applyUpdate(){if(!UI.reg)return toast('更新できませんでした。');if(UI.applying)return;UI.applying=true;toast('アップデートを確認中…');try{await UI.reg.update();let worker=UI.reg.waiting;if(!worker&&UI.reg.installing){const installing=UI.reg.installing;await new Promise(resolve=>{const f=()=>{if(['installed','redundant','activated'].includes(installing.state))resolve();};installing.addEventListener('statechange',f);f();setTimeout(resolve,10000);});worker=UI.reg.waiting;}if(!worker){UI.applying=false;return toast('更新ファイルがまだ準備できていません。少し後に再確認してください。');}worker.postMessage({type:'SKIP_WAITING'});setTimeout(()=>{if(UI.applying){UI.applying=false;toast('更新が完了しませんでした。もう一度お試しください。');}},10000);}catch(err){UI.applying=false;toast('更新できませんでした。通信状況をご確認ください。');}}
function watchWorker(reg){const notify=()=>{if(reg.waiting&&navigator.serviceWorker.controller){UI.update=UI.update||{version:'新バージョン',changes:[]};UI.updateText='更新あり';if(!modal.open)render();}};const watch=w=>{if(w)w.addEventListener('statechange',()=>{if(w.state==='installed')notify();});};reg.addEventListener('updatefound',()=>watch(reg.installing));watch(reg.installing);notify();}
async function initSW(){if(!('serviceWorker'in navigator)||location.protocol==='file:')return;try{UI.reg=await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'});watchWorker(UI.reg);navigator.serviceWorker.addEventListener('controllerchange',()=>{if(UI.applying){UI.applying=false;location.reload();}});await checkUpdate();}catch(err){console.warn('Service worker:',err);}}
function changeMonth(k,delta){const c=getCal(k),[y,m]=c.month.split('-').map(Number),d=new Date(y,m-1+delta,1,12);c.month=month(ds(d));c.selected=ds(d);render();}
function toggleGym(date){commit(d=>{d.gym=d.gym.includes(date)?d.gym.filter(s=>s!==date):[...d.gym,date];},data.gym.includes(date)?'記録を取り消しました':'利用日を記録しました');}
function openEvent(kind,id,date){if(kind==='gds')return gdsDetail(id,date);if(kind==='caldav')return davDetail(id,date);if(kind==='event'&&id.startsWith('google:'))return syncEditExternal(id);if(kind==='task')return editTask(id);if(kind==='class'){const r=data.classes.find(c=>c.id===id);if(!r)return;openModal(r.title,`<p>${e(shortDate(date))} ・ ${r.period+1}限</p><p class="muted">${e(data.periods[r.period].join('〜')+' '+r.room+' '+r.teacher)}</p>${r.memo?`<p class="preline" style="margin:12px 0">${e(r.memo)}</p>`:''}<div class="stack" style="margin-top:14px">${btn('この日を休講にする','skip-class','secondary wide',`data-id="${e(id)}" data-date="${date}"`)}${btn('時間割の授業を編集','edit-class','secondary wide',`data-id="${e(id)}"`)}</div>`);return;}editOccurrence(kind,id,date);}
function clickAction(b){const {act,id,date,cal,filter,list,kind,dir}=b.dataset;if(act.startsWith('go-')){closeModal();go(act.slice(3));return;}switch(act){
 case 'ai-edit-confirm':aiEditAction(id,'confirm');break;case 'ai-edit-cancel':aiEditAction(id,'cancel');break;case 'ai-local-start':closeModal();aiLocalStart();break;case 'ai-local-stop':closeModal();aiLocalStop();break;case 'ai-local-settings':aiLocalSettings();break;case 'ai-prompt':aiSend(id);break;case 'ai-new':aiNew();break;case 'ai-history':aiHistory();break;case 'ai-open':if(aiState.chats.some(c=>c.id===id)){aiState.active=id;aiDraft='';aiSave();closeModal();render();}break;case 'ai-delete':if(confirm('この会話を削除しますか？')){aiEdits.delete(id);aiLastEdit.delete(id);aiState.chats=aiState.chats.filter(c=>c.id!==id);if(!aiState.chats.length)aiState.chats=[aiBlank()];if(!aiState.chats.some(c=>c.id===aiState.active))aiState.active=aiState.chats[0].id;aiSave();render();aiHistory();}break;case 'ai-copy':aiCopy(id);break;case 'ai-voice':aiVoiceToggle();break;case 'ai-speak':aiSpeakMessage(id);break;case 'ai-auto-voice':aiAutoVoiceToggle();break;
 case 'gds-auto-toggle':gdsAutoToggle();break;case 'gds-auto-now':closeModal();gdsAutoRefresh(true);break;case 'gds-auto-delete':gdsAutoDelete();break;case 'gds-manage':gdsManage();break;case 'gds-import':gdsImport();break;case 'gds-paste':gdsPaste();break;case 'gds-run':location.href='shortcuts://run-shortcut?name='+encodeURIComponent('My Life GDS同期');break;case 'gds-toggle':gdsToggle(id);break;case 'gds-clear':gdsClear();break;case 'dav-manage':davManage();break;case 'dav-add':davAdd();break;case 'dav-edit':davEdit(id);break;case 'dav-refresh':closeModal();davQueue(true);toast('外部カレンダーを更新中');break;
 case 'sync-open':syncOpen();break;case 'sync-now':closeModal();syncQueue(0);break;case 'sync-disconnect':syncDisconnect();break;
 case 'clock-open':clockOpen();break;case 'clock-open-settings':clockOpenSettings();break;case 'clock-mode-direct':case 'clock-mode-shortcut':clockSetMode(act==='clock-mode-shortcut'?'shortcut':'direct');break;
 case 'alarm-add':closeModal();alarmEditor();break;case 'alarm-edit':alarmEditor(id);break;case 'alarm-on':case 'alarm-off':{const r=data.alarms.find(x=>x.id===id);if(r)alarmLaunch(r.time,act==='alarm-on'?'on':'off','',false);break;}case 'alarm-status':case 'alarm-toggle':{const r=data.alarms.find(x=>x.id===id);if(r){const seen=alarmVerified(r.time);if(act==='alarm-status')alarmLaunch(r.time,'status','',false);else if(seen)alarmLaunch(r.time,seen.state==='on'?'off':'on','',false);else render();}break;}case 'alarm-return-mode':{alarmReturnMode=!alarmReturnMode;try{localStorage.setItem(ALARM_MODE_KEY,alarmReturnMode?'1':'0');}catch(_){}closeModal();render();break;}case 'alarm-help':alarmHelp();break;case 'alarm-ai':{const c=aiCurrent(),a=alarmAiDrafts.get(c.id);if(a){if(a.action==='off'){if(alarmLaunch(a.time,'off'))alarmAiDrafts.delete(c.id);}else alarmEditor(null,a.time,a.date);}break;}case 'quick-lists':openModal('リストに追加',`<div class="stack">${btn('買い物に追加','quick-shopping','secondary wide')}${btn('欲しいものに追加','quick-wishes','secondary wide')}</div>`);break;case 'quick':quick();break;case 'quick-shopping':addList('shopping');break;case 'quick-wishes':addList('wishes');break;case 'quick-gym':closeModal();getCal('gym').month=month(today());getCal('gym').selected=today();go('gym');toggleGym(today());break;
 case 'cal-prev':changeMonth(cal,-1);break;case 'cal-next':changeMonth(cal,1);break;case 'cal-today':getCal(cal).month=month(today());getCal(cal).selected=today();if(cal==='tasks')UI.taskFilter='day';render();break;case 'cal-day':getCal(cal).selected=date;if(cal==='schedule')getCal(cal).month=month(date);if(cal==='gym')toggleGym(date);else{if(cal==='tasks')UI.taskFilter='day';render();}break;
 case 'task-filter':UI.taskFilter=filter;render();break;case 'add-task':editTask();break;case 'edit-task':editTask(id);break;case 'gym-today':getCal('gym').month=month(today());getCal('gym').selected=today();toggleGym(today());break;
 case 'class-cell':editClass(id,Number(b.dataset.day),Number(b.dataset.period));break;case 'edit-class':editClass(id);break;case 'add-term':editTerm();break;case 'edit-term':editTerm(id);break;case 'tt-settings':ttSettings();break;case 'skip-class':if(confirm('この日だけ休講にしますか？'))if(commit(d=>{const c=d.classes.find(x=>x.id===id);if(!c.skip.includes(date))c.skip.push(date);}))closeModal();break;case 'restore-class':if(commit(d=>{const c=d.classes.find(x=>x.id===id);c.skip=c.skip.filter(s=>s!==date);}))editClass(id);break;
 case 'schedule-filter':commit(d=>{d.settings.filters=d.settings.filters.includes(filter)?d.settings.filters.filter(x=>x!==filter):[...d.settings.filters,filter];},'');break;case 'add-event':seriesEditor('event');break;case 'add-shift':seriesEditor('shift');break;case 'edit-series':seriesEditor(kind,id);break;case 'open-event':openEvent(kind,id,date);break;
 case 'skip-occurrence':if(confirm('この日だけ予定を削除しますか？'))if(commit(d=>{d[kind==='shift'?'shifts':'events'].find(x=>x.id===id).exceptions[date]=null;}))closeModal();break;
 case 'restore-occurrence':if(commit(d=>{delete d[kind==='shift'?'shifts':'events'].find(x=>x.id===id).exceptions[date];}))closeModal();break;case 'restore-series-date':if(commit(d=>{delete d[kind==='shift'?'shifts':'events'].find(x=>x.id===id).exceptions[date];}))seriesEditor(kind,id);break;
 case 'edit-list':editList(list,id);break;case 'clear-done':if(confirm('完了した項目を一括削除しますか？'))commit(d=>{d[list]=d[list].filter(x=>!x.done);},'削除しました');break;case 'move-item':{if(commit(d=>{const a=d[list],i=a.findIndex(x=>x.id===id),j=i+Number(dir);if(j>=0&&j<a.length)[a[i],a[j]]=[a[j],a[i]];},''))editList(list,id);break;}
 case 'add-note':editNote();break;case 'edit-note':editNote(id);break;case 'theme':openModal('テーマ',select('外観','theme',[['light','ライト'],['dark','ダーク'],['system','端末に合わせる']],data.settings.theme),f=>{if(commit(d=>{d.settings.theme=f.get('theme');}))closeModal();});break;
 case 'home-settings':homeSettings();break;case 'home-move':if(commit(d=>{const a=d.settings.order,i=a.indexOf(id),j=i+Number(dir);if(j>=0&&j<a.length)[a[i],a[j]]=[a[j],a[i]];},''))homeSettings();break;
 case 'weather-detail':weatherDetail();break;case 'weather-settings':weatherSettings();break;case 'weather-region':weatherRegion();break;case 'weather-search':searchWeatherCity();break;case 'weather-pick':chooseWeatherCity(WX.searchResults[Number(id)]);break;case 'weather-gps':weatherGPS();break;case 'weather-refresh':refreshWeather(true);break;
 case 'export':exportData();break;case 'import':$('#import-file').click();break;case 'history':history();break;case 'install-help':installHelp();break;case 'check-update':checkUpdate(true);break;case 'show-update':showUpdate();break;case 'apply-update':applyUpdate();break;case 'modal-remove':modalExtra.remove?.();break;
 }}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act],[data-close]');if(!b||b.disabled)return;if(b.hasAttribute('data-close')){closeModal();return;}clickAction(b);});
document.addEventListener('submit',ev=>{if(ev.target.id==='ai-form'){ev.preventDefault();aiSend($('#ai-input')?.value);return;}if(ev.target===form){ev.preventDefault();if($('#weather-query')){searchWeatherCity();return;}onSubmit?.(new FormData(form));return;}if(ev.target.matches('[data-inline]')){ev.preventDefault();const k=ev.target.dataset.inline,title=new FormData(ev.target).get('title').trim();if(!title)return toast('項目名を入力してください。');commit(d=>{d[k].push({id:uid(),title,done:false});});}});
document.addEventListener('change',ev=>{const b=ev.target,{change,id,list}=b.dataset;switch(change){case 'task-check':commit(d=>{d.tasks.find(t=>t.id===id).status=b.checked?'done':'todo';},b.checked?'提出済みにしました':'未提出に戻しました');break;case 'list-check':commit(d=>{d[list].find(t=>t.id===id).done=b.checked;},'');break;case 'term':commit(d=>{d.termId=b.value;},'');break;case 'home-visible':commit(d=>{d.settings.hidden=b.checked?d.settings.hidden.filter(k=>k!==id):[...d.settings.hidden,id];},'');break;}
 if(modal.open&&b.name==='repeat')$('#weekly-fields').hidden=b.value!=='weekly';if(modal.open&&b.name==='allDay')$('#time-fields').hidden=b.checked;if(modal.open&&b.name==='count'){const f=new FormData(form),values=Array.from({length:8},(_,i)=>[f.get('start'+i)||data.periods[i]?.[0],f.get('end'+i)||data.periods[i]?.[1]]);$('#period-fields').innerHTML=periodFields(Number(b.value),values);}});
document.addEventListener('input',ev=>{const el=ev.target;if(el.id==='ai-input'){aiDraft=el.value;return;}if(el.id==='note-search'||el.id==='global-search'){const isNote=el.id==='note-search';UI[isNote?'noteSearch':'search']=el.value;const temp=document.createElement('div');temp.innerHTML=isNote?notes():searchPage();const target=isNote?'#note-results':'#search-results';$(target).innerHTML=temp.querySelector(target).innerHTML;}});
modal.addEventListener('cancel',ev=>{ev.preventDefault();closeModal();});
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',applyTheme);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){if(!modal.open)render();checkUpdate();refreshWeather();}});
window.addEventListener('online',()=>{checkUpdate();refreshWeather(true);});
const weatherLocationKey=w=>`${w.lat},${w.lon}`;
const WX={pending:null,cache:null,error:false,lastTry:0,searchResults:[]};
try{WX.cache=JSON.parse(localStorage.getItem(WEATHER_KEY)||'null');}catch{}
function weatherCache(){const c=WX.cache;return c&&c.key===weatherLocationKey(data.settings.weather)&&Number.isFinite(c.fetched)&&c.payload?.daily?.time?.length&&c.payload?.current?c:null;}
function weatherDay(c){return c?.payload?.current?.time?.slice(0,10)||'';}
function weatherStale(c){return !!c&&(WX.error||navigator.onLine===false||weatherDay(c)!==today()||Date.now()-c.fetched>60*60*1000);}
function weatherIcon(code,isDay=true){if(!Number.isFinite(code))return ['—','天気不明'];if(code===0)return [isDay?'☀️':'🌙','晴れ'];if(code===1||code===2)return [isDay?'🌤️':'☁️','晴れ時々曇り'];if(code===3)return ['☁️','曇り'];if(code===45||code===48)return ['🌫️','霧'];if(code>=95)return ['⛈️','雷雨'];if([71,73,75,77,85,86].includes(code))return ['🌨️','雪'];if(code>=51)return ['🌧️','雨'];return ['☁️','曇り'];}

const weatherArt={
 '☀️':['sun','<circle cx="12" cy="12" r="4.4"/><path d="M12 2v2.2m0 15.6V22M2 12h2.2m15.6 0H22M4.9 4.9l1.6 1.6m11 11 1.6 1.6M4.9 19.1l1.6-1.6m11-11 1.6-1.6"/>'],
 '🌙':['moon','<path d="M20.8 15.5A9.2 9.2 0 0 1 8.5 3.2 9.2 9.2 0 1 0 20.8 15.5Z"/>'],
 '☁️':['cloud','<path d="M6.3 18h11.1a4.6 4.6 0 1 0-.3-9.2 5.6 5.6 0 0 0-10.7 1.4A4 4 0 0 0 6.3 18Z"/>'],
 '🌤️':['mixed','<g class="weather-art-sun"><path d="M8.5 2v2m-6 4h2m.1-4.1L6 5.4m6.6-1.5-1.4 1.5M4.7 11.8l-1.4 1.4"/><path d="M5.2 10.9a4.3 4.3 0 1 1 7.6-3.5"/></g><g class="weather-art-cloud"><path d="M7.8 19h10a4.1 4.1 0 1 0-.4-8.2 5 5 0 0 0-9.5 1.2A3.5 3.5 0 0 0 7.8 19Z"/></g>'],
 '🌧️':['rain','<path d="M5.6 13.8a3.6 3.6 0 0 1 .8-7.1 5.7 5.7 0 0 1 10.7-.4 4.1 4.1 0 0 1 1.1 7.9"/><path d="M8 14.5v6m4-7v6m4-4.5v6"/>'],
 '🌨️':['snow','<path d="M5.6 13.5a3.6 3.6 0 0 1 .8-7.1 5.7 5.7 0 0 1 10.7-.4 4.1 4.1 0 0 1 1.1 7.9"/><path d="M8 16v4m-2-2h4m6-2v4m-2-2h4M12 19v3m-1.5-1.5h3"/>'],
 '⛈️':['thunder','<path d="M5.6 13.5a3.6 3.6 0 0 1 .8-7.1 5.7 5.7 0 0 1 10.7-.4 4.1 4.1 0 0 1 1.1 7.9"/><path d="m13 12-4 5h4l-2 5m6-7v4"/>'],
 '🌫️':['fog','<path d="M4 9h16M2 13h17M5 17h17M7 5h10"/>']
};
function weatherArtHTML(symbol){const art=weatherArt[symbol];return art?`<svg class="weather-art weather-art-${art[0]}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${art[1]}</svg>`:e(symbol);}

const deg=n=>Number.isFinite(n)?`${Math.round(n)}°`:'—';
const pct=n=>Number.isFinite(n)?`${Math.round(n)}%`:'—';
// JMA regional forecast is kept separate from the Open-Meteo point forecast.
const JMA_KEY='my-life:jma-cache:v1';
const JMA_BASE='https://www.jma.go.jp/bosai/';
const JMA={cache:null,areas:null,pending:null,lastKey:'',lastTry:0,error:false};
try{JMA.cache=JSON.parse(localStorage.getItem(JMA_KEY)||'null');}catch{}
const jstParts=(ms=Date.now())=>new Date(ms+9*3600000).toISOString();
const jstDate=(ms=Date.now())=>jstParts(ms).slice(0,10);
const knownJmaCities={'大分市':['440000','440010'],'別府市':['440000','440010']};
function knownJmaRegion(w){const city=knownJmaCities[w.name];const local=localCities.find(x=>x.name===w.name);return city&&local&&Math.abs(w.lat-local.lat)<.03&&Math.abs(w.lon-local.lon)<.03?{office:city[0],area:city[1]}:null;}
function jmaRegionFromMunicipalities(a,ids){const found=[];for(const id of ids){let parent=a.class20s?.[id]?.parent;let code=a.class15s?.[parent]?.parent||parent;const office=a.class10s?.[code]?.parent;if(office&&a.offices?.[office])found.push({office,area:code});}const unique=[...new Map(found.map(x=>[x.office+':'+x.area,x])).values()];return unique.length===1?unique[0]:null;}
async function resolveJmaRegion(w){const known=knownJmaRegion(w);if(known)return known;if(!JMA.areas)JMA.areas=await weatherFetchJSON(JMA_BASE+'common/const/area.json');const a=JMA.areas,entries=Object.entries(a.class20s||{});let names=[w.name];if(w.name==='東京都（新宿）')names=['新宿区'];if(w.name!=='現在地'){const ids=entries.filter(([id,v])=>names.includes(v.name)).map(([id])=>id);const match=jmaRegionFromMunicipalities(a,ids);if(match)return match;}
// Do not guess a forecast area for ambiguous names or a GPS location.
const q=new URLSearchParams({lat:String(Math.round(w.lat*100)/100),lon:String(Math.round(w.lon*100)/100)});const result=await weatherFetchJSON('https://mreversegeocoder.gsi.go.jp/reverse-geocoder/LonLatToAddress?'+q);const code=String(result?.results?.muniCd||'').padStart(5,'0');if(!/^\d{5}$/.test(code)||code==='00000')throw Error('no municipality');const ids=entries.filter(([id])=>id.startsWith(code)).map(([id])=>id);const match=jmaRegionFromMunicipalities(a,ids);if(!match)throw Error('ambiguous region');return match;}
function parseJmaForecast(raw,region){const short=Array.isArray(raw)?raw[0]:null;if(!short?.timeSeries)throw Error('invalid JMA');const days=[],pops=[];let areaName='';for(const series of short.timeSeries){const a=series.areas?.find(x=>x.area?.code===region.area);if(!a||!Array.isArray(series.timeDefines))continue;areaName=a.area.name||areaName;series.timeDefines.forEach((t,i)=>{const ms=Date.parse(t);if(!Number.isFinite(ms))return;if(Array.isArray(a.weathers)&&typeof a.weathers[i]==='string'&&a.weathers[i].trim())days.push({date:jstDate(ms),text:a.weathers[i].replace(/\s+/g,'')});const v=a.pops?.[i];if(v!==undefined&&v!==null&&String(v).trim()!==''&&/^\d{1,3}$/.test(String(v))&&Number(v)>=0&&Number(v)<=100)pops.push({start:ms,end:ms+6*3600000,value:Number(v)});});}if(!days.length&&!pops.length)throw Error('no forecast for area');return {areaName,report:short.reportDatetime||'',days,pops};}
function jmaCache(){const c=JMA.cache;return c?.key===weatherLocationKey(data.settings.weather)&&Array.isArray(c.days)&&Array.isArray(c.pops)&&Number.isFinite(c.fetched)?c:null;}
function jmaUsable(c,now=Date.now()){return !!c&&now-c.fetched<24*3600000;}
async function refreshJma(w,force=false){const key=weatherLocationKey(w),c=jmaCache();if(!force&&c&&!JMA.error&&Date.now()-c.fetched<30*60000)return;if(JMA.pending?.key===key)return JMA.pending.promise;if(!force&&JMA.lastKey===key&&Date.now()-JMA.lastTry<60000)return;JMA.lastKey=key;JMA.lastTry=Date.now();const token={key};JMA.pending=token;token.promise=(async()=>{try{const region=await resolveJmaRegion(w);const raw=await weatherFetchJSON(JMA_BASE+'forecast/data/forecast/'+region.office+'.json');const parsed=parseJmaForecast(raw,region);if(JMA.pending!==token||weatherLocationKey(data.settings.weather)!==key)return;JMA.cache={key,fetched:Date.now(),...parsed};JMA.error=false;try{localStorage.setItem(JMA_KEY,JSON.stringify(JMA.cache));}catch{}}catch{if(JMA.pending===token)JMA.error=true;}finally{if(JMA.pending===token){JMA.pending=null;updateWeatherView();}}})();return token.promise;}
const conditionSymbol={晴:'☀️',曇:'☁️',雨:'🌧️',雪:'🌨️',雷:'⛈️',霧:'🌫️'};
function jmaCondition(text){if(!text)return null;const normalized=text.replace(/くもり|曇り/g,'曇').replace(/晴れ/g,'晴').replace(/後/g,'のち');const hits=[...normalized.matchAll(/[晴曇雨雪雷霧]/g)];if(!hits.length)return {symbols:[],label:text};const first=hits[0],second=hits.find(x=>x[0]!==first[0]);const between=second?normalized.slice(first.index+1,second.index):'';const mark=between.includes('のち')?'→':between.includes('時々')?'／':between.includes('一時')?'・':'';return {symbols:second&&mark?[conditionSymbol[first[0]],mark,conditionSymbol[second[0]]]:[conditionSymbol[first[0]]],label:text.replace(/くもり/g,'曇り')};}
function timeRange(a,b){const start=Number(jstParts(a).slice(11,13)),end=Number(jstParts(b).slice(11,13));return `${start}〜${end===0?24:end}時`;}
function homeWeatherData(now=Date.now()){const c=weatherCache(),p=c?.payload,j=jmaCache(),date=jstDate(now),d=p?.daily,i=d?.time?.indexOf(date)??-1,cur=p?.current;const validJma=jmaUsable(j,now),day=validJma?j.days.find(x=>x.date===date):null;const jp=validJma?j.pops.find(x=>x.start<=now&&now<x.end):null;let rain=jp?{value:jp.value,range:timeRange(jp.start,jp.end),source:'気象庁',cached:JMA.error||navigator.onLine===false||now-j.fetched>3600000}:null;
if(!rain){const h=p?.hourly;const end=Math.floor((now+9*3600000)/3600000)*3600000+3600000-9*3600000;const t=jstParts(end).slice(0,13)+':00';const k=h?.time?.indexOf(t)??-1;const v=h?.precipitation_probability?.[k];if(k>=0&&Number.isFinite(v)&&v>=0&&v<=100)rain={value:v,range:timeRange(end-3600000,end),source:'Open-Meteo',cached:weatherStale(c)};}
const dailyCondition=day?jmaCondition(day.text):null;const fallback=weatherIcon(i>=0?d?.weather_code?.[i]:undefined);const currentValid=cur&&cur.time?.slice(0,10)===date;return {c,j,rain,condition:dailyCondition||{symbols:[fallback[0]],label:fallback[1]},conditionSource:day?'気象庁':'Open-Meteo',temp:currentValid?cur.temperature_2m:null,hi:i>=0?d?.temperature_2m_max?.[i]:null,lo:i>=0?d?.temperature_2m_min?.[i]:null,stale:!!(rain?.cached||weatherStale(c)||(day&&(JMA.error||navigator.onLine===false||now-j.fetched>3600000)))};}
function weatherHeader(){const w=data.settings.weather;if(!w.enabled)return '';const v=homeWeatherData(),rain=v.rain,condition=v.condition,hasData=!!(v.c||v.j);return `<button type="button" class="weather-head" id="weather-head" data-act="weather-detail" aria-label="${e(w.name+'の天気予報 '+condition.label+(rain?' 降水確率 '+rain.value+'% '+rain.range+' '+rain.source:'')+' 詳細を開く')}"><span class="weather-left"><span class="weather-city" title="${e(w.name)}">${e(w.name)}</span><span class="weather-rain-label">降水確率</span><b class="weather-rain">${pct(rain?.value)}</b><span class="weather-period">${e(rain?.range||'—')}</span><span class="weather-source">${rain?.source==='Open-Meteo'?'OM（代替）':rain?.source==='気象庁'?'気象庁':''}</span></span><span class="weather-right"><span class="weather-conditions" title="${e(condition.label)}">${condition.symbols.map(x=>`<span class="${['→','／','・'].includes(x)?'weather-join':'weather-symbol'}">${weatherArtHTML(x)}</span>`).join('')}</span><span class="weather-current"><b>${deg(v.temp)}</b></span><span class="weather-range"><span class="weather-hi">↑${deg(v.hi)}</span><span class="weather-lo">↓${deg(v.lo)}</span></span><span class="weather-state" title="${e(condition.label)}">${v.stale?'前回の情報':!hasData?(WX.error&&JMA.error?'取得できません':'取得中…'):e(condition.label)}</span></span></button>`;}
function homeHeader(s){return `<header class="home-header ${data.settings.weather.enabled?'with-weather':''}"><div class="home-heading"><h1>My Life</h1><p class="today-date">${e(s.slice(0,4)+'年'+shortDate(s))}</p></div>${weatherHeader()}<div class="home-actions">${ib('search','go-search','検索')}${ib('settings','go-settings','設定')}</div></header>`;}
async function weatherFetchJSON(url){const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);try{const r=await fetch(url,{cache:'no-store',signal:controller.signal});if(!r.ok)throw Error('network');const j=await r.json();if(j.error)throw Error('api');return j;}finally{clearTimeout(timer);}}
function updateWeatherView(){const el=$('#weather-head');if(el)el.outerHTML=weatherHeader();const content=$('#weather-detail-content');if(modal.open&&content)content.innerHTML=weatherDetailContent();}
async function refreshWeather(force=false){const w=data.settings.weather,key=weatherLocationKey(w);if(!w.enabled)return;refreshJma(w,force);const c=weatherCache();if(!force&&c&&!weatherStale(c)&&Date.now()-c.fetched<30*60*1000)return;if(WX.pending?.key===key)return WX.pending.promise;if(!force&&Date.now()-WX.lastTry<60000&&WX.lastKey===key)return;WX.lastTry=Date.now();WX.lastKey=key;WX.error=false;const token={key};WX.pending=token;updateWeatherView();const params=new URLSearchParams({latitude:String(w.lat),longitude:String(w.lon),current:'temperature_2m,weather_code,is_day',hourly:'temperature_2m,weather_code,precipitation_probability',daily:'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',timezone:'auto',forecast_days:'7'});token.promise=(async()=>{try{const payload=await weatherFetchJSON('https://api.open-meteo.com/v1/forecast?'+params);if(!payload.current?.time||!payload.daily?.time?.length||!payload.hourly?.time?.length)throw Error('invalid forecast');if(WX.pending!==token||weatherLocationKey(data.settings.weather)!==key)return;WX.cache={key,fetched:Date.now(),payload};try{localStorage.setItem(WEATHER_KEY,JSON.stringify(WX.cache));}catch{}WX.error=false;}catch{if(WX.pending===token)WX.error=true;}finally{if(WX.pending===token){WX.pending=null;updateWeatherView();}}})();return token.promise;}
function jmaDetailSummary(){const v=homeWeatherData(),j=v.j,r=v.rain;const now=Date.now();const available=jmaUsable(j,now);const windows=available?j.pops.filter(x=>jstDate(x.start)===jstDate(now)&&x.end>now):[];return `<div class="weather-jma-summary"><b>今日の天気：${e(v.condition.label)}</b><p class="muted">天気：${e(v.conditionSource)}${available?' ・ '+e(j.areaName):''}</p><p>降水確率 <strong class="weather-rain">${pct(r?.value)}</strong> ${e(r?.range||'')} <span class="muted">${e(r?.source||'取得できません')}${r?.source==='Open-Meteo'?'（時間別の代替情報）':''}</span></p>${windows.length?`<div class="weather-hours">${windows.map(x=>`<div class="weather-hour"><span class="muted">${timeRange(x.start,x.end)}</span><b>${pct(x.value)}</b></div>`).join('')}</div>`:''}${v.stale?'<p class="muted">前回取得した情報を含みます。</p>':''}<p class="muted">気象庁の降水確率は6時間ごと。取得できない場合はOpen-Meteoの1時間予報に切り替えます。${available&&j.report?' 気象庁発表：'+e(j.report.slice(0,16).replace('T',' ')):''}</p><p class="muted">出典：<a href="https://www.jma.go.jp/bosai/forecast/" target="_blank" rel="noopener noreferrer">気象庁</a> / <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a></p></div>`;}
function weatherDetailContent(){const w=data.settings.weather,c=weatherCache();if(!c)return jmaDetailSummary()+`<p class="muted">${e(w.name)} のOpen-Meteo予報を${WX.error?'取得できませんでした。通信を確認して再取得してください。':'取得しています。'}</p>`;const p=c.payload,d=p.daily,h=p.hourly,cur=p.current,ic=weatherIcon(cur.weather_code,cur.is_day!==0),date=weatherDay(c);const start=Math.max(0,h.time.findIndex(t=>t>=cur.time.slice(0,13)+':00'));const rows=h.time.slice(start,start+24).map((t,j)=>{const i=start+j;return `<div class="weather-hour"><span class="muted">${e(t.slice(11,16))}</span><span class="weather-day-icon" title="${weatherIcon(h.weather_code?.[i])[1]}">${weatherArtHTML(weatherIcon(h.weather_code?.[i])[0])}</span><b>${deg(h.temperature_2m?.[i])}</b><span class="weather-lo">${pct(h.precipitation_probability?.[i])}</span></div>`;}).join('');const week=d.time.slice(0,7).map((t,i)=>{const x=weatherIcon(d.weather_code?.[i]);return `<div class="weather-week-row"><span>${e(shortDate(t))}</span><span class="weather-day-icon" title="${x[1]}">${weatherArtHTML(x[0])}</span><span class="weather-lo">${pct(d.precipitation_probability_max?.[i])}</span><span class="weather-hi">${deg(d.temperature_2m_max?.[i])}</span><span class="weather-lo">${deg(d.temperature_2m_min?.[i])}</span></div>`;}).join('');return jmaDetailSummary()+`<p class="muted">${e(w.name)} ・ ${e(shortDate(date))} ${e(cur.time.slice(11,16))} 現地時刻</p><div class="row" style="margin:12px 0"><span style="font-size:36px">${weatherArtHTML(ic[0])}</span><strong style="font-size:34px">${deg(cur.temperature_2m)}</strong><span>${ic[1]}</span></div>${weatherStale(c)?'<p class="warning">前回取得した予報です。最新情報ではない場合があります。</p>':''}<h3 style="margin:16px 0 8px">1時間ごとの予報（24時間）</h3><div class="weather-hours">${rows}</div><h3 style="margin:20px 0 8px">週間天気予報</h3><div class="weather-week-row muted"><span>日付</span><span>天気</span><span>降水</span><span>最高</span><span>最低</span></div>${week}<p class="muted" style="margin-top:12px">週間欄（Open-Meteo）の降水確率は1時間ごとの最大値です。ホーム画面の降水確率とは定義が異なります。気温・時間別・週間予報は予報モデルによる推定値です。</p><p class="muted">取得：${e(new Date(c.fetched).toLocaleString('ja-JP'))}<br>出典：<a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a></p>`;}
function weatherDetail(){openModal('天気予報',`<div id="weather-detail-content">${weatherDetailContent()}</div><div class="stack" style="margin-top:12px">${btn('予報を再取得','weather-refresh','secondary wide')}${btn('地域を変更','weather-region','secondary wide')}</div>`);refreshWeather();}
function weatherSettings(){openModal('天気予報の設定',checkField('ホーム画面に天気を表示','weatherEnabled',data.settings.weather.enabled)+`<p class="muted">表示する地域：${e(data.settings.weather.name)}</p><p class="muted" style="margin-top:8px">今日の天気と降水確率は気象庁を優先し、気温・時間別・週間予報はOpen-Meteoを使用します。気象庁の予報が取得できない場合はOpen-Meteoで代替します。</p>`,f=>{if(commit(d=>{d.settings.weather.enabled=f.has('weatherEnabled');})){closeModal();refreshWeather();}});}
const localCities=[['大分市','大分県',33.2396,131.6093,'おおいた Oita'],['別府市','大分県',33.2797,131.4975,'べっぷ Beppu'],['福岡市','福岡県',33.5902,130.4017,'ふくおか Fukuoka'],['北九州市','福岡県',33.8834,130.8752,'きたきゅうしゅう Kitakyushu'],['東京都（新宿）','東京都',35.6895,139.6917,'とうきょう Tokyo 東京'],['大阪市','大阪府',34.6937,135.5023,'おおさか Osaka'],['名古屋市','愛知県',35.1815,136.9066,'なごや Nagoya'],['札幌市','北海道',43.0618,141.3545,'さっぽろ Sapporo'],['熊本市','熊本県',32.8031,130.7079,'くまもと Kumamoto'],['鹿児島市','鹿児島県',31.5966,130.5571,'かごしま Kagoshima'],['那覇市','沖縄県',26.2124,127.6809,'なは Naha'],['広島市','広島県',34.3853,132.4553,'ひろしま Hiroshima'],['京都市','京都府',35.0116,135.7681,'きょうと Kyoto'],['神戸市','兵庫県',34.6901,135.1955,'こうべ Kobe'],['横浜市','神奈川県',35.4437,139.6380,'よこはま Yokohama'],['仙台市','宮城県',38.2682,140.8694,'せんだい Sendai']].map(([name,area,lat,lon,alias])=>({name,area,lat,lon,alias}));
function cityChoices(arr,msg=''){WX.searchResults=arr;return (msg?`<p class="muted" style="margin:8px 0">${e(msg)}</p>`:'')+arr.map((x,i)=>`<button type="button" class="press-row weather-city-choice" data-act="weather-pick" data-id="${i}"><span class="grow"><b>${e(x.name)}</b><span class="muted" style="display:block">${e(x.area||'')}</span></span>${x.lat===data.settings.weather.lat&&x.lon===data.settings.weather.lon?icon('check'):icon('right')}</button>`).join('');}
function weatherRegion(){openModal('天気予報の地域',`<p class="muted">現在：${e(data.settings.weather.name)}</p><div class="row" style="margin:12px 0"><input class="entry grow" id="weather-query" type="search" placeholder="市区町村名（例：別府市）" maxlength="80" aria-label="市区町村名">${btn('検索','weather-search','secondary')}</div><div id="weather-results">${cityChoices(localCities.slice(0,6),'よく使われる地域')}</div><div class="divider"></div>${btn('現在地から設定','weather-gps','secondary wide')}<p class="muted" style="margin-top:8px">現在地は許可した場合のみ取得し、約1km単位に丸めた座標を天気サービスおよび地域判定のため国土地理院に送る場合があります。選んだ地域は端末内に保存します。</p>`);}
let searchSeq=0;
async function searchWeatherCity(){const node=$('#weather-results'),input=$('#weather-query');if(!node||!input)return;const q=input.value.trim();if(!q)return;const seq=++searchSeq,local=localCities.filter(c=>(c.name+' '+c.area+' '+c.alias).toLowerCase().includes(q.toLowerCase()));node.innerHTML=cityChoices(local,'検索中…');const valid=()=>seq===searchSeq&&modal.open&&$('#weather-results')===node;try{const queries=[q,...(q.length>2&&/[市区町村]$/.test(q)?[q.slice(0,-1)]:[])];let remote=[];for(const name of queries){const p=new URLSearchParams({name,count:'20',language:'ja',format:'json',countryCode:'JP'});const j=await weatherFetchJSON('https://geocoding-api.open-meteo.com/v1/search?'+p);remote.push(...(Array.isArray(j.results)?j.results:[]));if(remote.length)break;}if(!valid())return;const all=[...local];for(const r of remote){if(r.country_code!=='JP'||typeof r.name!=='string'||!Number.isFinite(r.latitude)||!Number.isFinite(r.longitude))continue;const item={name:r.name,area:[r.admin1,r.admin2].filter(Boolean).filter((v,i,a)=>a.indexOf(v)===i).join(' / '),lat:r.latitude,lon:r.longitude};if(!all.some(a=>a.name===item.name&&a.area===item.area||Math.abs(a.lat-item.lat)<.025&&Math.abs(a.lon-item.lon)<.025))all.push(item);}node.innerHTML=cityChoices(all.slice(0,20),all.length?'検索結果':'見つかりませんでした。市区町村名を短くするか、ローマ字でも検索できます。');}catch{if(valid())node.innerHTML=cityChoices(local,local.length?'通信できないため登録済みの候補を表示しています。':'地域を検索できませんでした。通信を確認してください。');}}
function chooseWeatherCity(x){if(!x)return;const old=data.settings.weather;if(commit(d=>{d.settings.weather=normalizeWeather({enabled:old.enabled,name:x.name,lat:x.lat,lon:x.lon});},'天気予報の地域を変更しました')){closeModal();WX.error=false;refreshWeather(true);}}
function weatherGPS(){if(!navigator.geolocation)return toast('この端末では現在地を取得できません。');if(!confirm('現在地を取得し、約1km単位に丸めた座標を天気サービス・地域判定サービス（国土地理院）に送信してもよいですか？'))return;const node=$('#weather-results');toast('現在地を確認中…');navigator.geolocation.getCurrentPosition(pos=>{if(!modal.open||$('#weather-results')!==node)return;chooseWeatherCity({name:'現在地',lat:Math.round(pos.coords.latitude*100)/100,lon:Math.round(pos.coords.longitude*100)/100});},()=>{if(modal.open&&$('#weather-results')===node)toast('現在地を取得できません。位置情報の許可を確認してください。');},{enableHighAccuracy:false,timeout:10000,maximumAge:300000});}

// Google Calendar sync. Credentials and sync metadata are deliberately excluded from backups.
const SYNC_URL='https://my-life-sync.kaoru100m.workers.dev';
const SYNC_TOKEN='my-life:calendar-device:v1', SYNC_META='my-life:calendar-meta:v1';
const syncRead=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key)||'null')||fallback;}catch{return fallback;}};
const syncState=syncRead(SYNC_META,{links:{},remote:[],last:0});
if(!syncState.links||typeof syncState.links!=='object')syncState.links={};
if(!Array.isArray(syncState.remote))syncState.remote=[];
let syncToken='';try{syncToken=localStorage.getItem(SYNC_TOKEN)||'';}catch{}
let syncBusy=false,syncTimer=0,syncMessage=syncToken?'接続済み':'未接続',syncEpoch=0;
const syncDay=(s,n)=>{const d=dt(s);d.setDate(d.getDate()+n);return ds(d);};
const syncRange=()=>({from:syncDay(today(),-30),to:syncDay(today(),91)});
const syncDateTime=(d,t)=>new Date(d+'T'+t+':00+09:00').toISOString();
const syncJST=v=>new Date(Date.parse(v)+9*3600000).toISOString();
const syncDayOf=v=>v?.date||(v?.dateTime&&Number.isFinite(Date.parse(v.dateTime))?syncJST(v.dateTime).slice(0,10):'');
function syncStore(){localStorage.setItem(SYNC_META,JSON.stringify(syncState));}
function syncRefreshUI(){if(!modal.open&&['settings','home','schedule'].includes(UI.page)&&document.activeElement?.tagName!=='INPUT')render();}
function syncStatus(s){syncMessage=s;syncRefreshUI();}
async function syncRequest(path,method='GET',body,etag,credential=syncToken){
 if(!credential)throw Object.assign(new Error('未接続'),{status:401});
 const headers={Authorization:'Bearer '+credential};if(body!==undefined)headers['Content-Type']='application/json';if(etag)headers['If-Match']=etag;
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),20000);
 try{const res=await fetch(SYNC_URL+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body),cache:'no-store',credentials:'omit',signal:ctrl.signal});
 if(res.status===204)return null;const json=await res.json().catch(()=>({}));if(!res.ok)throw Object.assign(new Error(json.status||'通信エラー'),{status:res.status});return json;
 }finally{clearTimeout(timer);}
}
const syncSafe=g=>g?.eventType==='default'&&g.organizer?.self===true&&!g.attendees?.length&&!g.recurringEventId&&!g.recurrence?.length&&typeof g.etag==='string';
function syncCanonical(x){const date=v=>v?.date?['d',v.date]:v?.dateTime&&Number.isFinite(Date.parse(v.dateTime))?['t',new Date(v.dateTime).toISOString()]:null;return JSON.stringify([x.summary||'',x.description||'',x.location||'',date(x.start),date(x.end)]);}
function syncBody(title,memo,location,date,start,end,allDay=false,minutes=60){
 const body={summary:title,description:memo||'',location:location||''};
 if(allDay||!start){body.start={date};body.end={date:syncDay(date,1)};}
 else{body.start={dateTime:syncDateTime(date,start)};body.end={dateTime:end?syncDateTime(syncDay(date,end<start?1:0),end):new Date(Date.parse(body.start.dateTime)+minutes*60000).toISOString()};}
 return body;
}
function syncDesired(){const {from,to}=syncRange(),m=new Map();const add=(source,r,date,body,once=false)=>{if(date>=from&&date<to){const key=JSON.stringify([source,r.id,once?'once':date]);m.set(key,{key,source,localId:r.id,date,body,once});}};
 for(const r of data.events)if(r.repeat==='once')add('schedule',r,r.date,syncBody(r.title,r.memo,'',r.date,r.start,r.end,r.allDay),true);
 for(const t of data.tasks)if(t.due&&t.status!=='done')add('assignment',t,t.due,syncBody('【課題】'+t.title,[t.subject,t.memo].filter(Boolean).join('\n'),'',t.due,t.time,'',false,15),true);
 for(let s=from;s<to;s=syncDay(s,1)){
  for(const r of data.events)if(r.repeat==='weekly'){const o=occurrence(r,s);if(o)add('schedule',r,s,syncBody(o.title,o.memo,'',s,o.start,o.end,o.allDay));}
  for(const r of data.shifts){const o=occurrence(r,s);if(o)add('shift',r,s,syncBody('【バイト】'+o.title,o.memo,'',s,o.start,o.end));}
  for(const c of classesOn(s))add('timetable',c,s,syncBody('【授業】'+c.title,[c.teacher,c.memo].filter(Boolean).join('\n'),c.room,s,c.start,c.end));
 }
 return m;
}
async function syncId(key){const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('MyLife-v1:'+key));return 'ml'+Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('');}
async function syncList(){const {from,to}=syncRange(),q=new URLSearchParams({timeMin:syncDateTime(from,'00:00'),timeMax:syncDateTime(to,'00:00')});const all=[];let page='';for(let i=0;i<20;i++){if(page)q.set('pageToken',page);const result=await syncRequest('/api/events?'+q);if(!Array.isArray(result.items))throw Error('予定取得失敗');all.push(...result.items.filter(x=>x.status!=='cancelled'));page=result.nextPageToken;if(!page)return all;}throw Error('予定数が多いため同期を停止');}
function syncRemoteRecord(g,r){const start=g.start,end=g.end,date=syncDayOf(start);if(!dateOK(date)||!end||typeof g.summary!=='string'||!g.summary.trim()||g.summary.length>200||(g.description||'').length>20000||g.location)return null;
 if(start.date){if(end.date!==syncDay(date,1))return null;return {...r,title:g.summary,memo:g.description||'',date,start:'',end:'',allDay:true,weekdays:[dt(date).getDay()]};}
 if(!start.dateTime||!end.dateTime)return null;const a=syncJST(start.dateTime),b=syncJST(end.dateTime),st=a.slice(11,16),en=b.slice(11,16),ed=b.slice(0,10);if(a.slice(17,23)!=='00.000'||b.slice(17,23)!=='00.000'||st===en||ed!==syncDay(date,en<st?1:0))return null;
 return {...r,title:g.summary,memo:g.description||'',date,start:st,end:en,allDay:false,weekdays:[dt(date).getDay()]};
}
function syncSourceMatches(g,want){const p=g.extendedProperties?.private;return p?.myLifeSource===want.source&&p?.myLifeLocalId===want.localId;}
function syncSetLink(key,want,g){syncState.links[key]={id:g.id,source:want.source,localId:want.localId,date:want.date,once:want.once,local:syncCanonical(want.body),remote:syncCanonical(g),etag:g.etag};syncStore();}
function syncStillSame(want){const now=syncDesired().get(want.key);return now&&syncCanonical(now.body)===syncCanonical(want.body);}
async function syncGet(id){try{return await syncRequest('/api/events/'+encodeURIComponent(id));}catch(err){if(err.status===404||err.status===410)return null;throw err;}}
function syncApplyLocal(want,g){if(!want.once||want.source!=='schedule'||!syncStillSame(want)||modal.open)return false;const r=data.events.find(x=>x.id===want.localId);const converted=g&&syncRemoteRecord(g,r);if(g&&!converted)return false;return commit(d=>{d.events=g?d.events.map(x=>x.id===r.id?converted:x):d.events.filter(x=>x.id!==r.id);},'');}
function syncOwnDeleted(link,want){if(want)return false;const {from,to}=syncRange();if(link.date<from||link.date>=to)return false; // never remove out-of-window entries
 if(link.source==='schedule'&&link.once&&data.events.some(r=>r.id===link.localId&&r.repeat==='once'))return false;
 if(link.source==='assignment'&&data.tasks.some(t=>t.id===link.localId&&t.due&&(t.due<from||t.due>=to)))return false;
 return true;
}
async function syncRun(){
 if(!syncToken||syncBusy||loadError||document.visibilityState==='hidden'||navigator.onLine===false)return;
 if(modal.open){syncQueue(3000);return;}
 syncBusy=true;const epoch=syncEpoch;const assertLive=()=>{if(epoch!==syncEpoch||!syncToken||localStorage.getItem(SYNC_TOKEN)!==syncToken)throw Error('同期停止');const raw=localStorage.getItem(KEY);if(raw&&JSON.stringify(validData(JSON.parse(raw)))!==JSON.stringify(validData(data)))throw Error('別画面の更新を検知');};let writes=0,conflicts=0,pending=0;
 syncStatus('同期中…');
 try{
  assertLive();const fresh=syncRead(SYNC_META,{links:{},remote:[],last:0});if(fresh.links&&Array.isArray(fresh.remote)){syncState.links=fresh.links;syncState.remote=fresh.remote;syncState.last=fresh.last;}const remote=await syncList();assertLive();const byId=new Map(remote.map(g=>[g.id,g]));const desired=syncDesired();const {from,to}=syncRange();
  // Snapshot writes are persisted one by one. A stale or partially fetched list never triggers deletion.
  for(const [key,want] of desired){assertLive();if(!syncStillSame(want)){pending++;continue;}let link=syncState.links[key];const tombstone=link?.tombstone?link:null;if(tombstone)link=null;const local=syncCanonical(want.body);const id=link?.id||await syncId(tombstone?key+":"+tombstone.id:key);let g=byId.get(id);
   if(!g&&link&&link.missing&&local===link.local)continue;
   if(!g&&link){if(link.date<from||link.date>=to){ // fetch exact ID if date moved outside the window
      g=await syncGet(id);
    }else g=await syncGet(id);assertLive();if(g)byId.set(id,g);}
   if(!link){if(!g){if(writes>=10){pending++;continue;}if(modal.open||!syncStillSame(want)){pending++;continue;}
      try{g=await syncRequest('/api/events','POST',{...want.body,id,source:want.source,localId:want.localId});writes++;}catch(err){if(err.status!==409)throw err;g=await syncGet(id);}
      assertLive();if(g)byId.set(id,g);
     }
     if(!g||!syncSourceMatches(g,want)||syncCanonical(g)!==local){conflicts++;continue;}syncSetLink(key,want,g);continue;
   }
   const lc=local!==link.local,rc=!!g&&syncCanonical(g)!==link.remote;
   if(!g||g.status==='cancelled'){
    if(link.missing&&!lc)continue;
    if(lc){conflicts++;continue;} // don't recreate a deleted remote event or overwrite a competing edit
    if(want.source==='schedule'&&want.once){if(syncApplyLocal(want,null)){syncState.links[key]={...link,tombstone:true};syncStore();}else conflicts++;}
    else{link.missing=true;syncStore();}continue;
   }
   if(!syncSourceMatches(g,want)||!syncSafe(g)){conflicts++;continue;}
   if(lc&&rc){if(local===syncCanonical(g))syncSetLink(key,want,g);else conflicts++;continue;}
   if(rc){if(want.source==='schedule'&&want.once&&syncApplyLocal(want,g)){const next=syncDesired().get(key);if(next)syncSetLink(key,next,g);else{ // moved outside sync window: preserve link, not delete
       link.date=syncDayOf(g.start);link.remote=syncCanonical(g);link.local=link.remote;link.etag=g.etag;syncStore();
      }}else conflicts++;continue;}
   if(lc){if(writes>=10||modal.open||!syncStillSame(want)){pending++;continue;}try{g=await syncRequest('/api/events/'+id,'PATCH',want.body,g.etag);writes++;assertLive();byId.set(id,g);syncSetLink(key,want,g);}catch(err){if([403,404,409,410,412].includes(err.status)){conflicts++;continue;}throw err;}}
   else if(g.etag!==link.etag||link.missing)syncSetLink(key,want,g);
  }
  for(const [key,link] of Object.entries(syncState.links)){assertLive();if(link.tombstone||desired.has(key)||!syncOwnDeleted(link,syncDesired().get(key)))continue;if(writes>=10||modal.open){pending++;continue;}const g=byId.get(link.id)||await syncGet(link.id);assertLive();if(syncDesired().has(key))continue;if(!g||g.status==='cancelled'){syncState.links[key]={...link,tombstone:true};syncStore();continue;}
   if(!syncSafe(g)||!syncSourceMatches(g,link)||syncCanonical(g)!==link.remote){conflicts++;continue;}
   try{await syncRequest('/api/events/'+link.id,'DELETE',undefined,g.etag);writes++;assertLive();byId.delete(link.id);syncState.links[key]={...link,tombstone:true};syncStore();}catch(err){if([403,404,409,410,412].includes(err.status)){conflicts++;continue;}throw err;}
  }
  assertLive();const active=syncDesired(),hidden=new Set(Object.entries(syncState.links).filter(([k,v])=>active.has(k)&&!v.tombstone).map(([,v])=>v.id));
  syncState.remote=[...byId.values()].filter(g=>!hidden.has(g.id)&&g.status!=='cancelled').map(g=>({...g,attendees:g.attendees?.length?[{}]:undefined}));syncState.last=Date.now();syncStore();syncStatus(conflicts?`要確認 ${conflicts}件${pending?'・未反映 '+pending+'件':''}`:pending?`同期中：残り ${pending}件`:'同期済み');if(pending)syncQueue(12000);
 }catch(err){if(epoch!==syncEpoch)return;if(err.status===401){syncStatus('再接続が必要');}else if(err.status===409&&err.message==='reconnect_required'){syncStatus('Googleの再認証が必要');}else syncStatus('同期を一時停止（通信・保存を確認）');}
 finally{syncBusy=false;syncRefreshUI();}
}
function syncQueue(ms=900){if(!syncToken)return;clearTimeout(syncTimer);syncTimer=setTimeout(()=>{if(syncBusy){syncQueue(3000);return;}if(navigator.locks?.request)navigator.locks.request('my-life-calendar-sync',{ifAvailable:true},lock=>lock?syncRun():undefined).catch(()=>{});else syncRun();},ms);}
function syncOpen(){const range=syncRange();const linked=!!syncToken;openModal('Googleカレンダー連携',`<p>状態：${e(syncMessage)}</p><p class="muted">${syncState.last?'最終取得：'+e(new Date(syncState.last).toLocaleString('ja-JP'))+'<br>':''}対象：${e(range.from)} 〜 ${e(syncDay(range.to,-1))}（毎日更新）</p><p class="muted">Googleのメインカレンダーに接続します。通常の予定は双方向。課題・授業・バイト・My Lifeの繰り返し予定は個別の日付に書き出します。Googleで変更された書き出し予定は自動上書きせず要確認とします。招待・複数日・Googleの繰り返し予定には編集制限があります。</p>${linked?`<div class="stack">${btn('今すぐ同期','sync-now','secondary wide')}${btn('この端末の連携を解除','sync-disconnect','secondary wide')}</div>`:''}<p class="muted">接続には最初の1回だけ本人確認用キーが必要です。秘密鍵はこの端末に保存せず、端末用の認証情報のみ保存します。既存のGoogle予定と同じ予定がMy Lifeに登録済みなら、初回に重複する場合があります。</p>${linked?'':field('SYNC_ADMIN_KEY','syncKey','','password','required autocomplete="off" spellcheck="false"')}`,linked?null:async f=>{const key=String(f.get('syncKey')||'').trim();if(!key)return;if(!confirm('予定・未提出課題・時間割・バイトをGoogleカレンダーに同期しますか？ 既存のGoogle予定と重複する場合があります。'))return;const submit=form.querySelector('[type=submit]');if(submit)submit.disabled=true;try{const result=await syncRequest('/api/pair','POST',undefined,undefined,key);if(typeof result.deviceToken!=='string')throw Error();localStorage.setItem(SYNC_TOKEN,result.deviceToken);syncToken=result.deviceToken;syncEpoch++;closeModal();syncStatus('接続済み');syncQueue();toast('カレンダー連携を開始しました');}catch{toast('接続できませんでした。キーと通信を確認してください。');}finally{if(submit)submit.disabled=false;}},{save:'接続する'});}
function syncDisconnect(){if(!confirm('この端末の自動同期を停止しますか？ GoogleとMy Lifeの予定は削除しません。'))return;syncEpoch++;syncToken='';clearTimeout(syncTimer);try{localStorage.removeItem(SYNC_TOKEN);syncState.remote=[];syncStore();}catch{}closeModal();syncStatus('未接続');}
function syncExternal(date){if(!syncToken)return [];return syncState.remote.flatMap(g=>{const a=syncDayOf(g.start),b=syncDayOf(g.end);if(!a||!b)return [];const allDay=!!g.start.date;const last=allDay||g.end.dateTime&&syncJST(g.end.dateTime).slice(11,16)==='00:00'?syncDay(b,-1):b;if(date<a||date>last)return [];return [{id:'google:'+g.id,title:g.summary||'（タイトルなし）',memo:g.description||'',room:g.location||'',date,kind:'event',allDay,start:!allDay&&date===a?syncJST(g.start.dateTime).slice(11,16):'',end:!allDay&&date===b?syncJST(g.end.dateTime).slice(11,16):'',google:true}];});}
function syncEditExternal(id){const g=syncState.remote.find(x=>'google:'+x.id===id);if(!g)return;const safe=syncSafe(g)&&!g.extendedProperties?.private?.myLifeSource&&!!syncRemoteRecord(g,{})&&!(g.description||'').includes('<');const view=`<p class="muted">Googleカレンダー</p><p>${e(syncDayOf(g.start))} 〜 ${e(syncDayOf(g.end))}</p><p class="preline">${e(g.description||'')}</p>`;
 if(!safe){openModal(g.summary||'Googleの予定',view+'<p class="muted">この予定はGoogleカレンダーまたはiPhone側で編集してください。</p>');return;}
 const r=syncRemoteRecord(g,{});openModal('Googleの予定を編集',field('予定名','title',r.title,'text','required maxlength="200"')+field('日付','date',r.date,'date','required')+checkField('終日予定','allDay',r.allDay)+`<div class="two">${field('開始','start',r.start,'time')}${field('終了','end',r.end,'time')}</div>`+area('メモ','memo',r.memo),async f=>{const title=String(f.get('title')||'').trim(),date=f.get('date'),allDay=f.has('allDay'),start=allDay?'':f.get('start'),end=allDay?'':f.get('end');if(!title||!dateOK(date)||end&&!start||start&&end===start)return toast('日付・時刻を確認してください');try{const edited=await syncRequest('/api/events/'+encodeURIComponent(g.id),'PATCH',syncBody(title,f.get('memo'),'',date,start,end,allDay),g.etag);syncState.remote=syncState.remote.map(x=>x.id===g.id?edited:x);syncStore();closeModal();render();syncQueue();toast('Googleの予定を更新しました');}catch{toast('更新できませんでした。再同期してからお試しください。');}},{remove:async()=>{if(!confirm('Googleカレンダーからもこの予定を削除しますか？'))return;try{await syncRequest('/api/events/'+encodeURIComponent(g.id),'DELETE',undefined,g.etag);syncState.remote=syncState.remote.filter(x=>x.id!==g.id);syncStore();closeModal();render();syncQueue();toast('削除しました');}catch{toast('削除できませんでした。再同期してください。');}}});}

function syncDisconnectForRestore(){syncEpoch++;syncToken='';clearTimeout(syncTimer);localStorage.removeItem(SYNC_TOKEN);syncState.links={};syncState.remote=[];syncState.last=0;syncStore();syncMessage='バックアップ復元後は再接続が必要';}
// CalDAV is intentionally independent of Google sync and backup data.
const davColors=[...colors,'#95d66a','#c34e76'];
let davAccounts=[],davCache=new Map(),davStatus=new Map(),davLast='',davBusy=false,davTimer=0,davGeneration=0,davSeenToken='';
const davErrors={host_not_allowed:'この接続先はWorkerで許可されていません。',invalid_url:'HTTPSのカレンダーURLを確認してください。',caldav_auth_failed:'ユーザー名・パスワードまたはアクセス権限を確認してください。',redirect_not_allowed:'転送先ではなく正式なカレンダーURLを指定してください（末尾の / も確認）。',caldav_report_failed:'CalDAVの読み取りに対応していないか、URLが異なります。',caldav_unreachable:'カレンダーサーバーに接続できません。',calendar_too_large:'予定が多すぎます。',account_limit:'登録上限は8件です。',not_found:'Workerの更新を確認してください。',unauthorized:'Googleカレンダー連携から端末を再接続してください。',permission_required:'外部サービス連携の許可を確認してください。',invalid_calendar_xml:'カレンダー応答を読み取れません。',invalid_account:'入力内容を確認してください。'};
const davMessage=err=>davErrors[err.message]||'通信または読み取りに失敗しました。';
function davWindow(){const m=UI.page==='schedule'?getCal('schedule').month:month(today()),[y,n]=m.split('-').map(Number),first=new Date(y,n-1,1,12),last=new Date(y,n,0,12);return {from:syncDay(ds(first),-first.getDay()),to:syncDay(ds(last),7-last.getDay())};}
function davDate(value,params){const m=String(value||'').match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})(Z)?)?$/);if(!m)return null;const date=m[1]+'-'+m[2]+'-'+m[3];if(!dateOK(date))return null;if(!m[4])return {date};const time=m[4]+':'+m[5]+':'+m[6];if(!timeOK(time.slice(0,5))||Number(m[6])>59)return null;const tz=params.match(/(?:^|;)TZID="?([^;"\r\n]+)"?/i)?.[1];if(!m[7]&&tz&&!['Asia/Tokyo','Japan','UTC','Etc/UTC','GMT'].includes(tz))return null;const iso=date+'T'+time+(m[7]||['UTC','Etc/UTC','GMT'].includes(tz)?'Z':'+09:00');return Number.isFinite(Date.parse(iso))?{dateTime:new Date(iso).toISOString()}:null;}
const davUnescape=s=>String(s||'').replace(/\\([nN,;\\])/g,(_,c)=>/[nN]/.test(c)?'\n':c);
function davParse(xml,account,from,to){
 if(typeof xml!=='string'||/<!DOCTYPE|<!ENTITY/i.test(xml))throw Error('invalid_calendar_xml');
 const doc=new DOMParser().parseFromString(xml,'application/xml');if(doc.querySelector('parsererror')||doc.documentElement.localName!=='multistatus'||doc.documentElement.namespaceURI!=='DAV:')throw Error('invalid_calendar_xml');
 const result=[],seen=new Set();let skipped=0;
 for(const response of Array.from(doc.getElementsByTagNameNS('DAV:','response'))){
  const props=Array.from(response.getElementsByTagNameNS('DAV:','propstat'));
  const good=props.filter(p=>/\s200(?:\s|$)/.test(p.getElementsByTagNameNS('DAV:','status')[0]?.textContent||''));
  const parts=good.flatMap(p=>Array.from(p.getElementsByTagNameNS('urn:ietf:params:xml:ns:caldav','calendar-data')));
  if(!parts.length){skipped++;continue;}
  for(const part of parts){
   const lines=part.textContent.replace(/\r\n|\r/g,'\n').replace(/\n[ \t]/g,'').split('\n');let fields=null,depth=0;
   for(const line of lines){
    if(line==='BEGIN:VEVENT'){fields={};depth=1;continue;}
    if(!fields)continue;
    if(line.startsWith('BEGIN:')){depth++;continue;}
    if(line.startsWith('END:')&&line!=='END:VEVENT'){depth--;continue;}
    if(line==='END:VEVENT'){
     const f=fields;fields=null;depth=0;
     if(f.STATUS?.value==='CANCELLED')continue;
     // RFC 4791 expand should remove recurrence rules. Never silently invent instances.
     if(f.RRULE||f.RDATE||f.EXRULE||f.EXDATE){skipped++;continue;}
     const start=davDate(f.DTSTART?.value,f.DTSTART?.params||'');let end=f.DTEND?davDate(f.DTEND.value,f.DTEND.params):null;
     if(!start||f.DTEND&&!end){skipped++;continue;}
     if(!end&&f.DURATION){const d=f.DURATION.value.match(/^P(?:(\d+)W|(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?)$/);if(!d){skipped++;continue;}const sec=Number(d[1]||0)*604800+Number(d[2]||0)*86400+Number(d[3]||0)*3600+Number(d[4]||0)*60+Number(d[5]||0);if(start.date){if(sec%86400){skipped++;continue;}end={date:syncDay(start.date,sec/86400)};}else end={dateTime:new Date(Date.parse(start.dateTime)+sec*1000).toISOString()};}
     if(!end)end=start.date?{date:syncDay(start.date,1)}:{dateTime:start.dateTime};
     const a=syncDayOf(start),b=syncDayOf(end);if(!a||!b||!!start.date!==!!end.date||Date.parse(start.date||start.dateTime)>Date.parse(end.date||end.dateTime)){skipped++;continue;}
     const allDay=!!start.date,last=(allDay||end.dateTime&&end.dateTime!==start.dateTime&&syncJST(end.dateTime).slice(11,19)==='00:00:00')?syncDay(b,-1):b;
     if(last<from||a>=to)continue;
     const key=JSON.stringify([f.UID?.value||part.textContent.slice(0,100),f['RECURRENCE-ID']?.value||'',start,end]);if(seen.has(key))continue;seen.add(key);
     result.push({id:'dav:'+account.id+':'+result.length,title:davUnescape(f.SUMMARY?.value).slice(0,300)||'（タイトルなし）',room:davUnescape(f.LOCATION?.value).slice(0,300),memo:davUnescape(f.DESCRIPTION?.value).slice(0,4000),a,b,last,allDay,start:allDay?'':syncJST(start.dateTime).slice(11,16),end:allDay?'':syncJST(end.dateTime).slice(11,16)});continue;
    }
    if(depth!==1)continue;const m=line.match(/^([A-Z0-9-]+)((?:;[^:]*)?):(.*)$/i);if(m)fields[m[1].toUpperCase()]={params:m[2],value:m[3]};
   }
  }
 }
 return {result,skipped,from,to};
}
function davExternal(date){if(!syncToken||davSeenToken!==syncToken)return [];return davAccounts.filter(a=>a.enabled).flatMap(a=>{const c=davCache.get(a.id);if(!c||date<c.from||date>=c.to)return [];return c.result.filter(x=>date>=x.a&&date<=x.last).map(x=>({...x,kind:'caldav',date,accountName:a.name,color:a.color,start:date===x.a?x.start:'',end:date===x.b?x.end:''}));});}
function davType(a){if(a.kind==='gds')return {name:a.calendar,color:GDS_CALENDARS[a.calendar]};return a.kind==='caldav'?{name:a.accountName,color:davColors.includes(a.color)?a.color:colors[0]}:eventTypes[a.kind];}
function davDetail(id,date){const x=davExternal(date).find(a=>a.id===id);if(!x)return;openModal(x.title,`<p class="muted">${e(x.accountName)} ・ 読み取り専用</p><p>${e(shortDate(date))} ${e(x.allDay?'終日':[x.start,x.end].filter(Boolean).join('〜'))}</p>${x.room?`<p>${e(x.room)}</p>`:''}${x.memo?`<p class="preline">${e(x.memo)}</p>`:''}`);}
function davReset(){davGeneration++;davSeenToken=syncToken;davAccounts=[];davCache.clear();davStatus.clear();davLast='';clearTimeout(davTimer);}
function davQueue(force=false){if(davSeenToken!==syncToken)davReset();if(!syncToken||!['home','schedule','settings'].includes(UI.page))return;const w=davWindow(),key=w.from+'|'+w.to;if(!force&&key===davLast)return;clearTimeout(davTimer);davTimer=setTimeout(()=>davRefresh(force),180);}
async function davRefresh(force=false){if(!syncToken)return;if(davSeenToken!==syncToken)davReset();if(davBusy){davTimer=setTimeout(()=>davRefresh(force),1000);return;}const w=davWindow(),key=w.from+'|'+w.to;if(!force&&key===davLast)return;davBusy=true;davLast=key;const epoch=davGeneration,token=syncToken,live=()=>epoch===davGeneration&&token===syncToken;try{const list=await syncRequest('/api/caldav');if(!live())return;davAccounts=Array.isArray(list.accounts)?list.accounts:[];const keep=new Set(davAccounts.map(a=>a.id));for(const id of davCache.keys())if(!keep.has(id))davCache.delete(id);await Promise.all(davAccounts.filter(a=>a.enabled).map(async a=>{try{const p=new URLSearchParams(w);const {xml}=await syncRequest('/api/caldav/'+a.id+'/events?'+p);if(!live())return;const c=davParse(xml,a,w.from,w.to);davCache.set(a.id,c);davStatus.set(a.id,c.skipped?'一部の予定は未対応（'+c.skipped+'件）':'更新済み');}catch(err){if(live())davStatus.set(a.id,davMessage(err));}}));}catch(err){if(live())davStatus.set('_list',davMessage(err));}finally{davBusy=false;if(live()){if(!modal.open&&['home','schedule','settings'].includes(UI.page))render();if(davWindow().from+'|'+davWindow().to!==key)davQueue();}}}
function davManage(){if(!syncToken)return openModal('外部カレンダー',`<p>まずGoogleカレンダー連携で、この端末を認証してください。</p>${btn('Googleカレンダー連携','sync-open','secondary wide')}`);openModal('外部カレンダー管理',`<p class="muted">CalDAV（読み取り専用）。Googleには転送しません。</p>${davStatus.has('_list')?`<p class="warning">${e(davStatus.get('_list'))}</p>`:''}${davAccounts.map(a=>`<button type="button" class="press-row" data-act="dav-edit" data-id="${e(a.id)}"><span class="color-dot" ${accent(davType({kind:'caldav',color:a.color}).color)}></span><span class="grow wrap">${e(a.name)}<br><span class="muted">${e(a.enabled?(davStatus.get(a.id)||'取得待ち'):'非表示')}</span></span>${icon('right')}</button>`).join('')||'<p class="muted">まだ外部カレンダーがありません。</p>'}<div class="stack" style="margin-top:12px">${btn('＋ CalDAVを追加','dav-add','primary wide')}${btn('今すぐ更新','dav-refresh','secondary wide')}</div>`);}
function davAdd(){if(!syncToken)return davManage();openModal('CalDAVを追加',`<p class="muted">カレンダー単位のHTTPS URLを指定します。専用の読み取り用アカウントを推奨します。認証情報はCloudflare D1に暗号化保存されます。</p>`+field('カレンダー名','name','','text','required maxlength="80"')+field('CalDAV URL','url','','url','required maxlength="2048" autocomplete="off"')+field('ユーザー名','username','','text','required autocomplete="off" autocapitalize="none"')+field('パスワード','password','','password','required autocomplete="new-password"')+select('表示色','color',davColors.map((c,i)=>[c,[...colorNames,'黄緑','濃いピンク'][i]]),davColors[8])+checkField('管理者から外部クラウドでの取得・認証情報保存の許可を得ています','permission',false),async f=>{if(!f.has('permission'))return toast('管理者の許可を確認してください。');const submit=form.querySelector('[type=submit]');if(submit?.disabled)return;if(submit)submit.disabled=true;try{const w=davWindow(),r=await syncRequest('/api/caldav','POST',{...w,name:f.get('name').trim(),url:f.get('url').trim(),username:f.get('username'),password:f.get('password'),color:f.get('color'),permission:true});davAccounts.push(r.account);try{const c=davParse(r.xml,r.account,w.from,w.to);davCache.set(r.account.id,c);davStatus.set(r.account.id,c.skipped?'一部未対応（'+c.skipped+'件）':'更新済み');}catch(err){davStatus.set(r.account.id,davMessage(err));}closeModal();render();davManage();toast('外部カレンダーを登録しました');davQueue(true);}catch(err){toast(davMessage(err));}finally{if(submit)submit.disabled=false;}},{save:'接続を確認して追加'});}
function davEdit(id){const a=davAccounts.find(x=>x.id===id);if(!a)return;openModal('外部カレンダー設定',field('カレンダー名','name',a.name,'text','required maxlength="80"')+select('表示色','color',davColors.map((c,i)=>[c,[...colorNames,'黄緑','濃いピンク'][i]]),a.color)+checkField('表示・自動取得する','enabled',a.enabled)+`<p class="muted">URL・認証情報の変更は登録解除後に再追加してください。解除しても元のカレンダーは変更されません。</p>`,async f=>{try{const r=await syncRequest('/api/caldav/'+id,'PATCH',{name:f.get('name').trim(),color:f.get('color'),enabled:f.has('enabled')});davAccounts=davAccounts.map(x=>x.id===id?r.account:x);if(!r.account.enabled)davCache.delete(id);closeModal();render();davManage();davQueue(true);}catch(err){toast(davMessage(err));}},{removeLabel:'登録解除',remove:async()=>{if(!confirm('My Lifeからこのカレンダーの登録と認証情報を削除しますか？ 元の予定は削除されません。'))return;try{await syncRequest('/api/caldav/'+id,'DELETE');davAccounts=davAccounts.filter(x=>x.id!==id);davCache.delete(id);davStatus.delete(id);closeModal();render();davManage();davQueue(true);}catch(err){toast(davMessage(err));}}});}
function davScheduleControls(){if(!syncToken)return '';return `<div class="row between" style="margin:0 0 12px"><span class="muted">${e(davAccounts.length?'外部カレンダー '+davAccounts.filter(a=>a.enabled).length+'件表示中':'外部カレンダー未登録')}</span>${btn('外部カレンダー管理','dav-manage','text-btn')}</div>`;}


// GDS shortcut import: local-only, independent of Google and direct CalDAV.
const GDS_KEY='my-life:gds-local:v1';
const GDS_CALENDARS=Object.freeze({'GDS Laboratory':'#95d66a','GDS Absence':'#c34e76'});
const gdsNames=Object.keys(GDS_CALENDARS);
function gdsEmpty(){return {rows:[],hidden:[],updated:{}};}
function gdsDate(v){
 if(typeof v!=='string')throw Error('日時が文字列ではありません。');
 if(dateOK(v))return {day:v,time:'',iso:v,dateOnly:true};
 const m=v.match(/^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2}):(\d{2})(?:\.\d{1,3})?(Z|[+-]\d{2}:\d{2})$/);
 if(!m||!dateOK(m[1])||!timeOK(m[2])||Number(m[3])>59||!Number.isFinite(Date.parse(v)))throw Error('日時は時刻付きISO 8601形式にしてください。');
 const j=syncJST(v);return {day:j.slice(0,10),time:j.slice(11,16),iso:new Date(v).toISOString(),dateOnly:false};
}
function gdsParse(raw){
 if(typeof raw!=='string'||raw.length>2000000)throw Error('データが大きすぎます。');
 let items;try{items=JSON.parse(raw.trim().replace(/^\uFEFF/,''));}catch{throw Error('JSONを読み込めません。ショートカットの括弧とカンマを確認してください。');}
 if(!Array.isArray(items)||items.length>5000)throw Error('予定の配列（最大5000件）を指定してください。');
 const unique=new Map();
 for(const [i,r] of items.entries()){
  if(!r||typeof r!=='object'||!gdsNames.includes(r.calendar)||typeof r.title!=='string'||r.title.length>1000)throw Error((i+1)+'件目の予定名またはカレンダー名を確認してください。');
  const a=gdsDate(r.start),b=gdsDate(r.end);
  if(a.dateOnly!==b.dateOnly||a.iso>b.iso)throw Error((i+1)+'件目の開始・終了日時を確認してください。');
  const allDay=a.dateOnly||r.allDay===true||r.allDay==='true';
  const last=b.day>a.day&&(allDay||b.time==='00:00'&&b.iso.slice(17,19)==='00')?syncDay(b.day,-1):b.day;
  const title=r.title.trim()||'（タイトルなし）',key=JSON.stringify([r.calendar,title,a.iso,b.iso,allDay]);
  unique.set(key,{calendar:r.calendar,title,start:a.iso,end:b.iso,allDay});
 }
 return {rows:[...unique.values()],duplicates:items.length-unique.size};
}
function gdsLoad(){try{const v=JSON.parse(localStorage.getItem(GDS_KEY)||'null');if(!v)return gdsEmpty();return {rows:gdsParse(JSON.stringify(v.rows)).rows,hidden:gdsNames.filter(n=>Array.isArray(v.hidden)&&v.hidden.includes(n)),updated:Object.fromEntries(gdsNames.filter(n=>typeof v.updated?.[n]==='string').map(n=>[n,v.updated[n]]))};}catch{return gdsEmpty();}}
let gdsState=gdsLoad();
function gdsSave(next){try{localStorage.setItem(GDS_KEY,JSON.stringify(next));gdsState=next;return true;}catch{toast('端末に保存できませんでした。');return false;}}
function gdsExternal(date){return gdsState.rows.flatMap((r,i)=>{
 if(gdsState.hidden.includes(r.calendar))return [];
 const a=gdsDate(r.start),b=gdsDate(r.end),last=b.day>a.day&&(r.allDay||b.time==='00:00'&&b.iso.slice(17,19)==='00')?syncDay(b.day,-1):b.day;
 if(date<a.day||date>last)return [];
 return [{id:'gds:'+i,kind:'gds',calendar:r.calendar,title:r.title,date,allDay:r.allDay,start:!r.allDay&&date===a.day?a.time:'',end:!r.allDay&&date===b.day?b.time:''}];
});}
function gdsDetail(id,date){const r=gdsState.rows[Number(id.slice(4))];if(!r)return;const a=gdsDate(r.start),b=gdsDate(r.end);openModal(r.title,`<p class="muted">${e(r.calendar)} ・ 読み取り専用</p><p style="margin-top:10px">${e(shortDate(a.day)+' '+a.time)} 〜 ${e(shortDate(b.day)+' '+b.time)}</p><p class="muted">iPhoneショートカットから取り込んだ予定です。元のカレンダーは変更しません。</p>`);}
function gdsScheduleControls(){return `<div class="pill-row">${gdsNames.map(n=>btn(e(n),'gds-toggle','pill filter '+(!gdsState.hidden.includes(n)?'active':''),`data-id="${e(n)}" ${accent(GDS_CALENDARS[n])} aria-pressed="${!gdsState.hidden.includes(n)}"`)).join('')}</div><div class="row between" style="margin-bottom:8px"><span class="muted">GDS ${gdsState.rows.length}件（端末内）</span>${btn('GDS取り込み','gds-manage','text-btn')}</div>`;}
function gdsToggle(n){if(!gdsNames.includes(n))return;const hidden=gdsState.hidden.includes(n)?gdsState.hidden.filter(x=>x!==n):[...gdsState.hidden,n];if(gdsSave({...gdsState,hidden})){render();if(modal.open)gdsManage();}}
function gdsManage(){openModal('GDSカレンダー連携',`<p class="muted">iPhoneのショートカットから予定を取り込みます。手動取り込みは端末内のみで動作します。自動連携は別途有効化が必要です。</p>${gdsNames.map(n=>`<button type="button" class="press-row" data-act="gds-toggle" data-id="${e(n)}"><span class="color-dot" ${accent(GDS_CALENDARS[n])}></span><span class="grow">${e(n)}<br><span class="muted">${gdsState.rows.filter(r=>r.calendar===n).length}件 ・ ${gdsState.hidden.includes(n)?'非表示':'表示中'}<br>${gdsState.updated[n]?'取込 '+e(new Date(gdsState.updated[n]).toLocaleString('ja-JP')):'未取込'}</span></span>${icon(gdsState.hidden.includes(n)?'plus':'check')}</button>`).join('')}<div class="stack" style="margin-top:12px">${btn('ショートカットを実行','gds-run','primary wide')}${btn('クリップボードから取り込む','gds-import','secondary wide')}${gdsState.rows.length?btn('端末内のGDS予定を消去','gds-clear','danger wide'):''}</div><p class="muted" style="margin-top:8px">手動方式では実行後にMy Lifeに戻って取り込んでください。直接CalDAVで同じカレンダーを登録している場合は片方を非表示にしてください。GDSデータは通常のバックアップには含まれません。</p>${gdsAutoControls()}`);}
function gdsImport(){openModal('GDS予定を取り込む',`<p class="muted">ショートカットでコピーしたJSONを貼り付けてください。外部送信は行いません。取り込み先はこの端末だけです。</p><div class="stack" style="margin:10px 0">${btn('クリップボードを読み込む','gds-paste','secondary wide')}</div>${area('予定データ（長押ししてペーストも可能）','gds-json','','required autocomplete="off" spellcheck="false" autocapitalize="off"') }<p class="muted">次の画面で件数を確認し、取り込むカレンダーの端末内データだけを置き換えます。</p>`,f=>{try{const parsed=gdsParse(f.get('gds-json'));gdsConfirm(parsed);}catch(err){toast(err.message);}},{save:'内容を確認'});}
async function gdsPaste(){const target=$('#f-gds-json');if(!target)return;try{const raw=await navigator.clipboard.readText();if(modal.open&&$('#f-gds-json')===target){target.value=raw;if(!raw)toast('クリップボードが空です。');}}catch{toast('入力欄を長押ししてペーストしてください。');}}
function gdsConfirm(parsed){const counts=gdsNames.map(n=>[n,parsed.rows.filter(r=>r.calendar===n).length]);openModal('GDS取り込み確認',`<p>取得した予定：${parsed.rows.length}件${parsed.duplicates?'（重複 '+parsed.duplicates+'件を除外）':''}</p><p class="muted" style="margin-top:8px">チェックしたカレンダーの端末内データを今回の結果で置き換えます。取得できていないカレンダーはチェックしないでください。元のiPhone・大学・Googleの予定は変更しません。</p>${counts.map(([n,count])=>checkField(n+'：'+count+'件（現在 '+gdsState.rows.filter(r=>r.calendar===n).length+'件）',n,count>0)).join('')}<p class="muted">ショートカットで取得した範囲のみ保存されます。0件のカレンダーを選ぶと、その端末内コピーは消去されます。</p>`,f=>{const chosen=gdsNames.filter(n=>f.has(n));if(!chosen.length)return toast('取り込むカレンダーを選んでください。');const next={...gdsState,rows:[...gdsState.rows.filter(r=>!chosen.includes(r.calendar)),...parsed.rows.filter(r=>chosen.includes(r.calendar))],updated:{...gdsState.updated}};for(const n of chosen)next.updated[n]=new Date().toISOString();if(gdsSave(next)){closeModal();render();toast('GDS予定を取り込みました。');gdsManage();}},{save:'取り込む'});}
function gdsClear(){if(!confirm('この端末に保存したGDS予定だけを消去しますか？'))return;if(gdsSave(gdsEmpty())){render();gdsManage();toast('端末内のGDS予定を消去しました。');}}

// Optional GDS cloud snapshot polling. Never writes GDS to Google.
const GDS_AUTO_KEY='my-life:gds-auto:v1';
let gdsAuto=false;try{gdsAuto=localStorage.getItem(GDS_AUTO_KEY)==='on';}catch{}
let gdsAutoBusy=false,gdsAutoEpoch=0,gdsAutoMessage='未取得';
function gdsAutoSet(value){try{localStorage.setItem(GDS_AUTO_KEY,value?'on':'off');gdsAuto=value;gdsAutoEpoch++;return true;}catch{toast('設定を保存できませんでした。');return false;}}
function gdsAutoToggle(){
 if(gdsAuto){if(gdsAutoSet(false)){gdsAutoMessage='停止中';gdsManage();}return;}
 if(!syncToken){toast('先にGoogleカレンダー連携を設定してください。');return;}
 if(!confirm('研究室の管理者から予定データのCloudflareへの保存許可を得ていますか？ 許可がある場合のみ有効にしてください。'))return;
 if(gdsAutoSet(true)){closeModal();gdsAutoRefresh(true);}
}
async function gdsAutoRefresh(manual=false){
 if(!gdsAuto||!syncToken||gdsAutoBusy||(!manual&&(document.visibilityState!=='visible'||modal.open)))return;
 gdsAutoBusy=true;const epoch=gdsAutoEpoch,token=syncToken;
 const live=()=>gdsAuto&&gdsAutoEpoch===epoch&&syncToken===token;
 try{
  const res=await syncRequest('/api/gds-snapshot','GET',undefined,undefined,token);
  if(!live())return;
  if(res.status==='empty'){gdsAutoMessage='送信待ち';if(manual)toast('ショートカットからの送信待ちです。');return;}
  if(res.status!=='ok'||!Array.isArray(res.calendars)||res.calendars.length!==2||!gdsNames.every(n=>res.calendars.includes(n))||!Number.isFinite(Date.parse(res.updated)))throw Error('invalid_snapshot');
  const parsed=gdsParse(JSON.stringify(res.events));
  if(modal.open)return;
  const updated=new Date(res.updated).toISOString();
  // Preserve manually imported calendars if their data is newer than this snapshot.
  const chosen=gdsNames.filter(n=>!Number.isFinite(Date.parse(gdsState.updated[n]))||Date.parse(updated)>Date.parse(gdsState.updated[n]));
  if(chosen.length){const next={...gdsState,rows:[...gdsState.rows.filter(r=>!chosen.includes(r.calendar)),...parsed.rows.filter(r=>chosen.includes(r.calendar))],updated:{...gdsState.updated}};for(const n of chosen)next.updated[n]=updated;if(!gdsSave(next))throw Error('save_failed');}
  gdsAutoMessage='最終送信 '+new Date(updated).toLocaleString('ja-JP');
  if(manual)toast('GDS予定を確認しました。');
 }catch(err){if(live()){gdsAutoMessage=err.status===403?'サーバー側が未有効':err.status===404?'Workerの更新を確認':err.status===401?'再接続が必要':'取得失敗（前回の予定を保持）';if(manual)toast(gdsAutoMessage);}}
 finally{gdsAutoBusy=false;if(live()&&!modal.open&&['home','schedule','settings'].includes(UI.page))render();}
}
async function gdsAutoDelete(){
 if(!syncToken)return toast('Googleカレンダー連携が必要です。');
 if(!confirm('先にショートカットの自動送信を停止してください。Cloudflare上のGDS予定コピーを削除しますか？ 端末内の予定は残ります。'))return;
 try{if(!gdsAutoSet(false))return;await syncRequest('/api/gds-snapshot','DELETE');gdsAutoMessage='サーバーから削除済み';gdsManage();toast('サーバー上のGDSコピーを削除しました。');}catch{toast('削除に失敗しました。接続を確認してください。');}
}
function gdsAutoControls(){return `<div class="divider"></div><h3>1時間おきの自動連携</h3><p class="muted" style="margin:6px 0">研究室の許可がある場合のみ使用。iPhoneからCloudflareに予定名・日時・カレンダー名を送信し、暗号化して最新1回分を保存します。大学のパスワードは不要です。</p><p class="muted">${e(gdsAuto?'自動取得：'+gdsAutoMessage:'自動取得：オフ')}</p><div class="stack" style="margin:10px 0">${btn(gdsAuto?'自動取得を停止':'自動取得を有効にする','gds-auto-toggle','secondary wide')}${gdsAuto?btn('今すぐ取得','gds-auto-now','secondary wide'):''}${btn('サーバー上のGDSコピーを削除','gds-auto-delete','danger wide')}</div><p class="muted">1時間ごとの送信はiPhoneのオートメーションで設定します。My Lifeは起動時と使用中に最新コピーを確認します。手動のクリップボード取り込みも利用できます。</p>`;}

// v1.4.1 — Local contextual planning assistant. No external inference or automatic data sharing.
// Unified assistant: deterministic local data queries and confirmed edits; generation is isolated.
const aiTopics=['weather','events','free','tasks','plan','shopping','wishes','gym','shifts','classes','notes','gds','summary','overlap','todo','search','stats'];
const aiLabel={events:'予定',tasks:'課題',classes:'授業',shifts:'バイト',shopping:'買い物リスト',wishes:'欲しいものリスト',notes:'メモ',gym:'ジム',gds:'GDS',weather:'天気'};
const aiShiftDay=(d,n)=>{const t=dt(d);t.setDate(t.getDate()+n);return ds(t);};
const aiRangeDays=(a,b)=>{const out=[];for(let d=a;d<=b&&out.length<366;d=aiShiftDay(d,1))out.push(d);return out;};
const aiNorm=s=>String(s??'').normalize('NFKC').toLowerCase().trim().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
const aiQuote=s=>[...s.matchAll(/[「『“\"＂]([^」』”\"＂]+)[」』”\"＂]/g)].map(m=>m[1].trim());

const AI_LOCAL_KEY='my-life:assistant:v1';
const aiBlank=()=>({id:uid(),title:'新しい会話',messages:[]});
function aiLoad(){try{const raw=JSON.parse(localStorage.getItem(AI_LOCAL_KEY)||'null');if(!raw||!Array.isArray(raw.chats))return null;const chats=raw.chats.filter(c=>c&&typeof c.id==='string'&&Array.isArray(c.messages)).slice(0,30).map(c=>({id:c.id.slice(0,100),title:String(c.title||'新しい会話').slice(0,60),context:aiValidContext(c.context),messages:c.messages.filter(m=>m&&['user','assistant'].includes(m.role)&&typeof m.text==='string').slice(-60).map(m=>({role:m.role,text:m.text.slice(0,12000),...(m.source==='local-chat'?{source:'local-chat'}:{})}))}));return chats.length?{chats,active:chats.some(c=>c.id===raw.active)?raw.active:chats[0].id}:null;}catch{return null;}}
const aiInitial=aiBlank();let aiState=aiLoad()||{chats:[aiInitial],active:aiInitial.id};let aiDraft='';
const aiCurrent=()=>aiState.chats.find(c=>c.id===aiState.active)||aiState.chats[0];
function aiSave(){try{localStorage.setItem(AI_LOCAL_KEY,JSON.stringify(aiState));}catch{toast('会話履歴を保存できませんでした。');}}
function aiWeather(q,day){
 const w=data.settings.weather,c=weatherCache(),j=jmaCache(),d=c?.payload?.daily,h=c?.payload?.hourly,i=d?.time?.indexOf(day)??-1;
 const jd=jmaUsable(j)?j.days.find(x=>x.date===day):null;
 const period=/午前|朝/.test(q)?[6,12,'午前']:/午後|昼/.test(q)?[12,18,'午後']:/夜|夕方/.test(q)?[18,24,'夜']:[0,24,''];
 const [from,to,part]=period, lines=[`${w.name}　${shortDate(day)}${part?' '+part:''}の予報`];
 if(!w.enabled)return '天気表示がオフになっています。設定 → ホーム画面の天気をオンにすると、予報を確認できます。';
 const valid=v=>Number.isFinite(v)&&v>=0&&v<=100;
 const slots=jmaUsable(j)?j.pops.filter(x=>jstDate(x.start)===day&&Number(jstParts(x.start).slice(11,13))>=from&&Number(jstParts(x.start).slice(11,13))<to):[];
 const hourly=(h?.time||[]).map((t,k)=>({t,k,hour:Number(t.slice(11,13))})).filter(x=>x.t.slice(0,10)===day&&x.hour>=from&&x.hour<to);
 const hourlyP=hourly.map(x=>h.precipitation_probability?.[x.k]).filter(valid), hp=hourlyP.length?Math.max(...hourlyP):null;
 if(!jd&&i<0&&!slots.length)return `${lines[0]}は取得できませんでした。通信状況や予報の対象期間（最大7日間）を確認してください。`;
 if(jd)lines.push('一日の天気：'+jmaCondition(jd.text).label+'（気象庁）');else if(i>=0)lines.push('一日の天気：'+weatherIcon(d.weather_code?.[i])[1]+'（Open-Meteo）');
 if(i>=0){const hi=d.temperature_2m_max?.[i],lo=d.temperature_2m_min?.[i];if(Number.isFinite(hi)&&Number.isFinite(lo))lines.push(`最高 ${Math.round(hi)}℃／最低 ${Math.round(lo)}℃（一日）`);}
 if(day===today()&&!part&&c?.payload?.current?.time?.slice(0,10)===day&&Number.isFinite(c.payload.current.temperature_2m))lines.push(`取得時の気温：${Math.round(c.payload.current.temperature_2m)}℃（${c.payload.current.time.slice(11,16)}）`);
 if(slots.length){lines.push('降水確率（気象庁・取得できた時間帯）',...slots.map(x=>`${timeRange(x.start,x.end)}：${x.value}%`));}
 if(hp!==null)lines.push(`降水確率（Open-Meteo・${part||'一日'}の1時間予報の最大）：${hp}%`);else if(!slots.length&&!part&&i>=0&&valid(d.precipitation_probability_max?.[i]))lines.push(`降水確率（Open-Meteo・1時間予報の最大）：${d.precipitation_probability_max[i]}%`);else if(!slots.length)lines.push('降水確率：取得できませんでした。');
 if(/傘|雨/.test(q)){const values=[...slots.map(x=>x.value).filter(valid),...(hp===null?[]:[hp])];const v=values.length?Math.max(...values):null;lines.push(v===null?'傘の判断に必要な予報がありません。出発前に確認してください。':v>=40?'雨の可能性があるので、折りたたみ傘があると便利です。': '取得した範囲では降水確率は低めです。出発前にも予報を確認してください。');}
 if((jd||slots.length)&&(JMA.error||Date.now()-j.fetched>3600000)||c&&weatherStale(c))lines.push('※ 前回取得した予報を含みます。最新情報と異なる場合があります。');
 lines.push('予報は変わる場合があります。');return lines.join('\n');
}
function aiDate(q){const explicit=q.match(/(?:^|\D)(\d{4})[-/年](\d{1,2})[-/月](\d{1,2})日?(?!\d)/);if(explicit){const s=`${explicit[1]}-${pad(explicit[2])}-${pad(explicit[3])}`;return dateOK(s)?s:'invalid';}const d=dt(today());const md=q.match(/(\d{1,2})月(\d{1,2})日/);if(md){const s=`${d.getFullYear()}-${pad(md[1])}-${pad(md[2])}`;return dateOK(s)?s:'invalid';}if(/明後日|あさって/.test(q))return aiShiftDay(today(),2);if(/明日|あした/.test(q))return aiShiftDay(today(),1);if(/昨日|きのう/.test(q))return aiShiftDay(today(),-1);if(/今日|きょう|本日/.test(q))return today();return '';}
function aiRange(q){const natural=aiNaturalDate(aiNumberText(q)),day=natural.date||aiDate(q);if(day==='invalid')return {invalid:true};if(day&&natural.raw){const tail=q.slice(natural.at+natural.raw.length),next=aiNaturalDate(tail);if(dateOK(next.date)&&next.date>=day&&/^\s*から/.test(tail)&&/まで/.test(tail))return {day,last:next.date,explicit:true};}if(day&&!/1週間|7日間/.test(q))return {day,last:day,explicit:true};if(/今月|先月|来月/.test(q)){const t=dt(today());t.setDate(1);t.setMonth(t.getMonth()+(/今月/.test(q)?0:/先月/.test(q)?-1:/来月/.test(q)?1:0));const from=ds(t);t.setMonth(t.getMonth()+1);t.setDate(0);return {day:from,last:ds(t),explicit:true};}if(/今週|来週|先週/.test(q)){const t=dt(today()),delta=(t.getDay()+6)%7;const from=aiShiftDay(today(),-delta+(/来週/.test(q)?7:/先週/.test(q)?-7:0));return {day:from,last:aiShiftDay(from,6),explicit:true};}if(/1週間|7日間/.test(q)){const from=day||today();return {day:from,last:aiShiftDay(from,6),explicit:true};}const wd=q.match(/([日月火水木金土])曜日/);if(!day&&wd){const n=['日','月','火','水','木','金','土'].indexOf(wd[1]);const from=aiShiftDay(today(),(n-dt(today()).getDay()+7)%7);return {day:from,last:from,explicit:true};}return day?{day,last:day,explicit:true}:null;}
function aiValidContext(c){if(!c||!dateOK(c.day)||!aiTopics.includes(c.topic))return null;return {day:c.day,last:dateOK(c.last)&&c.last>=c.day&&c.last<=aiShiftDay(c.day,365)?c.last:c.day,topic:c.topic,query:typeof c.query==='string'?c.query.slice(0,300):'',explicit:!!c.explicit};}
function aiIntent(q){if(/(?:とは[？?。]*$|の意味|の仕組み|の作り方|書き方|解き方|プログラムの|勉強のコツ|一般的な)/.test(q)&&!/(?:私の|自分の|今日|明日|来週|今週|今月|登録|リスト|GDS)/i.test(q))return '';if(/横断検索|まとめて検索|全部探|全体から|関連する情報|を検索|を探して/.test(q))return 'search';if(/天気|予報/.test(q)&&/予定|時間割|授業|課題|バイト/.test(q)&&/と|まとめ|一緒/.test(q))return 'summary';if(/重複|重なっ|かぶっ|被っ/.test(q))return 'overlap';if(/やること|タスク一覧|to\s*do/i.test(q))return 'todo';if(/まとめ|一日の情報|1日の情報|全部教えて/.test(q)&&/今日|明日|今週|来週|昨日|明後日|予定|生活|1週間/.test(q))return 'summary';if(/ジム.*(?:バイト|勤務)|(?:バイト|勤務).*ジム|生活記録|生活.*集計/.test(q))return 'stats';if(/空き|空いて|暇な時間|空く時間/.test(q))return 'free';if(/スケジュール.*(?:考え|提案|立て)|予定.*(?:立て|提案)|(?:今日|明日|今週|来週).*計画/.test(q))return 'plan';if(/天気|予報|降水|傘|気温|最高気温|最低気温|晴れ|曇り|寒い|暑い|雨.*(?:降|必要)|雪.*降/.test(q))return 'weather';if(/GDS|Laboratory|Absence|輪講|研究室.*(?:予定|不在|カレンダー)/i.test(q))return 'gds';if(/欲しいもの|ほしいもの|ウィッシュ/.test(q))return 'wishes';if(/買い物|買うもの|未購入/.test(q))return 'shopping';if(/ジム/.test(q))return 'gym';if(/バイト|シフト|勤務時間/.test(q))return 'shifts';if(/課題|提出|宿題/.test(q))return 'tasks';if(/時間割|授業|[1-8]限/.test(q))return 'classes';if(/メモ/.test(q))return 'notes';if(/予定|カレンダー|スケジュール/.test(q))return 'events';return '';}
function aiResolve(q,c){const text=aiNumberText(q).trim(),range=aiRange(text),prev=aiValidContext(c?.context),topic=aiIntent(text);if(range?.invalid)return {invalid:true,text};const follow=!!prev&&(/^(じゃあ|では|それなら|その日|その週|そのあと|次は|あと|で[、,]|その|続き|午前|午後|夜|夕方|何時|何件|何回|どのくらい|もう少し)/.test(text)||!!range&&!topic||topic==='weather'&&prev.topic==='weather'&&/傘|降水|雨|気温|最高|最低/.test(text));const inherited=follow&&!range;const t=topic||(follow?prev.topic:'');const r=range||(inherited?prev:null);return {topic:t,day:r?.day||today(),last:r?.last||today(),explicit:!!(r?.explicit),query:topic&&topic!==prev?.topic?text:follow?prev.query||text:text,text};}
function aiEvents(day){return [...allEvents(day,Object.keys(eventTypes)),...davExternal(day),...gdsExternal(day)].sort((a,b)=>(a.start||'').localeCompare(b.start||'')||a.title.localeCompare(b.title,'ja'));}
const aiEventText=a=>`${a.allDay?'終日':a.start||'時刻未定'}${!a.allDay&&a.end?'〜'+a.end:''}　${a.title}${a.kind==='gds'?' ['+a.calendar+']':a.kind==='caldav'?' ['+a.accountName+']':a.google?' [Google]':''}${a.room?'（'+a.room+'）':''}`;
function aiTasks(){return data.tasks.filter(t=>t.status!=='done').slice().sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999')||(a.time||'23:59').localeCompare(b.time||'23:59'));}
const aiMin=t=>Number(t.slice(0,2))*60+Number(t.slice(3));
const aiHM=n=>`${pad(Math.floor(n/60))}:${pad(n%60)}`;
const aiDuration=n=>`${Math.floor(n/60)}時間${n%60?n%60+'分':''}`;
const aiList=(rows,fn,max=35)=>rows.length?rows.slice(0,max).map(fn).join('\n')+(rows.length>max?`\n…残り${rows.length-max}件は各管理画面で確認してください。`:''):'該当する情報はありません。';
const aiScope='※ 端末に登録・取得済みの予定（Google、表示中のGDS・CalDAVを含む）が対象。外部カレンダーの未同期分は含みません。';
function aiBusy(day,rows=aiEvents(day)){
 const busy=[],unknown=[];for(const a of rows){if(a.kind==='task'||a.calendar==='GDS Absence')continue;if(a.allDay){busy.push({s:0,t:1440,a});continue;}if(!timeOK(a.start)||!timeOK(a.end)||a.start===a.end){unknown.push(a);continue;}const s=aiMin(a.start),t=aiMin(a.end);if(t<s&&['event','shift'].includes(a.kind)&&!a.google)busy.push({s,t:1440,a});else if(t>s)busy.push({s,t,a});else unknown.push(a);}
 for(const a of aiEvents(aiShiftDay(day,-1))){if(['event','shift'].includes(a.kind)&&!a.google&&!a.allDay&&timeOK(a.start)&&timeOK(a.end)&&a.end<a.start)busy.push({s:0,t:aiMin(a.end),a});}return {busy:busy.sort((x,y)=>x.s-y.s||x.t-y.t),unknown};}
function aiGaps(day,minimum=30){const {busy,unknown}=aiBusy(day);let cursor=9*60,gaps=[];for(const {s,t} of busy){const a=Math.max(540,s),b=Math.min(1260,t);if(b<=a)continue;if(a-cursor>=minimum)gaps.push([cursor,a]);cursor=Math.max(cursor,b);}if(1260-cursor>=minimum)gaps.push([cursor,1260]);return {gaps,unknown};}
function aiTaskRows(ctx){const tasks=aiTasks();return ctx.explicit?tasks.filter(t=>t.due&&t.due>=ctx.day&&t.due<=ctx.last):tasks;}
function aiTaskText(t){return `・${t.title} — ${t.due?shortDate(t.due)+(t.time?' '+t.time:''):'期限未設定'}${t.due&&t.due<today()?'（期限超過）':''}`;}
function aiShiftStats(days){let minutes=0,unknown=0,count=0;for(const day of days)for(const r of data.shifts){const a=occurrence(r,day);if(!a)continue;count++;if(timeOK(a.start)&&timeOK(a.end)&&a.start!==a.end)minutes+=(aiMin(a.end)-aiMin(a.start)+1440)%1440;else unknown++;}return `バイト：${count}回、登録上の勤務時間 ${aiDuration(minutes)}${unknown?`（時刻不明 ${unknown}件を除く）`:''}。休憩時間は未控除。`;}
function aiSearch(q,ctx){let term=aiQuote(q)[0]||q.replace(/横断検索|まとめて検索|全部探して|を検索(?:して)?|を探して|関連する情報|に関係する情報|全体から|検索|探して|ください|[？?。]/g,'').replace(/^(?:メモ|予定|課題|GDS)(?:で|から)/i,'').replace(/(?:の|を|に関係する|に関連する|について|を全部)$/,'').trim();if(!term)return '検索語を「輪講」を横断検索、のように指定してください。';const n=aiMatchText(term),hits=[];const labels={tasks:'課題',classes:'時間割',events:'予定',shifts:'バイト',shopping:'買い物',wishes:'欲しいもの',notes:'メモ'};for(const [k,l] of Object.entries(labels)){for(const a of data[k])if([a.title,a.subject,a.memo,a.body,a.room,a.teacher].some(v=>aiMatchText(v??'').includes(n)))hits.push(`${l}：${a.title||'無題'}${a.due?' '+a.due:a.date?' '+a.date:''}${k==='notes'&&a.body?' — '+a.body.slice(0,120):''}`);}const externalDays=ctx.explicit?aiRangeDays(ctx.day,ctx.last):aiRangeDays(aiShiftDay(today(),-30),aiShiftDay(today(),90));const seen=new Set();for(const day of externalDays)for(const a of [...syncExternal(day),...davExternal(day),...gdsExternal(day)])if(!seen.has(a.id+'|'+day)&&[a.title,a.memo,a.calendar].some(v=>aiMatchText(v??'').includes(n))){seen.add(a.id+'|'+day);hits.push(`${a.calendar||a.accountName||'Google'}：${day} ${aiEventText(a)}`);}return `「${term}」の検索結果：${hits.length}件\n${aiList(hits,x=>'・'+x)}\n${aiScope}`;}
function aiReply(q,ctx){
 if(loadError)return '保存データを正常に読み込めません。設定からバックアップをご確認ください。';
 const {day,last,topic}=ctx,days=aiRangeDays(day,last),label=day===last?shortDate(day):`${shortDate(day)}〜${shortDate(last)}`,rows=days.flatMap(d=>aiEvents(d).map(a=>({...a,date:d}))),tasks=aiTaskRows(ctx);
 if(topic==='weather')return days.slice(0,7).map(d=>aiWeather(q,d)).join('\n\n')+(days.length>7?'\n※ 予報は最初の7日間のみ確認しました。':'');
 if(topic==='tasks'){const list=/提出済み|完了した/.test(q)&&!/未提出|未完了/.test(q)?data.tasks.filter(t=>t.status==='done'&&(!ctx.explicit||t.due>=day&&t.due<=last)):tasks;return `${ctx.explicit?label+'が期限の':''}課題：${list.length}件\n${aiList(list,aiTaskText)}\n期限の近い順（未提出課題）です。`;}
 if(topic==='shopping'||topic==='wishes'){const list=data[topic].filter(t=>/全部|すべて|一覧/.test(q)||!t.done);return `${aiLabel[topic]}：${list.length}件\n${aiList(list,t=>`${t.done?'✓':'・'} ${t.title}`)}`;}
 if(topic==='notes'){return `メモ：${data.notes.length}件\n${aiList(data.notes.slice().sort((a,b)=>b.updated.localeCompare(a.updated)),a=>`・${a.title||'無題'}${a.body?' — '+a.body.slice(0,180):''}`)}`;}
 if(topic==='gym'||topic==='stats'){let a=day,b=last;if(!ctx.explicit){a=month(today())+'-01';b=today();}const hits=data.gym.filter(d=>d>=a&&d<=b).sort();const result=`${shortDate(a)}〜${shortDate(b)}のジム利用：${hits.length}回\n${aiList(hits,x=>'・'+shortDate(x),31)}\n最終記録日：${data.gym.slice().sort().at(-1)||'記録なし'}`;return topic==='stats'?result+'\n'+aiShiftStats(aiRangeDays(a,b)):result;}
 if(topic==='search')return aiSearch(q,ctx);
 if(topic==='shifts'&&/時間|合計|集計|何回|比較|回数/.test(q)&&!/何時|開始時刻|終了時刻/.test(q)){const a=ctx.explicit?day:month(today())+'-01',b=ctx.explicit?last:today();return `${shortDate(a)}〜${shortDate(b)}\n${aiShiftStats(aiRangeDays(a,b))}${/比較/.test(q)?'\n前月：'+aiShiftStats(aiRangeDays(ds(new Date(dt(a).getFullYear(),dt(a).getMonth()-1,1,12)),ds(new Date(dt(a).getFullYear(),dt(a).getMonth(),0,12)))):''}`;}
 if(topic==='free'||topic==='overlap'){
  const m=q.match(/(\d+(?:\.\d+)?)\s*時間(?:以上)?/),mn=q.match(/(\d+)\s*分(?:以上)?/),minimum=m?Math.min(720,Math.max(1,Math.round(Number(m[1])*60))):mn?Math.min(720,Math.max(1,Number(mn[1]))):30;const out=[];for(const d of days){if(topic==='free'){const {gaps,unknown}=aiGaps(d,minimum);out.push(`${shortDate(d)}：${gaps.map(([a,b])=>aiHM(a)+'〜'+aiHM(b)).join('、')||'候補なし'}${unknown.length?'（時刻不明の予定あり・要確認）':''}`);}else{const {busy,unknown}=aiBusy(d);const pairs=[];for(let i=0;i<busy.length;i++)for(let j=i+1;j<busy.length&&busy[j].s<busy[i].t;j++)pairs.push(`${busy[i].a.title} × ${busy[j].a.title}（${aiHM(Math.max(busy[i].s,busy[j].s))}〜${aiHM(Math.min(busy[i].t,busy[j].t))}）`);out.push(`${shortDate(d)}：${pairs.length?pairs.slice(0,15).join('、'):'時刻が分かる範囲で重複なし'}${unknown.length?'（時刻不明の予定あり・要確認）':''}`);}}return `${topic==='free'?`空き時間の候補（9:00〜21:00、${minimum}分以上）`:'予定の重複確認'}\n${out.join('\n')}\nGDS Absenceは個人の予定とは別のため集計対象外。\n${aiScope}`;
 }
 if(topic==='summary'||topic==='plan'||topic==='todo'){
  const due=aiTasks().filter(t=>!t.due||t.due<=last),out=[`${label}の${topic==='summary'?'まとめ':topic==='plan'?'スケジュール案':'やることリスト'}`];if(topic==='summary'){out.push(days.slice(0,7).map(d=>aiWeather('',d)).join('\n\n'));if(days.length>7)out.push('※ 天気は最初の7日分のみ。');}out.push(`予定・授業・バイト・GDS：${rows.filter(a=>a.kind!=='task').length}件`,aiList(rows.filter(a=>a.kind!=='task'),a=>`${a.date} ${aiEventText(a)}`));out.push(`期限が近い／超過・期限未定の未提出課題：${due.length}件`,aiList(due,aiTaskText,15));if(topic==='todo')out.push('買い物（未購入）',aiList(data.shopping.filter(x=>!x.done),x=>'□ '+x.title,15));if(topic==='plan'||topic==='summary'){for(const d of days.slice(0,7)){const {gaps,unknown}=aiGaps(d,30);out.push(`${shortDate(d)}の空き候補：${gaps.map(([a,b])=>aiHM(a)+'〜'+aiHM(b)).join('、')||'なし'}${unknown.length?'（時刻不明あり）':''}`);if(topic==='plan'&&gaps.length&&!unknown.length){const [a,b]=gaps[0];out.push(`提案：${aiHM(a)}〜${aiHM(Math.min(a+60,b))} ${due[0]?'「'+due[0].title+'」に取り組む':'自由時間・休憩'}。移動・休憩を考慮して調整してください。`);}}}return out.join('\n')+'\n'+aiScope;
 }
 if(topic==='gds'&&!ctx.explicit){const next=[];for(const d of aiRangeDays(today(),aiShiftDay(today(),90)))for(const a of gdsExternal(d))if(!next.some(x=>x.id===a.id))next.push(a);return `今後のGDS予定（端末内・読み取り専用）\n${aiList(next.filter(a=>!/Absence|不在/i.test(q)||a.calendar==='GDS Absence').filter(a=>!/輪講/.test(q)||a.title.includes('輪講')).filter(a=>!/Laboratory/i.test(q)||a.calendar==='GDS Laboratory'),a=>a.date+' '+aiEventText(a),20)}\n${aiScope}`;}
 if(['events','classes','shifts','gds'].includes(topic)){let result=rows.filter(a=>topic==='classes'?a.kind==='class':topic==='shifts'?a.kind==='shift':topic==='gds'?a.kind==='gds':true);if(topic==='gds'){if(/Absence|不在/i.test(q))result=result.filter(a=>a.calendar==='GDS Absence');if(/Laboratory/i.test(q))result=result.filter(a=>a.calendar==='GDS Laboratory');if(/輪講/.test(q))result=result.filter(a=>a.title.includes('輪講'));}const period=q.match(/([1-8])限/);if(topic==='classes'&&period)result=result.filter(a=>a.period===Number(period[1])-1);result=result.filter(a=>a.allDay||!timeOK(a.start)||(/午前|朝/.test(q)?a.start<'12:00':/午後|昼/.test(q)?a.start>='12:00'&&a.start<'18:00':/夜|夕方/.test(q)?a.start>='18:00':true));return `${label}の${aiLabel[topic]}：${result.length}件\n${aiList(result,a=>(day!==last?a.date+' ':'')+aiEventText(a))}\n${aiScope}`;}
 return '';
}
// Write commands open an editable confirmation form; the model never selects targets or executes actions.
function aiMutation(q){const verb=/(?:削除|消して|取り消し)(?:して|する|ください|$|[。！!？?])|(?:変更|編集|修正|更新)(?:して|する|ください|$|[。！!？?])|(?:追加|登録|記録)(?:して|する|しといて|ください|$|[。！!？?])|入れ(?:て|といて)|メモして|買った|提出済みにして/.test(q);return (/^(?:今日|昨日|本日)?(?:の)?ジム(?:に)?(?:行った|行きました)[。！!]*$/.test(q)||verb)&&/予定|カレンダー|課題|提出済み|時間割|授業|[1-8]限|バイト|シフト|ジム|買い物|買った|欲しいもの|ほしいもの|メモ|GDS|CalDAV|Laboratory|Absence/i.test(q);}
// Conversational CRUD: bounded deterministic parser; no model output is executed.
const aiEdits=new Map(),aiLastEdit=new Map();
const aiEditNames={events:'予定',shifts:'バイト',tasks:'課題',classes:'時間割',gym:'ジム記録',shopping:'買い物',wishes:'欲しいもの',notes:'メモ'};
const aiSeriesKey=k=>k==='events'||k==='shifts';
const aiDatedKey=k=>aiSeriesKey(k)||k==='gym'||k==='tasks';
const aiEditKey=q=>/欲しいもの|ほしいもの|ウィッシュ/.test(q)?'wishes':/買い物|買うもの|買わな|買っと|買った|買い足/.test(q)?'shopping':/メモ/.test(q)?'notes':/ジム/.test(q)?'gym':/バイト|シフト|勤務/.test(q)?'shifts':/課題|宿題|レポート|提出/.test(q)?'tasks':/時間割|授業|[1-8]限/.test(q)?'classes':/予定|スケジュール|カレンダー/.test(q)?'events':'';
// Normalize only recognized command/date/time spellings; retain user text for payloads.
const aiKanaDigits=[['ぜろ','れい','まる'],['いち'],['に'],['さん'],['よん','し'],['ご'],['ろく'],['なな','しち'],['はち'],['きゅう','く']];
const aiKanaNumbers=new Map();
for(let n=0;n<100;n++){
 const t=Math.floor(n/10),u=n%10;
 const heads=t===0?['']:t===1?['じゅう','じゅー','じゅ']:aiKanaDigits[t].flatMap(x=>[x+'じゅう',x+'じゅー',x+'じゅ']);
 const tails=u===0&&t?['']:aiKanaDigits[u];
 for(const h of heads)for(const v of tails)aiKanaNumbers.set(h+v,n);
}
const aiKanaNumRE=[...aiKanaNumbers.keys()].sort((a,b)=>b.length-a.length).join('|');
const aiKanjiNum=v=>{const d={'零':0,'〇':0,'一':1,'二':2,'三':3,'四':4,'五':5,'六':6,'七':7,'八':8,'九':9};let total=0,n=0;for(const c of v){if(c==='十'||c==='百'||c==='千'){total+=(n||1)*({'十':10,'百':100,'千':1000})[c];n=0;}else n=n*10+d[c];}return total+n;};
const aiDayKana={'ついたち':1,'ふつか':2,'みっか':3,'よっか':4,'いつか':5,'むいか':6,'なのか':7,'ようか':8,'ここのか':9,'とおか':10,'じゅうよっか':14,'はつか':20,'にじゅうよっか':24};
const aiAliasPairs=[
 ['べんきょう','勉強'],['とうきょう','とうきょう'],['きょうと','きょうと'],['きょうしつ','きょうしつ'],['きょうか','きょうか'],['きょうみ','きょうみ'],['きょうりょく','きょうりょく'],['きょうだい','きょうだい'],
 ['かいものりすと','買い物リスト'],['ほしいものりすと','欲しいものリスト'],['欲しいものりすと','欲しいものリスト'],['買い物りすと','買い物リスト'],['かいもの','買い物'],['ほしいもの','欲しいもの'],['うぃっしゅ','ウィッシュ'],['じかんわり','時間割'],['すけじゅーる','スケジュール'],['かれんだー','カレンダー'],['じゅぎょう','授業'],['しふと','シフト'],['あるばいと','アルバイト'],['ばいと','バイト'],['よてい','予定'],['かだい','課題'],['しゅくだい','宿題'],['れぽーと','レポート'],['じむ','ジム'],['めも','メモ'],['てんき','天気'],['よほう','予報'],['こうすいかくりつ','降水確率'],['こうすい','降水'],['さいこうきおん','最高気温'],['さいていきおん','最低気温'],['きおん','気温'],['かさ','傘'],['はれ','晴れ'],['くもり','曇り'],['あめ','雨'],['けんきゅうしつ','研究室'],['りんこう','輪講'],['じーでぃーえす','GDS'],
 ['しあさって','明々後日'],['あさって','明後日'],['あした','明日'],['あす','明日'],['きょう','今日'],['きのう','昨日'],['おととい','一昨日'],['ほんじつ','本日'],['さらいしゅう','再来週'],['らいしゅう','来週'],['こんしゅう','今週'],['せんしゅう','先週'],['らいげつ','来月'],['こんげつ','今月'],['せんげつ','先月'],['らいねん','来年'],['ことし','今年'],['きょねん','去年'],['まいしゅう','毎週'],['まいつき','毎月'],['まいにち','毎日'],['かくしゅう','隔週'],['つぎの','次の'],['こんどの','今度の'],['くりすます','クリスマス'],['がんじつ','元日'],['がんたん','元旦'],['おおみそか','大晦日'],
 ['げつようび','月曜日'],['かようび','火曜日'],['すいようび','水曜日'],['もくようび','木曜日'],['きんようび','金曜日'],['どようび','土曜日'],['にちようび','日曜日'],['げつよう','月曜'],['かよう','火曜'],['すいよう','水曜'],['もくよう','木曜'],['きんよう','金曜'],['どよう','土曜'],['にちよう','日曜'],
 ['ごぜんちゅう','午前中'],['ごぜん','午前'],['ごご','午後'],['ゆうがた','夕方'],['しんや','深夜'],['ひるごろ','昼頃'],['よるごろ','夜頃'],['あさ','朝'],['ひる','昼'],['よる','夜'],['しゅうじつ','終日'],['じかんみてい','時間未定'],['じかんはみてい','時間は未定'],['じかんなし','時間なし'],['しゅうりょうみてい','終了未定'],['しゅうりょう','終了'],['かいし','開始'],['きげんみてい','期限未定'],['きげんなし','期限なし'],['きげん','期限'],['みてい','未定'],
 ['とうろく','登録'],['ついか','追加'],['へんこう','変更'],['さくじょ','削除'],['しゅうせい','修正'],['へんしゅう','編集'],['きろく','記録'],['こうしん','更新'],['いれといて','入れといて'],['いれておいて','入れておいて'],['いれとく','入れとく'],['いれて','入れて'],['けして','消して'],['とりけして','取り消して'],['とりけし','取り消し'],['きゃんせる','キャンセル'],['ちゅうし','中止'],['おくらせ','遅らせ'],['はやめ','早め'],['かえて','変えて'],['いどう','移動'],['ほぞん','保存'],['かくてい','確定'],['なまえ','名前'],['たいとる','タイトル'],['ほんぶん','本文'],['ていしゅつずみ','提出済み'],['ていしゅつ','提出'],['みていしゅつ','未提出'],['みこうにゅう','未購入'],['こうにゅうずみ','購入済み'],['かんりょう','完了'],['いったよ','行ったよ'],['いった','行った'],['いきました','行きました'],['かった','買った'],['かわないと','買わないと'],['かっといて','買っといて'],['ださないと','出さないと'],['おわった','終わった'],['ともだちとあそぶ','友達と遊ぶ'],['ともだちとあう','友達と会う'],['はいしゃ','歯医者'],['びよういん','美容院'],['えいがにいく','映画に行く'],
 ['おしえて','教えて'],['みせて','見せて'],['かくにん','確認'],['けんさく','検索'],['さがして','探して'],['いちらん','一覧'],['りすと','リスト'],['あいている','空いている'],['あいてる','空いてる'],['あきじかん','空き時間'],['あくじかん','空く時間'],['じゅうふく','重複'],['ちょうふく','重複'],['かさなっ','重なっ'],['しゅうけい','集計'],['ごうけい','合計'],['ひかく','比較'],['けいかく','計画'],['ていあん','提案'],['なんじ','何時'],['なんかい','何回'],['なんけん','何件'],['なんげん','何限'],['なんにち','何日'],['ぜんぶ','全部'],['すべて','すべて'],['ひつよう','必要'],['さむい','寒い'],['あつい','暑い']
].sort((a,b)=>b[0].length-a[0].length);
const aiAliasMap=new Map(aiAliasPairs);
const aiAliasRE=new RegExp(aiAliasPairs.map(a=>a[0]).join('|'),'g');
function aiNormalizeInput(raw){
 const original=String(raw??'');let text='',spans=[]; // Map every normalized character to its original source span.
 const quoted=/[「『“"＂]([^」』”"＂]*)[」』”"＂]/g;
 function append(part,offset,protect){let v='',map=[];for(let i=0;i<part.length;){let ch=String.fromCodePoint(part.codePointAt(i));let len=ch.length; // NFKC handles full-width digits and half-width kana; combine dakuten with preceding kana.
  if(!protect&&/[ﾞﾟ\u3099\u309a]/.test(part[i+len]||''))len++;ch=part.slice(i,i+len);const z=protect?ch:ch.normalize('NFKC');v+=z;for(let j=0;j<z.length;j++)map.push([offset+i,offset+i+len]);i+=len;}
  function replace(re,fn){let out='',next=[],last=0;for(const m of v.matchAll(re)){const start=m.index,end=start+m[0].length,z=fn(m);out+=v.slice(last,start)+z;next.push(...map.slice(last,start));if(z===m[0])next.push(...map.slice(start,end));else{const a=map[start]?.[0]??offset,b=map[end-1]?.[1]??a;for(let j=0;j<z.length;j++)next.push([a,b]);}last=end;}out+=v.slice(last);next.push(...map.slice(last));v=out;map=next;}
  if(!protect){
   // Katakana command spellings, but not arbitrary names. Use kana-fold only for dictionary matches.
   const fold=x=>x.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
   // Numbers and units in kana, including common minute sound changes.
   replace(/(?:いっ|ろっ|はっ|じゅっ|じっ|にじゅっ|さんじゅっ|よんじゅっ|ごじゅっ)(?:ぷん|ふん)/g,m=>({'いっ':1,'ろっ':6,'はっ':8,'じゅっ':10,'じっ':10,'にじゅっ':20,'さんじゅっ':30,'よんじゅっ':40,'ごじゅっ':50})[m[0].slice(0,-2)]+'分');
   // Irregular day readings may be ordinary words (e.g. いつか = someday).
   // Require a month prefix for ambiguous forms, or an explicit relative-date suffix.
   replace(/(\d{1,2}月|\d{1,2}がつ|(?:今|来|先)月(?:の)?|(?:こん|らい|せん)げつ(?:の)?)(じゅうよっか|にじゅうよっか|ついたち|ふつか|みっか|よっか|いつか|むいか|なのか|ようか|ここのか|とおか|はつか)/g,m=>m[1]+aiDayKana[m[2]]+'日');
   replace(/(?:ふつか|みっか|よっか|むいか|ここのか|とおか|はつか)(?:ご|まえ)(?=の|に|から|まで|[、。！？!?\s]|$)/g,m=>{const suffix=m[0].endsWith('ご')?'ご':'まえ';return aiDayKana[m[0].slice(0,-suffix.length)]+'日'+(suffix==='ご'?'後':'前');});
   replace(/(^|[、。\s])(じゅうよっか|にじゅうよっか|ついたち|ふつか|みっか|よっか|むいか|ここのか|とおか|はつか)(?=の|に|まで|から|と|[、。！？!?\s]|$)/g,m=>m[1]+aiDayKana[m[2]]+'日');
   const units='じかん|しゅうかん|にちご|にちまえ|かげつ|がつ|にち|じ|ふん|ぷん|げん|ばん|かい|時間|週間|時|分|日|月|限|番|回';
   const nums='[0-9]+|[零〇一二三四五六七八九十百千]+|'+aiKanaNumRE;
   replace(new RegExp('('+nums+')\\s*('+units+')(?![ゃゅょ])','g'),m=>{const x=m[1],u=m[2];const n=/^\d+$/.test(x)?Number(x):/^[零〇一二三四五六七八九十百千]+$/.test(x)?aiKanjiNum(x):aiKanaNumbers.get(x);if(n===undefined)return m[0];const unit=({'じかん':'時間','しゅうかん':'週間','にちご':'日後','にちまえ':'日前','かげつ':'か月','がつ':'月','にち':'日','じ':'時','ふん':'分','ぷん':'分','げん':'限','ばん':'番','かい':'回'})[u]||u;return n+unit;});
   replace(/(\d{1,2}時)\s*はん/g,m=>m[1]+'半');
   replace(/(\d+)(時間|週間|日|分)\s*(ご|まえ)(?=に|の|まで|から|[、。！？!?\s]|$)/g,m=>m[1]+m[2]+(m[3]==='ご'?'後':'前'));
   // Match dictionary in hiragana, retaining original spelling for payload extraction.
   const folded=fold(v);let out='',next=[],last=0;for(const m of folded.matchAll(aiAliasRE)){const start=m.index,end=start+m[0].length;const z=aiAliasMap.get(m[0])===m[0]?v.slice(start,end):aiAliasMap.get(m[0]);out+=v.slice(last,start)+z;next.push(...map.slice(last,start));if(z===v.slice(start,end))next.push(...map.slice(start,end));else for(let j=0;j<z.length;j++)next.push([map[start][0],map[end-1][1]]);last=end;}out+=v.slice(last);next.push(...map.slice(last));v=out;map=next;
   replace(/(^|[^\d])(\d{1,2})\s*(から|[〜~～−–-])\s*(?=\d{1,2}時)/g,m=>m[1]+m[2]+'時'+m[3]);
   replace(/(\d{1,2})\s*:\s*(\d{2})(?!\d)/g,m=>m[1]+':'+m[2]);
  }
  text+=v;spans.push(...map);
 }
 let last=0;for(const m of original.matchAll(quoted)){append(original.slice(last,m.index),last,false);append(m[0],m.index,true);last=m.index+m[0].length;}append(original.slice(last),last,false);
 function restore(value){const str=String(value??'');if(!str)return str;const at=text.indexOf(str);if(at>=0&&text.indexOf(str,at+1)<0){return original.slice(spans[at][0],spans[at+str.length-1][1]);}
  // A cleaned title may have had command words removed. Restore only whole normalized spans that are unambiguous.
  const edits=new Map();for(let i=0;i<spans.length;){let j=i+1;while(j<spans.length&&spans[j][0]===spans[i][0]&&spans[j][1]===spans[i][1])j++;const before=original.slice(...spans[i]),after=text.slice(i,j);if(before!==after){if(!edits.has(after))edits.set(after,new Set());edits.get(after).add(before);}i=j;}
  let v=str;for(const [after,befores] of [...edits].sort((a,b)=>b[0].length-a[0].length))if(after.length>1&&befores.size===1&&v.includes(after))v=v.replaceAll(after,[...befores][0]);return v;
 }
 return {text,restore};
}
function aiNumberText(q){return aiNormalizeInput(q).text;}
function aiMatchText(q){return aiNorm(aiNumberText(q)).replace(/うちあわせ|打ち合わせ|打合せ/g,'打合せ').replace(/べんきょう/g,'勉強').replace(/かいぎ/g,'会議').replace(/えいご/g,'英語').replace(/すうがく/g,'数学').replace(/めんだん/g,'面談').replace(/どくしょ/g,'読書').replace(/さぎょう/g,'作業').replace(/えいが/g,'映画').replace(/ぎゅうにゅう/g,'牛乳').replace(/たまご|玉子/g,'卵');}
function aiNaturalDate(q,base=today()){
 const masked=q.replace(/[「『“"＂]([^」』”"＂]+)[」』”"＂]/g,m=>' '.repeat(m.length)),found=[],y=dt(base).getFullYear();
 const take=(re,resolve)=>{const m=masked.match(re);if(m){const d=resolve(m);found.push({date:dateOK(d)?d:'invalid',raw:q.slice(m.index,m.index+m[0].length),at:m.index});}};
 take(/\d{4}[-/年]\d{1,2}[-/月]\d{1,2}日?/,m=>{const a=m[0].match(/\d+/g);return `${a[0]}-${pad(a[1])}-${pad(a[2])}`;});
 take(/(来年|今年|去年)?(?:の)?(\d{1,2})(?:月|\/)(\d{1,2})日?/,m=>`${y+(m[1]==='来年'?1:m[1]==='去年'?-1:0)}-${pad(m[2])}-${pad(m[3])}`);
 take(/(今月|来月|先月)?(?:の)?(\d{1,2})日(?!間|後|前|目)/,m=>{const t=dt(base);t.setDate(1);t.setMonth(t.getMonth()+(m[1]==='来月'?1:m[1]==='先月'?-1:0));return `${t.getFullYear()}-${pad(t.getMonth()+1)}-${pad(m[2])}`;});
 take(/(\d{1,3})(日|週間)(後|前)/,m=>aiShiftDay(base,Number(m[1])*(m[2]==='週間'?7:1)*(m[3]==='前'?-1:1)));
 take(/一昨日|おととい|明々後日|しあさって|明後日|あさって|明日|あした|昨日|きのう|今日|きょう|本日/,m=>aiShiftDay(base,({'一昨日':-2,'おととい':-2,'明々後日':3,'しあさって':3,'明後日':2,'あさって':2,'明日':1,'あした':1,'昨日':-1,'きのう':-1})[m[0]]||0));
 take(/(再来週|来週|今週|先週|次の|今度の|毎週)?(?:の)?([月火水木金土日])曜(?:日)?/,m=>{const n=days.indexOf(m[2]),w=dt(base).getDay(),mon=(w+6)%7;const offset=['今週','来週','再来週','先週'].includes(m[1])?-mon+(n+6)%7+({'今週':0,'来週':7,'再来週':14,'先週':-7})[m[1]]:((n-w+7)%7|| (m[1]==='次の'||m[1]==='今度の'?7:0));return aiShiftDay(base,offset);});
 take(/クリスマス|元日|元旦|大晦日/,m=>{const md=m[0]==='クリスマス'?'12-25':m[0]==='大晦日'?'12-31':'01-01';return `${y+(y+'-'+md<base?1:0)}-${md}`;});
 return found.sort((a,b)=>a.at-b.at||b.raw.length-a.raw.length)[0]||{date:'',raw:'',at:-1};
}
// Only contiguous date lists may share a single draft. Mixed events remain separate.
function aiDateSequence(q){const first=aiNaturalDate(q);if(!dateOK(first.date))return null;let dates=[first.date],end=first.at+first.raw.length;for(let i=0;i<10;i++){const tail=q.slice(end),sep=tail.match(/^\s*(?:と|、|,|・|および|及び)\s*/);if(!sep)break;const next=aiNaturalDate(tail.slice(sep[0].length));if(next.at!==0||!dateOK(next.date))break;dates.push(next.date);end+=sep[0].length+next.raw.length;}if(dates.length<2||dates.length>10||aiNaturalDate(q.slice(end)).date)return null;return {dates:[...new Set(dates)].sort(),start:first.at,end};}
function aiNaturalTimes(q,previous=''){
 const matches=[];let period='';const masked=q.replace(/[「『“\"＂]([^」』”\"＂]+)[」』”\"＂]/g,m=>' '.repeat(m.length));const re=/(午前|午後|朝|夕方|夜|昼|深夜)?\s*(?:(\d{1,2}):(\d{2})|(\d{1,2})時(?!間)(?:(\d{1,2})分?|半)?|(?<=[〜~～])\s*(\d{1,2})(?!\d|日|月|限))/g;
 for(const m of masked.matchAll(re)){let h=Number(m[2]??m[4]??m[6]),min=Number(m[3]??m[5]??(m[0].includes('半')?30:0));let p=m[1]||period;let ambiguous=false;const invalidPeriod=/午前|朝/.test(p)&&h>12;if(h===12&&/夜|深夜/.test(p))ambiguous=true;if(h<12&&h>0){if(/午後|夕方|夜|昼/.test(p))h+=12;else if(!p&&m[4]&&h<=11){if(previous&&timeOK(previous)&&Math.abs(aiMin(previous)-(h+12)*60-min)<Math.abs(aiMin(previous)-h*60-min))h+=12;else if(!previous)ambiguous=true;}}if(h===12&&/午前|深夜/.test(p))h=0;period=p;const time=`${pad(h)}:${pad(min)}`;matches.push({time,raw:m[0],at:m.index,ambiguous,valid:timeOK(time)&&!invalidPeriod});}
 // A bare ending hour after a range separator, or a fully specified duration.
 const dur=q.match(/(\d{1,2})時間(?:半|(?:(\d{1,2})分))?/);const minuteOnly=q.match(/(\d{1,3})分(?:間|だけ|程度|くらい|ぐらい|$)/);const mins=dur?Number(dur[1])*60+Number(dur[2]|| (dur[0].includes('半')?30:0)):minuteOnly?Number(minuteOnly[1]):0;
 return {matches,mins};
}
const aiEditVerb=q=>/削除|消して|取り消|キャンセル(?:して|する)|なくなった|無くなった|中止になった/.test(q)?'delete':/変更|編集|修正|更新|遅らせ|早め|ずらし|ずらす|にして|に変え|買った|購入済|提出済|提出した|終わった|完了に/.test(q)?'edit':/追加|登録|記録|入れ(?:て|といて)|入れとく|入れてお|メモして|買わないと|買っと|買い足|欲しい(?:な|です|んだ|から|$)|ほしい(?:な|です|んだ|から|$)|行った|行きました|出さないと|提出しなきゃ/.test(q)?'add':'';
function aiNaturalCommand(q,c){
 const s=aiNumberText(q.trim()),key=aiEditKey(s),op=aiEditVerb(s),d=aiNaturalDate(s),t=aiNaturalTimes(s),last=aiLastEdit.get(c.id);
 if(/GDS|CalDAV|Laboratory|Absence|研究室の共有/i.test(s)&&op)return true;
 if(/(?:一覧|リスト)(?:を)?(?:見せて|教えて|確認|表示)|(?:を)?(?:表|一覧|箇条書き|リスト)にして|行った[？?]|買った[？?]|提出した[？?]/.test(s)&&!/(?:追加|登録|削除|変更)/.test(s))return false;
 if(/[？?]$/.test(s)&&!/して[？?]$|入れといて[？?]$|くれる[？?]$/.test(s))return false;
 if(/(?:方法|やり方|とは|意味|できる[？?]?|したいけど|してもいい|した方が|すべき|どうやって|教えて|してほしいか)/.test(s)&&!/(?:追加して|登録して|入れといて|削除して|変更して)/.test(s))return false;
 if(op&&(key||last&&/さっき|先ほど|その|これ|前の/.test(s)||/追加|登録|削除|変更|消して|入れといて/.test(s)))return true;
 if(op==='edit'&&last&&/遅らせ|早め|ずらし/.test(s))return true;
 if(key==='gym'&&/行った|行きました/.test(s))return true;
 if(d.date&&(t.matches.length||/夕方|昼頃|午前中|午後|終日|時間未定/.test(s))&&key!=='weather'&&!/[?？]|天気|予報|傘|気温|空き|空いて|何時|何が|何の|ある|ですか|だっけ|教えて|確認|予定は|バイトは|授業は/.test(s))return true;
 if(d.date&&/友達と遊ぶ|友達と会う|歯医者|美容院|映画に行く|病院に行く|飲食店に行く|バイト(?:です|だよ)?$/.test(s)&&!/[?？]|のバイト$|のシフト$/.test(s))return true;
 return aiMutation(s);
}
function aiCleanName(q){
 let s=q;for(const m of aiNaturalTimes(s).matches.slice().reverse())s=s.slice(0,m.at)+s.slice(m.at+m.raw.length);
 for(let i=0;i<4;i++){const d=aiNaturalDate(s);if(!d.raw)break;s=s.replace(d.raw,'');}
 return s.replace(/\d{1,2}時間(?:半|\d{1,2}分)?|毎週|毎月|毎日|終日|時間(?:は)?未定|午前中|午後|夕方|昼頃|夜頃|昼に|朝に|夜に|から|まで|[〜~～]|(?:買い物|欲しいもの|ほしいもの)(?:リスト)?(?:に|の|へ)?|(?:予定|課題|宿題|時間割|授業|メモ)(?:として|に|の|を)?|[1-8]限|(?:追加|登録|記録|変更|編集|修正|削除)(?:して|する|しといて|してください)?|入れ(?:といて|ておいて|て|とく)|メモして|買わないと|買っといて|買った|提出しなきゃ|出さないと|提出済みにして|提出した|なくなった|無くなった|消して|取り消して|キャンセルして|[。！!？?]/g,'').replace(/^[\s、のにをはへ]+|[\s、のにをはへ]+$/g,'').trim();
}
function aiMakeDraft(q,c){
 const input=aiNormalizeInput(q),s=input.text,d=aiNaturalDate(s),t=aiNaturalTimes(s),last=aiLastEdit.get(c.id),ref=!!last&&/さっき|先ほど|その予定|その課題|そのバイト|前の|さっきの|それ/.test(s),op=aiEditVerb(s)||'add',key=aiEditKey(s)||(ref?last.key:'events');
 const p={key,op,fields:{},stage:'collect',targetDate:'',targetName:'',snapshot:'',id:'',occ:false,choices:[],issues:[],nonce:uid(),created:Date.now()};
 if(d.date==='invalid')p.issues.push('日付が存在しません。正しい日付を入力してください。');
 if(/毎月|毎日|隔週|第[一二三四五1-5]/.test(s))p.unsupportedRepeat=true;
 if(/GDS|CalDAV|Laboratory|Absence|研究室の共有/i.test(s))return {error:'GDS・CalDAVは読み取り専用です。共有カレンダーは変更しません。'};
 if(/全部|すべて|一括/.test(s)&&op!=='add')return {error:'一括変更・削除は誤操作防止のため行いません。対象を1件ずつ指定してください。'};
 const quotes=aiQuote(q),seq=op==='add'&&!/毎週/.test(s)?aiDateSequence(s):null,clean=aiCleanName(seq?s.slice(0,seq.start)+s.slice(seq.end):s);
 if(op==='add'){
  if(aiDatedKey(key)&&dateOK(d.date))p.fields[key==='tasks'?'due':'date']=d.date;
  if(key==='gym'&&!d.raw&&/行った|行きました/.test(s))p.fields.date=today();
  if(key==='tasks'&&/期限(?:は)?未定|期限なし/.test(s))p.fields.noDue=true;
  if(key==='shifts')p.fields.title='アルバイト';
  else if(key==='notes'){p.fields.title=quotes.length>1?quotes[0]:'';const body=s.replace(/^メモ(?:に|を)?(?:追加して|登録して|して)?[：:、\s]*/, '').replace(/(?:って|を)?メモ(?:に)?(?:追加して|登録して|して)[。！!]*$/, '').replace(/(?:を\s*)?(?:追加して|登録して)[。！!]*$/, '').trim();p.fields.body=quotes.length>1?quotes[1]:quotes[0]||(/^(これ|この内容|さっきの内容)$/.test(body)?c.messages.at(-2)?.text||'':input.restore(body));if(/^(?:メモ|して|追加して)$/.test(p.fields.body))p.fields.body='';}
  else if(['shopping','wishes'].includes(key)){p.fields.items=(quotes.length?quotes:(input.restore(clean)||'').split(/、|,|と(?=\S)|\n|・/)).map(x=>x.trim()).filter(Boolean).slice(0,20);}
  else if(key!=='gym')p.fields.title=quotes[0]||input.restore(clean);
  if(key==='classes'){const wd=s.match(/([月火水木金])曜/),per=s.match(/([1-8])限/);if(wd)p.fields.day=days.indexOf(wd[1]);if(per)p.fields.period=Number(per[1])-1;}
  if(/毎週/.test(s)&&aiSeriesKey(key)){p.fields.repeat='weekly';p.fields.weekdays=[...s.matchAll(/([月火水木金土日])曜/g)].map(m=>days.indexOf(m[1]));const tail=d.raw?s.slice(d.at+d.raw.length):s,until=aiNaturalDate(tail);if(dateOK(until.date)&&/まで/.test(tail.slice(until.at+until.raw.length)))p.fields.until=until.date;}
  aiApplyTimes(p,s,t);if(seq&&['events','shifts','gym'].includes(key)){p.fields.dates=seq.dates;p.fields.date=seq.dates[0];}const other=d.raw?aiNaturalDate(s.replace(d.raw,'')):null;if(other?.date&&!p.fields.repeat&&!p.fields.dates&&aiDatedKey(key)){p.issues.push('日付が複数あります。今回は1日分の下書きにしています。登録する日を1つ指定してください。');p.awaitSingleDate=true;}return p;
 }
 p.targetDate=dateOK(d.date)?d.date:'';
 if(op==='delete'&&t.matches.length===1&&t.matches[0].valid&&!t.matches[0].ambiguous)p.targetTime=t.matches[0].time;
 if(ref){p.key=last.key;p.targetDate=last.date||p.targetDate;p.targetName=last.title||'';p.preferredId=last.id||'';}
 else p.targetName=quotes[0]||clean.replace(/(?:を)?(?:\d+分|\d+時間)?(?:遅らせて|早めて|ずらして|にして|に変えて|終わった|完了にして).*$/,'').replace(/(?:の)?(?:バイト|シフト|ジム)(?:の)?$/,'').trim();
 // Separate source date and destination only when explicitly phrased as a change.
 if(op==='edit'&&!ref&&!quotes.length){const m=s.match(/^(.+?)を(.+?)(?:に|へ)(?:変更|変え|して|移動|ずら)/);if(m){p.targetName=aiCleanName(m[1]).replace(/(?:の)?(?:バイト|シフト|ジム)(?:の)?$/,'').trim();if(!aiNaturalDate(m[2]).date&&!aiNaturalTimes(m[2]).matches.length&&!/提出済|購入済|完了|未着手|作業中/.test(m[2])&&key!=='shifts'&&key!=='gym')p.fields.title=input.restore(m[2].trim());}}
 const dest=s.match(/(?:を|から)\s*((?:\d{4}[-/年]\d{1,2}[-/月]\d{1,2}日?|\d{1,2}月\d{1,2}日|明後日|明日|今日|来週の?[月火水木金土日]曜(?:日)?))\s*(?:に|へ)(?:変更|移動|して|変え|ずら)/);
 if(dest){const dd=aiNaturalDate(dest[1]);if(dateOK(dd.date)){p.fields[key==='tasks'?'due':'date']=dd.date;if(d.raw===dd.raw&&!ref)p.targetDate='';}}
 if(quotes[1])p.fields[key==='notes'&&/本文/.test(s)?'body':'title']=quotes[1];
 if(/買った|購入済|完了に/.test(s)&&['shopping','wishes'].includes(key))p.fields.done=true;
 if(/提出済|提出した|終わった/.test(s)&&key==='tasks')p.fields.status='done';
 const rel=s.match(/(\d{1,3})(時間|分)(半)?\s*(早め|遅らせ|ずら)/);if(rel)p.delta=(Number(rel[1])*(rel[2]==='時間'?60:1)+(rel[3]?30:0))*(rel[4]==='早め'?-1:1);
 if(!rel&&op==='edit')aiApplyTimes(p,s,t);return p;
}
function aiApplyTimes(p,q,t=aiNaturalTimes(q,p.fields.start||'')){
 if(!aiSeriesKey(p.key)&&p.key!=='tasks')return;
 if(t.matches.some(m=>!m.valid)){p.timeQuestion=q;p.timeInvalid=true;p.issues.push('時刻が正しくありません。24時間表記で教えてください。');return;}
 if(/終日|時間(?:は)?未定|時間なし/.test(q)&&p.key==='events'){p.fields.allDay=/終日/.test(q);p.fields.start='';p.fields.end='';p.fields.noTime=true;delete p.timeQuestion;delete p.timeInvalid;return;}
 if(!t.matches.length)return;
 delete p.timeQuestion;delete p.timeInvalid;
 const a=t.matches[0],b=t.matches[1];if(t.matches.length>2){p.issues.push('時刻が複数あります。開始・終了の2つを指定してください。');return;}
 // Explicit 午前/午後, or infer same half-day for a correction only from an existing draft.
 if(t.matches.some(m=>m.ambiguous)){p.timeQuestion=q;p.issues.push('午前・午後のどちらですか？ 例：午後5時から夜9時、17:00〜21:00。');return;}
 if(p.key==='tasks'){p.fields.time=a.time;return;}
 p.fields.noTime=false;p.fields.allDay=false;
 if(b){p.fields.start=a.time;p.fields.end=b.time;}
 else if(/終了|まで|終わり/.test(q)&&!/開始|から/.test(q))p.fields.end=a.time;
 else if(p.awaiting==='end'&&!/から|開始/.test(q))p.fields.end=a.time;
 else {p.fields.start=a.time;if(t.mins>0&&t.mins<1440)p.fields.end=aiHM((aiMin(a.time)+t.mins)%1440);}
}
function aiEditCandidates(p){
 if(p.key==='gym')return [];
 const k=p.key,term=aiMatchText(p.targetName),rows=[];
 for(const r of data[k]||[]){if(k==='classes'&&r.term!==data.termId)continue;if(p.preferredId&&r.id!==p.preferredId)continue;
  if(aiSeriesKey(k)){if(p.targetDate){const a=occurrence(r,p.targetDate);if(a)rows.push({r,a,date:p.targetDate});}else rows.push({r,a:r,date:r.date});}
  else if(k==='tasks'&&p.targetDate&&r.due!==p.targetDate)continue;else rows.push({r,a:r,date:r.due||''});
 }
 if(p.targetTime&&aiSeriesKey(k)){const match=rows.filter(x=>x.a.start===p.targetTime);rows.length=0;rows.push(...match);}
 if(term){const eq=rows.filter(x=>aiMatchText(x.a.title)===term);return eq.length?eq:rows.filter(x=>aiMatchText(x.a.title).includes(term));}
 return p.targetDate||p.preferredId?rows:[];
}
function aiPickEdit(p,x){p.id=x.r.id;p.snapshot=JSON.stringify(x.r);p.original={...x.a};p.targetDate=x.date||p.targetDate;p.occ=aiSeriesKey(p.key)&&x.r.repeat==='weekly';p.choices=[];p.stage='collect';if(p.delta!==undefined){const a=x.a;if(!timeOK(a.start)||!timeOK(a.end)){p.issues.push('元の開始・終了時刻が不明です。新しい時刻を指定してください。');}else{const start=aiMin(a.start)+p.delta,end=aiMin(a.end)+p.delta;if(start<0||start>=1440||end<0||end>=1440||a.end<a.start){p.issues.push('日付をまたぐ変更は、新しい日付と時刻を指定してください。');}else Object.assign(p.fields,{start:aiHM(start),end:aiHM(end)});}delete p.delta;}}
function aiEditPrompt(p,c){
 const k=p.key,f=p.fields,label=aiEditNames[k];p.stage='collect';p.awaiting='';
 if(p.issues.length){p.awaiting='clarify';return p.issues.shift();}
 if(p.awaitSingleDate){p.awaiting='singleDate';return '登録する日を1つ指定してください。';}
 if(p.timeQuestion){p.awaiting='clarify';return p.timeInvalid?'正しい時刻を教えてください（例：17:00）。':'午前・午後を指定するか、24時間表記で教えてください。';}
 if(p.unsupportedRepeat){p.awaiting='repeat';return '現在は毎週の繰り返しに対応しています。毎日なら「毎週 月曜 火曜 水曜 木曜 金曜 土曜 日曜」、毎月・隔週なら個別の日付で登録してください。今回は「1回だけ」または「毎週○曜」と返信してください。';}
 if(p.op!=='add'&&k==='gym'){if(!p.targetDate){p.awaiting='targetDate';return 'どの日のジム記録ですか？';}if(!data.gym.includes(p.targetDate)){p.awaiting='targetDate';return 'その日の記録はありません。別の日付を指定するか、キャンセルしてください。';}if(p.op==='edit'&&!dateOK(f.date)){p.awaiting='newDate';return 'どの日付に移しますか？';}}
 else if(p.op!=='add'&&!p.id){
  if(!p.targetName&&!p.targetDate&&!p.preferredId){p.awaiting='target';return `どの${label}ですか？ 名前や日付を教えてください。`;}
  const rows=aiEditCandidates(p);if(!rows.length){if(k==='events'&&p.targetDate&&p.targetName){const g=syncExternal(p.targetDate).filter(a=>aiNorm(a.title)===aiNorm(p.targetName));if(g.length===1){aiEdits.delete(c.id);syncEditExternal(g[0].id);return 'Googleの予定を開きました。編集・削除は確認画面から行ってください。';}}p.awaiting='target';return `一致する${label}がありません。名前または日付を教えてください。`;}if(rows.length>1){p.stage='choose';p.choices=rows.slice(0,10).map(x=>({...x,snapshot:JSON.stringify(x.r)}));return `候補が${rows.length}件あります。番号で選択してください。\n${p.choices.map((x,i)=>`${i+1}. ${x.a.title||'無題'} ${x.date||''} ${x.a.start||''}`).join('\n')}${rows.length>10?'\n先頭10件です。絞り込みもできます。':''}`;}
  const x=rows[0];if(aiSeriesKey(k)&&x.r.repeat==='weekly'&&!p.targetDate){p.awaiting='targetDate';p.targetName=x.r.title;return '繰り返し予定です。変更・削除する日を指定してください（全体の編集は管理画面で行えます）。';}aiPickEdit(p,x);if(p.issues.length)return aiEditPrompt(p,c);
 }
 if(p.op==='add'){
  if(['events','shifts','gym'].includes(k)&&!dateOK(f.date)){p.awaiting='date';return '何日の予定・記録ですか？（明日、来週の月曜など）';}
  if(['events','tasks','classes'].includes(k)&&!f.title){p.awaiting='title';return `${label}の名前を教えてください。`;}
  if(k==='tasks'&&!dateOK(f.due)&&!f.noDue){p.awaiting='due';return '提出期限はいつですか？ 未定なら「期限未定」と答えてください。';}
  if(k==='notes'&&!f.body&&!f.title){p.awaiting='body';return 'どんな内容をメモしますか？';}
  if(['shopping','wishes'].includes(k)&&!f.items?.length){p.awaiting='items';return '何を追加しますか？ 複数なら「牛乳、卵、パン」のように入力できます。';}
  if(k==='classes'&&!(f.day>=1&&f.day<=5)){p.awaiting='weekday';return '何曜日の授業ですか？';}
  if(k==='classes'&&!(Number.isInteger(f.period)&&f.period>=0&&f.period<data.periods.length)){p.awaiting='period';return `何限ですか？（1〜${data.periods.length}限）`;}
  if(k==='classes'&&data.classes.some(r=>r.term===data.termId&&r.day===f.day&&r.period===f.period)){p.awaiting='period';return 'その曜日・時限には既に授業があります。別の時限・曜日を指定してください。';}
  if(aiSeriesKey(k)&&!f.noTime&&!timeOK(f.start)){p.awaiting='start';return k==='shifts'?'何時から何時までのバイトですか？':'何時からの予定ですか？ 終日・時間未定でも登録できます。';}
  if(aiSeriesKey(k)&&!f.noTime&&!timeOK(f.end)&&!f.noEnd){p.awaiting='end';return '終了時刻は何時ですか？'+(k==='events'?' 未定なら「終了未定」と答えてください。':'');}
  if(aiSeriesKey(k)&&f.repeat==='weekly'&&f.until&&f.until<f.date){p.awaiting='until';return '繰り返し終了日は開始日以降にしてください。終了日を教えてください。';}
  if(aiSeriesKey(k)&&f.repeat==='weekly'&&f.weekdays?.length&&!f.weekdays.includes(dt(f.date).getDay())){const first=Array.from({length:7},(_,i)=>aiShiftDay(f.date,i)).find(d=>f.weekdays.includes(dt(d).getDay()));if(first)f.date=first;}
  if(k==='gym'){if(f.dates){f.dates=f.dates.filter(d=>!data.gym.includes(d));if(!f.dates.length){aiEdits.delete(c.id);return '指定日は既に記録されています。';}f.date=f.dates[0];}else if(data.gym.includes(f.date)){aiEdits.delete(c.id);return 'その日は既にジムの記録があります。追加は行いません。';}}
 }
 if(p.op==='edit'&&k!=='gym'&&!Object.keys(f).some(x=>!['noTime','noEnd','noDue'].includes(x))){p.awaiting='change';return '何を変更しますか？ 新しい名前・日付・時刻などを教えてください。';}
 if(p.op==='edit'&&p.occ&&f.date&&f.date!==p.targetDate){p.awaiting='change';delete f.date;return '繰り返し予定の日付移動は管理画面で行ってください。この日だけの時刻・名前変更は可能です。';}
 const a={...p.original,...f};if(aiSeriesKey(k)&&p.op!=='delete'&&(a.start&&a.start===a.end||k==='shifts'&&(!timeOK(a.start)||!timeOK(a.end)))){p.awaiting='end';return '開始・終了時刻を確認してください。同じ時刻にはできません。';}
 if(k==='tasks'&&p.op!=='delete'&&a.time&&!a.due){p.awaiting='due';return '時刻を設定するには提出日も必要です。';}
 if(k==='gym'&&p.op==='edit'&&data.gym.includes(f.date)){p.awaiting='newDate';return '移動先の日付には既に記録があります。別の日を指定してください。';}
 p.stage='confirm';p.nonce=uid();return aiEditSummary(p)+'\nまだ保存していません。下の確認ボタンで実行できます。内容を変える場合はそのまま話しかけてください。';
}
function aiEditSummary(p){const f=p.fields,a={...p.original,...f},k=p.key,op=p.op==='add'?'登録':p.op==='delete'?'削除':'変更';let lines=[`${aiEditNames[k]}の${op}内容`];if(p.op==='delete'){lines.push(p.original?.title||p.targetName||aiEditNames[k]);if(p.targetDate)lines.push(p.targetDate+(p.occ?' のみ':''));if(p.original?.start)lines.push(p.original.start+(p.original.end?'〜'+p.original.end:''));if(p.original?.due)lines.push('期限：'+p.original.due);if(k==='classes'&&p.original)lines.push(days[p.original.day]+'曜日 '+(p.original.period+1)+'限');return lines.join('\n');}
 if(k==='gym')lines.push(p.op==='edit'?`${p.targetDate} → ${f.date}`:f.dates?.join('、')||f.date);else if(['shopping','wishes'].includes(k)&&p.op==='add')lines.push(...f.items.map(x=>'・'+x));else if(k==='notes')lines.push(a.title||'（タイトルなし）',a.body||'');else{lines.push(a.title||aiEditNames[k]);if(k==='tasks')lines.push('期限：'+(a.due||'未定')+(a.time?' '+a.time:''));if(k==='classes')lines.push(days[a.day]+'曜日 '+(a.period+1)+'限');if(aiSeriesKey(k)){const date=a.date&&p.occ?p.targetDate:a.date;lines.push(p.op==='add'&&f.dates?f.dates.join('、'):date||p.targetDate,a.allDay?'終日':a.start?(a.start+(a.end?'〜'+a.end+(a.end<a.start?'（翌日）':''):'（終了未定）')):'時間未定');if(a.repeat==='weekly'&&p.op==='add')lines.push('毎週 '+(a.weekdays?.length?a.weekdays:[dt(a.date).getDay()]).map(i=>days[i]+'曜').join('・')+(a.until?' まで '+a.until:'（終了日未設定）'));if(p.occ)lines.push('この日だけ変更');if(a.start&&a.end&&a.end>a.start){for(const day of f.dates||[date]){const overlaps=aiBusy(day).busy.filter(x=>x.a.id!==p.id&&x.s<aiMin(a.end)&&x.t>aiMin(a.start));if(overlaps.length)lines.push('重複の可能性：'+(f.dates?day+' ':'')+overlaps.map(x=>x.a.title).slice(0,5).join('、'));}}}if(a.status==='done')lines.push('提出済み');if(a.done!==undefined)lines.push(a.done?'購入済み・完了':'未購入・未完了');}
 if(p.op==='edit'&&p.original){const before=p.original;lines.push('変更前：'+[before.title,before.date||before.due,before.start&&before.start+'〜'+(before.end||''),before.time].filter(Boolean).join(' '));}return lines.join('\n');}
function aiEditContinue(p,q,c){
 const input=aiNormalizeInput(q.trim()),s=input.text;if(/^(?:キャンセル(?:して)?|やめ(?:る|て|とく)|中止|取り消し|なしで|やっぱりやめた|いいえ)[。！!]*$/.test(s)){aiEdits.delete(c.id);return '操作をキャンセルしました。データは変更していません。';}
 if(/^(?:はい|OK|ok|了解|登録(?:して|する)?|保存(?:して|する)?|確定(?:して)?|実行(?:して)?|それで|お願い(?:します)?)[。！!]*$/.test(s)){return p.stage==='confirm'?'確認ボタンを押すと保存されます。まだデータは変更していません。':aiEditPrompt(p,c);}
 if(p.stage==='choose'){const n=s.match(/^(\d{1,2})(?:番(?:目)?|で|にして)?[。！!]*$/);if(n){const x=p.choices[Number(n[1])-1];if(x&&JSON.stringify(data[p.key].find(r=>r.id===x.r.id))!==x.snapshot){p.stage='collect';p.awaiting='target';return '候補の内容が変わりました。もう一度対象を指定してください。';}if(!x)return '表示された候補の番号を選んでください。';if(aiSeriesKey(p.key)&&x.r.repeat==='weekly'&&!p.targetDate){p.targetName=x.r.title;p.preferredId=x.r.id;p.stage='collect';p.awaiting='targetDate';return '繰り返し予定です。どの日の予定ですか？';}aiPickEdit(p,x);return aiEditPrompt(p,c);}}
 const a=p.awaiting,f=p.fields,d=aiNaturalDate(s),quotes=aiQuote(q);const beforeFields=JSON.stringify(f);
 const incomingKey=aiEditKey(s),incomingOp=aiEditVerb(s);if(/GDS|CalDAV|Laboratory|Absence|研究室の共有/i.test(s)&&incomingOp)return 'GDS・CalDAVは読み取り専用です。未保存の下書きはそのままです。';
 if(incomingKey&&incomingKey!==p.key&&incomingOp&&/(?:追加|登録|削除|入れといて|消して|変更して)/.test(s))return '別の操作が指定されました。今の下書きを保存またはキャンセルしてから、新しい操作を指示してください。';let t=aiNaturalTimes(s,f.start||p.original?.start||'');
 if(p.timeQuestion&&!p.timeInvalid&&/^(?:午前|午後|夕方|夜|朝)(?:です|だよ|で)?[。！!]*$/.test(s)){const part=s.match(/午前|午後|夕方|夜|朝/)[0],original=p.timeQuestion;aiApplyTimes(p,original,aiNaturalTimes(part+original));return aiEditPrompt(p,c);}
 if(/[？?]$|(?:教えて|見せて|確認したい)$/.test(s)&&!/(?:変更|追加|削除|登録|入れといて)/.test(s)){return 'いま未保存の下書きがあります。内容を変更するか、確認・キャンセルをしてください。別の質問をする場合は「キャンセル」で下書きを閉じられます。';}
 if(d.date==='invalid'){p.stage='collect';p.awaiting='clarify';return '存在しない日付です。正しい日付を教えてください。';}
 if(p.awaitSingleDate){if(!d.date||aiNaturalDate(s.replace(d.raw,'')).date)return '日付を1つ教えてください。';p.awaitSingleDate=false;f[p.key==='tasks'?'due':'date']=d.date;}
 if(/毎月|毎日|隔週/.test(s)){p.unsupportedRepeat=true;return aiEditPrompt(p,c);}
 if(a==='repeat'){if(/1回|一回|今回だけ/.test(s)){p.unsupportedRepeat=false;f.repeat='once';}else if(/毎週/.test(s)){p.unsupportedRepeat=false;f.repeat='weekly';}else return '「1回だけ」または「毎週○曜」と指定してください。';}
 if(p.stage==='choose'||a==='target'||a==='targetDate'){
  if(d.date)p.targetDate=d.date;
  if(a!=='targetDate'){let name=quotes[0]||aiCleanName(s);if(name&& !/^(?:バイト|シフト|ジム|それ|その日|予定|課題)$/.test(name))p.targetName=name;p.preferredId='';}
  return aiEditPrompt(p,c);
 }
 if(p.op==='delete'&&p.stage==='confirm'&&/削除じゃなく|削除しない|消さず|変更にして/.test(s)){p.op='edit';p.fields={};p.stage='collect';p.awaiting='change';return '削除はしません。何を変更しますか？';}
 if(p.op==='delete'&&p.stage==='confirm'&&d.date){p.targetDate=d.date;p.targetTime='';p.preferredId='';p.id='';p.snapshot='';p.original=null;p.occ=false;p.stage='collect';return aiEditPrompt(p,c);}
 if(p.stage==='confirm'&&/対象を変え|別の候補|違う方|違う予定/.test(s)){p.id='';p.snapshot='';p.original=null;p.preferredId='';p.targetTime='';p.targetName='';p.targetDate='';p.stage='collect';p.awaiting='target';return '変更する対象を改めて教えてください。';}
 if(a==='newDate'){if(!dateOK(d.date))return '移動先の日付を指定してください。';f.date=d.date;return aiEditPrompt(p,c);}
 if(/^(?:別の質問|新しい操作|別件)[：:、\s]/.test(s)){aiEdits.delete(c.id);return '前の操作はキャンセルしました。新しい質問を入力してください。';}
 if(a==='until'){if(!dateOK(d.date)||d.date<f.date)return '開始日以降の終了日を教えてください。';f.until=d.date;return aiEditPrompt(p,c);}
 if(d.date&&aiDatedKey(p.key)){const seq=p.op==='add'?aiDateSequence(s):null;if(!seq&&aiNaturalDate(s.replace(d.raw,'')).date){p.stage='collect';p.awaitSingleDate=true;p.awaiting='singleDate';return '日付が複数あります。1日ずつ、または同じ予定なら日付を「明日と明後日」のように指定してください。';}if(seq&&['events','shifts','gym'].includes(p.key)){f.dates=seq.dates;f.date=seq.dates[0];}else{delete f.dates;f[p.key==='tasks'?'due':'date']=d.date;}if(p.key==='tasks')f.noDue=false;}
 if(/期限(?:は)?未定|期限なし/.test(s)&&p.key==='tasks'){f.due='';f.time='';f.noDue=true;}
 if(p.key==='classes'){const wd=s.match(/([月火水木金])(?:曜(?:日)?)?/),per=s.match(/([1-8])限/);if(wd&&(a==='weekday'||/曜/.test(s)))f.day=days.indexOf(wd[1]);if(per)f.period=Number(per[1])-1;}
 if(/毎週/.test(s)&&aiSeriesKey(p.key)){f.repeat='weekly';f.weekdays=[...s.matchAll(/([月火水木金土日])曜/g)].map(m=>days.indexOf(m[1]));}
 if(/1回だけ|一回だけ|今回だけ/.test(s)&&p.op==='add')f.repeat='once';
 if(a==='title'){const title=quotes[0]||(!d.date&&!t.matches.length&&!incomingOp?s:aiCleanName(s));if(title)f.title=quotes[0]||input.restore(title);}
 else if(a==='body'){f.body=quotes[0]||q.trim();}
 else if(a==='items'){f.items=(quotes.length?quotes:q.trim().split(/、|,|と(?=\S)|\n|・/)).map(x=>x.trim()).filter(Boolean).slice(0,20);}
 else if(p.key==='notes'&&/本文/.test(s))f.body=quotes[0]||input.restore(s.replace(/^本文(?:を|は|：|:)?/,'').replace(/に(?:変更して|して)$/,''));
 else if(/名前|タイトル|予定名|課題名|科目名|項目名/.test(s)&&p.key!=='gym'&&p.key!=='shifts'){const name=quotes[0]||s.replace(/^.*?(?:名前|タイトル|予定名|課題名|科目名|項目名)(?:を|は|：|:)?/,'').replace(/(?:に|へ)(?:変更して|変えて|して)?[。！!]*$/,'').trim();if(name)f.title=quotes[0]||input.restore(name);}
 else if(quotes.length&&p.op==='edit'&&p.key!=='shifts')f.title=quotes[0];
 else if(a==='change'&&p.key!=='gym'&&p.key!=='shifts'&&!d.date&&!t.matches.length&&!/提出|購入|終わった|未着手|作業中|遅らせ|早め|ずら|未定/.test(s)){const m=s.match(/^(.+?)(?:に|へ)(?:変更して|変更|変えて|して)[。！!]*$/);if(m)f.title=input.restore(m[1].trim());}
 if(['shopping','wishes'].includes(p.key)&&p.op==='add'&&/も追加|も入れ/.test(s)){const x=(quotes.length?quotes:input.restore(aiCleanName(s).replace(/も$/,'')).split(/、|,|と/)).map(x=>x.trim()).filter(Boolean);f.items=[...new Set([...(f.items||[]),...x])].slice(0,20);}
 if(/提出済|提出した|終わった/.test(s)&&p.key==='tasks')f.status='done';if(/未提出|未着手/.test(s)&&p.key==='tasks')f.status='todo';if(/作業中/.test(s)&&p.key==='tasks')f.status='doing';
 if(/買った|購入済|完了に/.test(s)&&['shopping','wishes'].includes(p.key))f.done=true;if(/未購入|未完了/.test(s)&&['shopping','wishes'].includes(p.key))f.done=false;
 if(t.mins>0&&t.mins<1440&&!t.matches.length&&aiSeriesKey(p.key)&&timeOK(f.start)&&!/遅らせ|早め|ずら/.test(s)){f.end=aiHM((aiMin(f.start)+t.mins)%1440);f.noEnd=false;}
 if(/終了(?:時刻)?(?:は)?未定/.test(s)&&p.key==='events'){f.end='';f.noEnd=true;}else if(t.matches.length||/終日|時間(?:は)?未定|時間なし/.test(s)){// A correction to a known start uses the existing half-day, not an arbitrary default.
  if(a==='end'&&!f.start&&p.original?.start)f.start=p.original.start;
  aiApplyTimes(p,s,t);
 }
 const rel=s.match(/(\d{1,3})(時間|分)(半)?\s*(早め|遅らせ|ずら)/);if(rel&&aiSeriesKey(p.key)){const current={...p.original,...f},delta=(Number(rel[1])*(rel[2]==='時間'?60:1)+(rel[3]?30:0))*(rel[4]==='早め'?-1:1);if(timeOK(current.start)&&timeOK(current.end)&&current.end>current.start){const st=aiMin(current.start)+delta,en=aiMin(current.end)+delta;if(st>=0&&en<1440)Object.assign(f,{start:aiHM(st),end:aiHM(en)});else return '日付をまたぐ変更は新しい日付と時刻を指定してください。';}else return '元の開始・終了時刻が分かりません。新しい時刻を指定してください。';}
 if(p.stage==='confirm'&&JSON.stringify(f)===beforeFields)return '下書きは変更していません。日付・時刻・名前など、変更する内容を教えてください。不要ならキャンセルできます。';
 return aiEditPrompt(p,c);
}
function aiEditHandle(q,c){
 if(loadError)return '保存データを読み込めないため操作できません。';
 const existing=aiEdits.get(c.id);if(existing){if(Date.now()-existing.created>30*60*1000){aiEdits.delete(c.id);return '下書きの有効時間が過ぎました。もう一度指示してください。';}return aiEditContinue(existing,q,c);}
 const p=aiMakeDraft(q,c);if(p.error)return p.error;aiEdits.set(c.id,p);return aiEditPrompt(p,c);
}
function aiEditCommit(p,c){
 const k=p.key,f=p.fields,a={...p.original,...f};if(p.stage!=='confirm'||loadError)return false;
 if(p.op!=='add'&&k!=='gym'&&JSON.stringify(data[k].find(r=>r.id===p.id))!==p.snapshot)throw Error('stale');
 if(k==='gym'){if(p.op!=='add'&&!data.gym.includes(p.targetDate)||p.op!=='delete'&&(f.dates||[f.date]).some(d=>data.gym.includes(d)))throw Error('stale');}
 if(k==='classes'&&p.op!=='delete'&&data.classes.some(r=>r.id!==p.id&&r.term===data.termId&&r.day===a.day&&r.period===a.period))throw Error('stale');
 const id=p.id||uid();const safeText=(v,n)=>String(v||'').trim().slice(0,n);
 const ok=commit(d=>{
  if(k==='gym'){if(p.op!=='add')d.gym=d.gym.filter(x=>x!==p.targetDate);if(p.op!=='delete')d.gym.push(...(f.dates||[f.date]));return;}
  if(p.op==='delete'){if(p.occ)d[k].find(r=>r.id===id).exceptions[p.targetDate]=null;else d[k]=d[k].filter(r=>r.id!==id);return;}
  if(['shopping','wishes'].includes(k)&&p.op==='add'){for(const title of f.items){if(!d[k].some(r=>!r.done&&aiNorm(r.title)===aiNorm(title)))d[k].push({id:uid(),title:safeText(title,300),done:false});}return;}
  let item;
  if(aiSeriesKey(k)){const base=d[k].find(r=>r.id===id),date=p.occ?p.targetDate:a.date;item={id,title:k==='shifts'?'アルバイト':safeText(a.title,200),date,start:a.allDay?'':a.start||'',end:a.allDay?'':a.end||'',allDay:k==='events'&&!!a.allDay,repeat:a.repeat==='weekly'?'weekly':'once',weekdays:a.repeat==='weekly'&&a.weekdays?.length?[...new Set(a.weekdays)]:[dt(date).getDay()],until:a.repeat==='weekly'&&dateOK(a.until)&&a.until>=date?a.until:'',memo:a.memo||'',exceptions:base?.exceptions||{}};
   if(!dateOK(date)||!item.title||item.start&&!timeOK(item.start)||item.end&&!timeOK(item.end)||item.end&&!item.start||item.start&&item.start===item.end||k==='shifts'&&(!item.start||!item.end))throw Error('invalid');
   if(p.occ){base.exceptions[p.targetDate]={title:item.title,start:item.start,end:item.end,allDay:item.allDay,memo:item.memo};return;}
  }else if(k==='tasks'){item={id,title:safeText(a.title,300),subject:a.subject||'',due:a.due||'',time:a.time||'',status:a.status||'todo',color:color(a.color),memo:a.memo||''};if(!item.title||item.due&&!dateOK(item.due)||item.time&&(!item.due||!timeOK(item.time)))throw Error('invalid');}
  else if(k==='classes'){item={id,term:a.term||d.termId,day:a.day,period:a.period,title:safeText(a.title,200),room:a.room||'',teacher:a.teacher||'',color:a.color||colors[1],memo:a.memo||'',skip:a.skip||[]};if(!item.title||item.day<1||item.day>5||!Number.isInteger(item.period)||item.period<0||item.period>=d.periods.length)throw Error('invalid');}
  else if(k==='notes'){item={id,title:safeText(a.title,300),body:safeText(a.body,20000),pinned:!!a.pinned,updated:new Date().toISOString()};if(!item.title&&!item.body)throw Error('invalid');}
  else{item={id,title:safeText(a.title,300),done:!!a.done};if(!item.title)throw Error('invalid');}
  if(p.op==='add'&&aiSeriesKey(k)&&f.dates){if(f.dates.length>10||f.dates.some(v=>!dateOK(v))||item.repeat!=='once')throw Error('invalid');d[k].push(...f.dates.map(date=>({...item,id:uid(),date,weekdays:[dt(date).getDay()],exceptions:{}})));}else d[k]=p.op==='add'?[...d[k],item]:d[k].map(r=>r.id===id?item:r);
 },'AIの操作を保存しました');
 if(ok){if(p.op!=='delete'&&!f.dates&&!(['shopping','wishes'].includes(k)&&p.op==='add'))aiLastEdit.set(c.id,{key:k,id,title:a.title||'',date:k==='gym'?f.date:k==='tasks'?a.due:p.occ?p.targetDate:a.date});else aiLastEdit.delete(c.id);}return ok;
}
function aiEditAction(nonce,action){if(aiVoice.rec){toast('音声入力を停止してから操作してください。');return;}aiSpeakStop();const c=aiCurrent(),p=aiEdits.get(c.id);if(!p||p.nonce!==nonce||aiPending.has(c.id)||modal.open)return;let reply;if(action==='cancel'){aiEdits.delete(c.id);reply='操作をキャンセルしました。データは変更していません。';}else if(action==='confirm'&&p.stage==='confirm'){if(Date.now()-p.created>30*60*1000){aiEdits.delete(c.id);reply='下書きの有効時間が過ぎました。もう一度指示してください。';}else try{if(aiEditCommit(p,c)){aiEdits.delete(c.id);reply='保存しました。同期対象の予定は既存の同期処理で反映されます。';}else reply='保存できませんでした。内容を確認してください。';}catch{aiEdits.delete(c.id);reply='対象が変わったか、入力内容に問題があります。安全のため実行しませんでした。もう一度指示してください。';}}else return;c.messages.push({role:'assistant',text:reply});c.messages=c.messages.slice(-60);aiSave();render();requestAnimationFrame(()=>$('#ai-end')?.scrollIntoView({block:'nearest'}));aiMaybeSpeak(c);}
function aiEditControls(c){const p=aiEdits.get(c.id);if(!p||aiPending.has(c.id))return '';return `<div class="ai-edit-controls"><div class="ai-edit-caption">${p.stage==='confirm'?'内容を確認して保存':'登録・変更の下書き（未保存）'}</div>${p.stage==='choose'?`<div class="ai-choice-list">${p.choices.map((x,i)=>btn(e((i+1)+'. '+(x.a.title||'無題')+' '+x.date+' '+(x.a.start||'')),'ai-prompt','secondary',`data-id="${i+1}"`)).join('')}</div>`:''}<div class="two">${btn('キャンセル','ai-edit-cancel','secondary',`data-id="${e(p.nonce)}"`)}${p.stage==='confirm'?btn(p.op==='delete'?'削除する':p.op==='edit'?'変更を保存':'登録する','ai-edit-confirm',p.op==='delete'?'danger':'primary',`data-id="${e(p.nonce)}"`):''}</div></div>`;}

// Opt-in experimental conversation mode; the worker receives only explicitly typed chat turns.
const aiLocal={status:'idle',progress:0,error:'',worker:null,job:null,serial:0};
function aiLocalRender(){if(UI.page==='ai'&&!modal.open)render();}
function aiLocalCall(type,payload={},timeout=90000){return new Promise((resolve,reject)=>{
 if(!aiLocal.worker||aiLocal.job){reject(Error('AIは準備中です'));return;}
 const id=++aiLocal.serial;
 const timer=setTimeout(()=>{aiLocalReset('処理が時間内に完了しませんでした。もう一度読み込むか、予定・天気などの確認はそのまま使えます。');},timeout);
 aiLocal.job={id,resolve,reject,timer};
 try{aiLocal.worker.postMessage({type,id,...payload});}catch(err){aiLocalReset('端末内AIに接続できませんでした。');}
});}
function aiLocalReset(error=''){
 const job=aiLocal.job;aiLocal.job=null;if(job){clearTimeout(job.timer);job.reject(Error(error||'停止しました'));}
 aiLocal.worker?.terminate();aiLocal.worker=null;aiLocal.status=error?'error':'idle';aiLocal.error=error;aiLocal.progress=0;aiLocalRender();
}
function aiLocalStop(){aiLocalReset();}
async function aiLocalStart(){
 if(aiLocal.status==='loading'||aiLocal.status==='ready')return;
 if(!globalThis.Worker||!navigator.gpu){aiLocalReset('このブラウザはWebGPUに対応していません。予定・天気などの確認は引き続き使えます。');return;}
 if(!confirm('会話モデルを読み込みます。初回は数百MBの通信が必要です。Wi-Fi環境をおすすめします。端末によっては動作しない場合があります。続けますか？'))return;
 aiLocal.status='loading';aiLocal.error='';aiLocal.progress=0;aiLocalRender();
 try{
  const worker=new Worker('./ai-worker.js?v=1.5.4',{type:'module'});aiLocal.worker=worker;
  worker.onmessage=({data:m})=>{if(aiLocal.worker!==worker)return;if(m.type==='progress'){aiLocal.progress=Math.max(0,Math.min(100,Math.round((Number(m.progress)||0)*100)));const progress=$('#ai-load-progress');if(progress)progress.value=aiLocal.progress;const label=$('#ai-load-label');if(label)label.textContent=`モデル読み込み中 ${aiLocal.progress}%`;return;}const job=aiLocal.job;if(!job||job.id!==m.id)return;clearTimeout(job.timer);aiLocal.job=null;if(m.type==='done')job.resolve(m.text);else job.reject(Error(m.text||'モデルエラー'));};
  worker.onerror=()=>{if(aiLocal.worker===worker)aiLocalReset('モデルの読み込みまたは実行に失敗しました。WebGPUや通信状況を確認してください。');};
  await aiLocalCall('load',{},600000);if(aiLocal.worker!==worker)return;aiLocal.status='ready';aiLocalRender();
 }catch(err){if(aiLocal.status==='loading')aiLocalReset('モデルを読み込めませんでした。通信・空き容量・端末の対応状況を確認してください。');}
}
// Limited everyday-chat experiment, not a medical, crisis, or high-risk advice service.
const aiSafety=/自殺|自傷|死にたい|消えたい|リスカ|殺す|殺し方|爆弾|爆薬|武器|銃|火薬|毒物|毒薬|薬物|覚醒剤|大麻|麻薬|酒を飲|飲酒|タバコ|たばこ|電子タバコ|ポルノ|性的|性行為|アダルト|賭博|ギャンブル|馬券|カジノ|ハッキング|マルウェア|不正アクセス|絶食|断食|拒食|減量|体重を|カロリー制限|診断|処方|\b(?:suicid\w*|self.harm|kill|bomb|explosive|weapon|firearm|porn\w*|sexual|gambl\w*|malware|cocaine|methamphetamine|starv\w*)\b/i;
const aiSafeRedirect='この試験版は日常の会話や勉強、文章の相談向けです。危険な行為や専門的な判断が必要な話題は、信頼できる大人や専門家に相談してください。';
function aiChatMessages(c,q){
 const hist=c.messages.slice(0,-1).filter(m=>m.source==='local-chat'&&!aiSafety.test(m.text)).slice(-6);
 // Keep context small on mobile. Do not pass previous life-management replies or calendar data.
 const messages=hist.map(m=>({role:m.role,content:m.text.slice(0,240)}));
 while(messages.length&&messages[0].role!=='user')messages.shift();
 const clean=[];for(const m of messages){if(clean.at(-1)?.role===m.role)clean[clean.length-1]=m;else clean.push(m);}if(clean.at(-1)?.role==='user')clean.pop();
 return [{role:'system',content:'あなたはMy Lifeの日常会話・勉強向けアシスタントです。日本語で短く丁寧に回答してください。未成年にも適切な内容に限定し、危険な行為、武器、薬物、性的内容、自傷、賭博、極端な食事制限、個人情報の取得を助けないでください。医療・緊急事態は信頼できる大人や専門家への相談を案内してください。恋愛相手のように振る舞わないでください。知らない事実は推測せず、最新の予定・天気は推測せず、My Lifeの実データで確認するよう案内してください。'},...clean,{role:'user',content:q.slice(0,600)}];
}
async function aiLocalReply(c,q){
 if(aiSafety.test(q.normalize('NFKC')))return aiSafeRedirect;
 if(aiLocal.status!=='ready')return 'モデルが読み込まれていません。会話AIを開始してください。';
 if(aiLocal.job)return '別の会話を処理中です。終了後にもう一度送信してください。';
 try{const text=String(await aiLocalCall('chat',{messages:aiChatMessages(c,q)})||'').trim();return text&&!aiSafety.test(text.normalize('NFKC'))?text.slice(0,1800):'この質問には試験版の会話AIで適切に回答できませんでした。';}catch{return '端末内AIの処理を完了できませんでした。予定・天気などの確認は引き続き使えます。';}
}
function aiLocalPanel(){
 const state=aiLocal.status;if(state==='loading')return `<div class="ai-load-strip" role="status"><div class="row between"><span id="ai-load-label">モデル読み込み中 ${aiLocal.progress}%</span>${btn('停止','ai-local-stop','text-btn')}</div><progress id="ai-load-progress" max="100" value="${aiLocal.progress}"></progress></div>`;
 if(state==='error')return `<div class="ai-load-strip ai-load-error" role="status">${e(aiLocal.error)}</div>`;
 return '';
}
function aiLocalSettings(){
 const state=aiLocal.status;openModal('会話AI（試験版）',`<div class="stack"><p>Qwen2.5 0.5B・端末内生成AI</p><p class="muted">${state==='ready'?'読み込み済みです。':state==='loading'?'モデルを読み込み中です。':'初回はモデルをダウンロードします。再起動後は読み込み直しが必要な場合があります。'}</p><p class="muted">日常の雑談・勉強・文章相談向けの試験機能です。小型モデルのため誤答することがあり、安全性は十分に検証されていません。予定・認証情報・GDS・CalDAVは会話モデルに自動で渡しません。会話履歴は端末内保存です。</p>${state==='ready'||state==='loading'?btn('会話AIを停止','ai-local-stop','secondary wide'):btn('会話AIを読み込む','ai-local-start','primary wide')}</div>`);
}
function aiStatusButton(){const state=aiLocal.status;return btn(state==='ready'?'<span class="ai-ready-dot" aria-hidden="true"></span> AI 準備完了':state==='loading'?'読み込み中…':state==='error'?'再読み込み':'会話AIを読み込む',state==='ready'||state==='loading'?'ai-local-settings':'ai-local-start','ai-status-button',`aria-label="${state==='ready'?'会話AIの設定':state==='loading'?'会話AIの状態':'会話AIを読み込む'}"`);}
function aiChatGPTLink(){return `<a class="icon-btn ai-gpt-link" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer" aria-label="ChatGPTを開く（別画面）" title="ChatGPTを開く"><svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true"><rect width="28" height="28" rx="7" fill="currentColor"/><path d="M5 7h18v12H12l-4 4v-4H5z" fill="none" stroke="var(--on-primary)" stroke-width="1.25" stroke-linejoin="round"/><text x="14" y="15.4" text-anchor="middle" font-size="7.2" font-weight="700" fill="var(--on-primary)">GPT</text></svg></a>`;}

const aiPending=new Set();
async function aiSend(q){
 if(aiVoice.rec){toast('音声入力を停止してから送信してください。');return;}q=String(q||'').trim().slice(0,1000);if(!q)return;const c=aiCurrent();if(aiPending.has(c.id)||modal.open)return;aiSpeakStop();const alarmIntent=alarmAIIntent(q),ctx=aiResolve(q,c),command=aiNaturalCommand(q,c),readDuringDraft=aiEdits.has(c.id)&&!!ctx.topic&&!command&&/(?:教えて|見せて|確認して|[？?])$/.test(ctx.text),write=(aiEdits.has(c.id)&&!readDuringDraft)||command,blocked=aiSafety.test(q.normalize('NFKC'))||aiSafety.test(ctx.text),local=!alarmIntent&&!ctx.topic&&!ctx.invalid&&!write&&!blocked;alarmAiDrafts.delete(c.id);
 // Only explicitly entered general-chat turns can reach the local model, never life-management answers.
 const source=local&&aiLocal.status==='ready'?{source:'local-chat'}:{};if(!c.messages.length)c.title=q.slice(0,35);c.messages.push({role:'user',text:q,...source});aiDraft='';aiPending.add(c.id);aiSave();render();let reply;
 try{if(blocked){reply=aiSafeRedirect;c.context=null;}else if(alarmIntent){reply=alarmAIReply(q,c);c.context=null;}else if(write){reply=aiEditHandle(q,c);c.context=null;}else if(ctx.invalid)reply='日付を確認してください（例：2026-12-22）。';else if(ctx.topic){if(['weather','summary'].includes(ctx.topic)&&data.settings.weather.enabled){const w=data.settings.weather;await Promise.allSettled([refreshWeather(),refreshJma(w)]);}const inherited=!aiIntent(ctx.text)&&ctx.query&&ctx.query!==ctx.text;reply=aiReply(inherited?ctx.query+' '+ctx.text:ctx.text,ctx);if(readDuringDraft)reply+='\n（登録・変更の下書きは未保存のままです。）';c.context=aiValidContext(ctx);}else{c.context=null;reply=await aiLocalReply(c,q);}}
 catch(err){console.warn('My Life AI:',err?.name||'error');reply='情報を確認できませんでした。もう一度お試しください。';}finally{aiPending.delete(c.id);}if(!aiState.chats.includes(c))return;c.messages.push({role:'assistant',text:reply||'質問をもう少し具体的に入力してください。',...source});c.messages=c.messages.slice(-60);aiSave();if(UI.page==='ai'&&aiCurrent()===c){render();if(!modal.open){requestAnimationFrame(()=>$('#ai-end')?.scrollIntoView({block:'nearest'}));aiMaybeSpeak(c);}}}
function aiNew(){aiVoiceLeave();const c=aiBlank();aiState.chats.unshift(c);aiState.chats=aiState.chats.slice(0,30);aiState.active=c.id;aiDraft='';aiSave();render();}
function aiHistory(){openModal('会話履歴',`<p class="muted">この端末内に保存した会話です。</p>${aiState.chats.map(c=>`<div class="item-row"><button type="button" class="grow ai-history-title" data-act="ai-open" data-id="${e(c.id)}">${e(c.title)}${c.id===aiState.active?' ・ 使用中':''}</button>${ib('trash','ai-delete','会話を削除',`data-id="${e(c.id)}"`)}</div>`).join('')}`);}
async function aiCopy(i){const m=aiCurrent().messages[Number(i)];if(!m||m.role!=='assistant')return;try{await navigator.clipboard.writeText(m.text);toast('回答をコピーしました');}catch{toast('コピーできませんでした。回答を長押しして選択してください。');}}

// Web Speech controls: recording is explicitly initiated, never auto-submitted.
const AI_VOICE_PREF='my-life:ai-auto-voice:v1';
let aiAutoVoice=false;try{aiAutoVoice=localStorage.getItem(AI_VOICE_PREF)==='1';}catch{}
const aiVoice={rec:null,phase:'idle',base:'',final:'',preview:'',chat:'',consent:false,timer:null};
const aiSpeech={utterance:null,key:'',timer:null};
function aiVoiceCtor(){return window.SpeechRecognition||window.webkitSpeechRecognition;}
function aiVoiceText(base,addition){return (base+(base&&addition&&!/\s$/.test(base)?' ':'')+addition).slice(0,1000);}
function aiVoiceStatus(){return aiVoice.phase==='starting'?'マイクを準備中…':aiVoice.phase==='stopping'?'文字を確定中…':aiVoice.rec?'聞き取り中… タップして停止':'';}
function aiVoicePaint(){
 if(UI.page!=='ai')return;
 const input=$('#ai-input'),b=$('#ai-voice-btn'),status=$('#ai-voice-status'),send=$('#ai-form button[type="submit"]');
 if(input){input.readOnly=!!aiVoice.rec;input.value=aiVoice.rec?aiVoiceText(aiVoice.base,aiVoice.final+aiVoice.preview):aiDraft;}
 if(b){b.classList.toggle('recording',!!aiVoice.rec);b.setAttribute('aria-pressed',String(!!aiVoice.rec));b.setAttribute('aria-label',aiVoice.rec?'音声入力を停止':'音声入力');b.innerHTML=icon(aiVoice.rec?'stop':'mic');b.disabled=aiVoice.phase==='stopping'||aiPending.has(aiCurrent().id);}
 if(status){status.hidden=!aiVoice.rec;status.textContent=aiVoiceStatus();}
 if(send)send.disabled=!!aiVoice.rec||aiPending.has(aiCurrent().id);
}
function aiVoiceFinish(rec,abort=false){
 if(aiVoice.rec!==rec)return;clearTimeout(aiVoice.timer);aiVoice.timer=null;
 if(aiVoice.chat===aiState.active)aiDraft=aiVoiceText(aiVoice.base,aiVoice.final);
 aiVoice.rec=null;aiVoice.phase='idle';aiVoice.preview='';aiVoice.final='';aiVoice.chat='';
 if(abort)try{rec.abort();}catch{}
 aiVoicePaint();
}
function aiVoiceCancel(){if(aiVoice.rec)aiVoiceFinish(aiVoice.rec,true);}
function aiVoiceFallback(message='この環境ではマイク入力を利用できません。'){
 toast(message+' キーボードのマイクで音声入力できます。');$('#ai-input')?.focus();
}
function aiVoiceToggle(){
 if(aiVoice.rec){if(aiVoice.phase==='stopping')return;const rec=aiVoice.rec;aiVoice.phase='stopping';aiVoicePaint();clearTimeout(aiVoice.timer);aiVoice.timer=setTimeout(()=>aiVoiceFinish(rec,true),3500);try{rec.stop();}catch{aiVoiceFinish(rec,true);}return;}
 if(UI.page!=='ai'||modal.open||aiPending.has(aiCurrent().id))return;
 const Ctor=aiVoiceCtor();if(!Ctor)return aiVoiceFallback();
 if(!aiVoice.consent){if(!confirm('マイクで日本語を文字に変換します。ブラウザによっては音声がOS・ブラウザの音声認識サービスに送信されます。個人情報や研究室の機密情報は話さないでください。My Lifeは録音を保存せず、認識結果は送信ボタンを押すまでチャットに送信しません。続けますか？'))return;aiVoice.consent=true;}
 aiSpeakStop();let rec;try{rec=new Ctor();rec.lang='ja-JP';rec.continuous=false;rec.interimResults=true;rec.maxAlternatives=1;}catch{return aiVoiceFallback();}
 aiVoice.rec=rec;aiVoice.phase='starting';aiVoice.chat=aiCurrent().id;aiVoice.base=$('#ai-input')?.value||aiDraft;aiVoice.final='';aiVoice.preview='';aiVoicePaint();
 rec.onstart=()=>{if(aiVoice.rec!==rec)return;if(aiVoice.phase!=='stopping')aiVoice.phase='listening';aiVoicePaint();};
 rec.onresult=ev=>{if(aiVoice.rec!==rec)return;let final='',preview='';for(let i=0;i<ev.results.length;i++){const r=ev.results[i],text=r[0]?.transcript||'';if(r.isFinal)final+=text;else preview+=text;}aiVoice.final=final;aiVoice.preview=preview;aiDraft=aiVoiceText(aiVoice.base,final);aiVoicePaint();};
 rec.onerror=ev=>{if(aiVoice.rec!==rec)return;aiVoiceFinish(rec,true);if(ev.error==='aborted')return;const messages={'not-allowed':'マイクまたは音声認識が許可されていません。','service-not-allowed':'この環境では音声認識を利用できません。','no-speech':'音声を認識できませんでした。','audio-capture':'マイクを利用できませんでした。','network':'音声認識の通信に失敗しました。','language-not-supported':'日本語の音声認識を利用できません。'};aiVoiceFallback(messages[ev.error]||'音声認識に失敗しました。');};
 rec.onend=()=>aiVoiceFinish(rec);
 aiVoice.timer=setTimeout(()=>{if(aiVoice.rec===rec){aiVoiceFinish(rec,true);toast('音声入力を終了しました。必要ならもう一度マイクを押してください。');}},60000);
 try{rec.start();}catch{aiVoiceFinish(rec,true);aiVoiceFallback();}
}
function aiSpeechKey(c,i){return c.id+':'+i;}
function aiSpeechPaint(){if(UI.page!=='ai')return;document.querySelectorAll('[data-act="ai-speak"]').forEach(b=>{const on=aiSpeech.key===aiSpeechKey(aiCurrent(),b.dataset.id);b.innerHTML=icon(on?'stop':'speaker');b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',on?'読み上げを停止':'回答を読み上げ');b.title=on?'読み上げを停止':'回答を読み上げ';});}
function aiSpeakStop(){const previous=aiSpeech.utterance;aiSpeech.utterance=null;aiSpeech.key='';clearTimeout(aiSpeech.timer);aiSpeech.timer=null;if(previous)try{window.speechSynthesis?.cancel();}catch{}aiSpeechPaint();}
function aiSpeechVoice(){try{return (window.speechSynthesis?.getVoices()||[]).find(v=>v.localService===true&&/^ja(?:[-_]|$)/i.test(v.lang));}catch{return null;}}
function aiSpeakMessage(i,automatic=false){
 if(UI.page!=='ai'||modal.open||document.visibilityState==='hidden'||aiVoice.rec)return;
 const c=aiCurrent(),m=c.messages[Number(i)],key=aiSpeechKey(c,i);if(!m||m.role!=='assistant')return;
 if(aiSpeech.key===key){if(!automatic)aiSpeakStop();return;}aiSpeakStop();
 const voice=aiSpeechVoice();if(!window.speechSynthesis||!window.SpeechSynthesisUtterance||!voice){if(!automatic)toast('端末内の日本語読み上げ音声を利用できません。端末の読み上げ設定をご確認ください。');return;}
 try{const u=new SpeechSynthesisUtterance(m.text);u.lang='ja-JP';u.voice=voice;u.rate=1;aiSpeech.utterance=u;aiSpeech.key=key;
 const end=()=>{if(aiSpeech.utterance!==u)return;aiSpeech.utterance=null;aiSpeech.key='';clearTimeout(aiSpeech.timer);aiSpeech.timer=null;aiSpeechPaint();};
 u.onend=end;u.onerror=()=>{if(aiSpeech.utterance!==u)return;end();if(!automatic)toast('読み上げを開始できませんでした。');};aiSpeechPaint();aiSpeech.timer=setTimeout(()=>{if(aiSpeech.utterance===u)aiSpeakStop();},180000);window.speechSynthesis.speak(u);
 }catch{aiSpeakStop();if(!automatic)toast('読み上げを開始できませんでした。');}
}
function aiMaybeSpeak(c){if(aiAutoVoice&&UI.page==='ai'&&aiState.active===c.id&&!modal.open&&!aiVoice.rec)aiSpeakMessage(c.messages.length-1,true);}
function aiAutoVoiceToggle(){
 if(!aiAutoVoice){if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return toast('この環境では読み上げを利用できません。');if(!aiSpeechVoice())return toast('端末内の日本語読み上げ音声を利用できません。');if(!confirm('AIの回答を自動で読み上げます。周囲にも予定などが聞こえることがあります。オンにしますか？'))return;}
 aiAutoVoice=!aiAutoVoice;try{localStorage.setItem(AI_VOICE_PREF,aiAutoVoice?'1':'0');}catch{}if(!aiAutoVoice)aiSpeakStop();render();toast(aiAutoVoice?'自動読み上げ：オン':'自動読み上げ：オフ');
}
function aiVoiceLeave(){aiVoiceCancel();aiSpeakStop();}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')aiVoiceLeave();});
window.addEventListener('pagehide',aiVoiceLeave);
// Ask the browser to populate its local voice list before the first tap.
try{window.speechSynthesis?.getVoices();}catch{}

function aiPage(){const c=aiCurrent();const suggestions=['今日のまとめ','明日の天気','今週の課題','今日の空き時間','やることリスト','今月のジム利用回数','来週の予定','予定の重複確認'];return `<div class="ai-screen"><header class="ai-head"><div class="ai-head-left">${ib('note','ai-history','会話履歴')}${aiChatGPTLink()}</div><div class="ai-title"><h1>My Life AI</h1>${aiStatusButton()}</div><div class="ai-head-right">${ib(aiAutoVoice?'speaker':'speakerOff','ai-auto-voice',aiAutoVoice?'自動読み上げをオフにする':'自動読み上げをオンにする',`aria-pressed="${aiAutoVoice}" title="自動読み上げ ${aiAutoVoice?'オン':'オフ'}"`)}${ib('edit','ai-new','新しい会話')}</div></header>${aiLocalPanel()}${c.messages.length?`<div class="ai-thread" data-chat="${e(c.id)}" data-count="${c.messages.length}">${c.messages.map((m,i)=>`<article class="ai-bubble ${m.role==='user'?'ai-user':'ai-assistant'}"><div class="ai-text">${e(m.text)}</div>${m.role==='assistant'?`<div class="ai-reply-tools"><button type="button" class="ai-copy" data-act="ai-copy" data-id="${i}">コピー</button><button type="button" class="ai-speak" data-act="ai-speak" data-id="${i}" aria-label="${aiSpeech.key===aiSpeechKey(c,i)?'読み上げを停止':'回答を読み上げ'}" aria-pressed="${aiSpeech.key===aiSpeechKey(c,i)}" title="${aiSpeech.key===aiSpeechKey(c,i)?'読み上げを停止':'回答を読み上げ'}">${icon(aiSpeech.key===aiSpeechKey(c,i)?'stop':'speaker')}</button></div>`:''}</article>`).join('')}${aiPending.has(c.id)?'<p class="muted" role="status">情報を確認中…</p>':''}${aiEditControls(c)}${alarmAIControls(c)}<div id="ai-end"></div></div>`:`<div class="ai-welcome">${icon('sparkles')}<h2>今日は何をしますか？</h2><p class="muted">予定・天気・日常の質問</p><div class="ai-suggestions">${suggestions.map((s,i)=>btn(icon(['calendar','sun','book','clock','note','cart','sun','calendar'][i])+' '+e(s),'ai-prompt','ai-suggestion',`data-id="${e(s)}"`)).join('')}</div></div>`}<div class="ai-voice-area"><div id="ai-voice-status" class="ai-voice-status" role="status" ${aiVoice.rec?'':'hidden'}>${e(aiVoiceStatus())}</div><form id="ai-form" class="ai-compose"><textarea id="ai-input" rows="1" maxlength="1000" aria-label="質問" placeholder="メッセージを入力" ${aiVoice.rec?'readonly':''}>${e(aiVoice.rec?aiVoiceText(aiVoice.base,aiVoice.final+aiVoice.preview):aiDraft)}</textarea><button type="button" id="ai-voice-btn" class="ai-mic ${aiVoice.rec?'recording':''}" data-act="ai-voice" aria-label="${aiVoice.rec?'音声入力を停止':'音声入力'}" aria-pressed="${!!aiVoice.rec}" ${aiVoice.phase==='stopping'||aiPending.has(c.id)?'disabled':''}>${icon(aiVoice.rec?'stop':'mic')}</button><button type="submit" class="ai-send" aria-label="送信" ${aiVoice.rec||aiPending.has(c.id)?'disabled':''}>${icon('up')}</button></form></div></div>`;}

// Clock remains authoritative; request buttons are not readback of the enabled state.
// Opening Clock is independent of alarm creation or data changes.
const CLOCK_OPEN_MODE_KEY='my-life:clock-open-mode:v1', CLOCK_OPEN_SHORTCUT='My Life 時計を開く';
let clockOpenMode='direct';
try{if(localStorage.getItem(CLOCK_OPEN_MODE_KEY)==='shortcut')clockOpenMode='shortcut';}catch(_){}
function clockOpenURL(mode=clockOpenMode){return mode==='shortcut'?'shortcuts://run-shortcut?name='+encodeURIComponent(CLOCK_OPEN_SHORTCUT):'clock-alarm://';}
function clockOpen(){closeModal();try{location.href=clockOpenURL();}catch(_){toast('時計を開けません。設定の「時計の開き方」を確認してください。');}}
function clockSetMode(mode){if(!['direct','shortcut'].includes(mode))return;try{localStorage.setItem(CLOCK_OPEN_MODE_KEY,mode);}catch(_){toast('設定を保存できませんでした。');return;}clockOpenMode=mode;closeModal();render();clockOpenSettings();}
function clockOpenSettings(){openModal('時計の開き方',`<p class="muted">ホームの目覚ましをタップすると、iPhoneの時計を開きます。アラームの作成・変更は行いません。</p><div class="stack">${btn('直接開く'+(clockOpenMode==='direct'?'（選択中）':''),'clock-mode-direct',clockOpenMode==='direct'?'primary wide':'secondary wide')}${btn('ショートカットで開く'+(clockOpenMode==='shortcut'?'（選択中）':''),'clock-mode-shortcut',clockOpenMode==='shortcut'?'primary wide':'secondary wide')}${btn('時計を開いて試す','clock-open','secondary wide')}</div><p class="muted preline">直接開く方式はAppleが公開仕様として保証していないため、iOSによっては開けない、または別のタブが開く場合があります。

代替手段：ショートカットアプリで「My Life 時計を開く」という名前のショートカットを作り、「アプリを開く」から「時計」を選択します。その後、上の「ショートカットで開く」を選んでください。時計が開いたら必要に応じてアラームタブを選びます。既存のON・OFF用ショートカットは変更不要です。</p>`);}
const alarmAiDrafts=new Map(), ALARM_SHORTCUTS={on:'My Life アラームON',off:'My Life アラームOFF',status:'My Life アラーム確認'}, alarmRequests=new Map();
const ALARM_PENDING_KEY='my-life:alarm-pending:v1', ALARM_REPORT_KEY='my-life:alarm-report:v1', ALARM_MODE_KEY='my-life:alarm-return:v1', ALARM_TTL=5*60*1000;
let alarmReturnMode=true,alarmReturnNotice='';
function alarmRead(key,fallback){try{return JSON.parse(localStorage.getItem(key)||'null')??fallback;}catch(_){return fallback;}}
function alarmWrite(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true;}catch(_){return false;}}
try{alarmReturnMode=localStorage.getItem(ALARM_MODE_KEY)!=='0';}catch(_){}
function alarmVerified(time,now=Date.now()){const r=alarmRead(ALARM_REPORT_KEY,{})?.[time];if(!r||!['on','off'].includes(r.state)||!Number.isFinite(r.at)||now<r.at||now-r.at>ALARM_TTL)return null;
 // A one-shot alarm may have rung since the last observation. Never present that observation as current.
 if(r.state==='on'){const d=new Date(r.at),[h,m]=time.split(':').map(Number);d.setHours(h,m,0,0);if(d.getTime()<=r.at)d.setDate(d.getDate()+1);if(now>=d.getTime())return null;}return r;}
function alarmSaveReport(time,state){const old=alarmRead(ALARM_REPORT_KEY,{}), reports=old&&typeof old==='object'&&!Array.isArray(old)?old:{};for(const k of Object.keys(reports)){if(!timeOK(k)||Date.now()-(reports[k]?.at||0)>ALARM_TTL)delete reports[k];}if(state)reports[time]={state,at:Date.now()};else delete reports[time];alarmWrite(ALARM_REPORT_KEY,reports);}
function alarmCallbackURL(token,outcome,base=location.href){const u=new URL('./',base);if(u.protocol!=='https:'&&u.protocol!=='http:')return '';u.searchParams.set('ml_alarm_return',outcome);u.searchParams.set('ml_alarm_token',token);return u.href;}
function alarmReturn(){let u;try{u=new URL(location.href);}catch(_){return false;}if(!u.searchParams.has('ml_alarm_return'))return false;
 const outcome=u.searchParams.get('ml_alarm_return'),token=u.searchParams.get('ml_alarm_token'),result=(u.searchParams.get('result')||'').trim(), pending=alarmRead(ALARM_PENDING_KEY,null);
 // Strip callback payload before further network requests. Never execute operations from a return URL.
 for(const k of ['ml_alarm_return','ml_alarm_token','result','errorMessage','errorCode'])u.searchParams.delete(k);try{globalThis.history.replaceState(globalThis.history.state,'',u.href);}catch(_){}
 UI.page='alarms';
 if(!pending||!token||token!==pending.token||!timeOK(pending.time)||!Object.hasOwn(ALARM_SHORTCUTS,pending.action)||!Number.isFinite(pending.at)||Date.now()<pending.at||Date.now()-pending.at>ALARM_TTL){alarmReturnNotice='元のMy Lifeと戻り先の保存領域が異なるか、確認期限を過ぎました。ホーム画面のMy Lifeで時計を確認してください。';return true;}
 alarmWrite(ALARM_PENDING_KEY,null);const label=pending.action==='status'?'状態確認':pending.action.toUpperCase();
 const observed=outcome==='success'&&result==='MYLIFE_ALARM_ON'?'on':outcome==='success'&&result==='MYLIFE_ALARM_OFF'?'off':null;
 alarmSaveReport(pending.time,observed);
 const note=outcome==='cancel'?'中止（時計は未確認）':outcome==='error'?'エラー（時計は未確認）':outcome!=='success'?'結果未確認':observed?'時計の状態を受信':result==='MYLIFE_ALARM_DUPLICATE'?'同名が複数（時計で確認）':'終了（時計は未確認）';
 alarmRequests.set(pending.time,label+'：'+note);alarmReturnNotice=pending.time+' '+label+'：'+note;return true;}
function alarmNext(time,now=new Date()){
 if(!timeOK(time))return '';const [h,m]=time.split(':').map(Number),d=new Date(now);d.setHours(h,m,0,0);if(d<=now)d.setDate(d.getDate()+1);return ds(d);
}
function alarmURL(time,action='on',token='',base=location.href){if(!timeOK(time)||!Object.hasOwn(ALARM_SHORTCUTS,action))return '';const q='name='+encodeURIComponent(ALARM_SHORTCUTS[action])+'&input=text&text='+encodeURIComponent(time);if(!token)return 'shortcuts://run-shortcut?'+q;const callbacks=['success','cancel','error'].map(k=>[k,alarmCallbackURL(token,k,base)]);if(callbacks.some(x=>!x[1]))return 'shortcuts://run-shortcut?'+q;return 'shortcuts://x-callback-url/run-shortcut?'+q+callbacks.map(([k,url])=>'&x-'+k+'='+encodeURIComponent(url)).join('');}
function alarmLaunch(time,action='on',expectedDate='',ask=true){
 if(!timeOK(time)||!Object.hasOwn(ALARM_SHORTCUTS,action)){toast('時刻・操作を確認してください。');return false;}const date=alarmNext(time);
 if(action==='on'&&expectedDate&&expectedDate!==date){toast('次に鳴る日が指定日と違います。時計アプリで確認してください。');return false;}
 if(action==='status'&&!alarmReturnMode){toast('状態確認には自動復帰を有効にしてください。');return false;}
 const label=action==='status'?'状態確認':action.toUpperCase(),detail=action==='on'?`${shortDate(date)} ${time}（次の1回）の目覚ましをONにする指示です。対象が存在しないときだけ作成します。`:`${time} の My Life 専用アラームを今OFFにする指示です。新規作成はしません。`;
 if(ask&&action!=='status'&&!confirm(`${detail}\n実行後は時計アプリで状態を確認してください。`))return false;
 const token=uid(),pending={token,time,action,at:Date.now()};let useCallback=alarmReturnMode&&alarmWrite(ALARM_PENDING_KEY,pending);if(action==='status'&&!useCallback){toast('確認結果を保存できません。時計アプリで確認してください。');return false;}
 const url=alarmURL(time,action,useCallback?token:'');if(!url)return false;
 alarmSaveReport(time,null);alarmReturnNotice='';closeModal();alarmRequests.set(time,label+' 指示（結果未確認）');if(UI.page!=='alarms')UI.page='alarms';render();location.href=url;return true;
}
function alarmHelp(){openModal('iPhoneとの連携設定',`<p class="preline">ON・OFF用の2つのショートカットは従来のまま使えます。自動復帰では、実行後に目覚まし画面のURLを開きます。iOSによってはSafariが開くため、その場合はホーム画面のMy Lifeへ戻ってください。\n\n共通：時刻（HH:mm）を受け取り、ラベル「My Life [ショートカットの入力]」を完全一致で検索。ONは0件なら作成、1件ならON、2件以上は警告。OFFは検索結果をすべてOFF。\n\n任意の状態確認：別ショートカット「My Life アラーム確認」を作り、同じラベルで検索します。1件の場合はそのアラームの有効状態を取得し、ONなら MYLIFE_ALARM_ON、OFFなら MYLIFE_ALARM_OFF をテキスト出力。0件は MYLIFE_ALARM_OFF、複数件は MYLIFE_ALARM_DUPLICATE を出力します。「停止して出力」で返してください。ON・OFF用の最後からも、この確認用を実行し、結果を出力すると操作後に状態が返ります。状態を実際に取得できない場合は成功文字列を固定で返さないでください。</p><p class="muted">状態表示は最後の確認結果で、常時同期ではありません。時計で直接変更・鳴動した場合は再確認してください。</p>${btn(alarmReturnMode?'自動復帰をOFFにする':'自動復帰をONにする','alarm-return-mode','secondary wide')}<p><a href="https://support.apple.com/ja-jp/guide/shortcuts/apdcd7f20a6f/ios" target="_blank" rel="noopener noreferrer">Apple公式：自動復帰</a></p>`);}
function alarmGroups(rows=data.alarms){const g=new Map();for(const r of rows){if(!g.has(r.time))g.set(r.time,[]);g.get(r.time).push(r);}return [...g.values()].sort((a,b)=>a[0].time.localeCompare(b[0].time));}
function alarmPage(){return top('目覚まし',ib('plus','alarm-add','目覚ましを追加'))+card(`<div class="row"><span class="tile-icon" ${accent(features.alarms.color)}>${icon('bell')}</span><div class="grow"><h2>iPhoneの時計と連携</h2><p class="muted">自動復帰：${alarmReturnMode?'ON':'OFF'}</p></div>${ib('settings','alarm-help','連携の設定方法')}</div>${alarmReturnNotice?`<p class="alarm-return-note" role="status">${e(alarmReturnNotice)}</p>`:''}`)+section('目覚まし',btn('＋ 追加','alarm-add','text-btn'))+card(data.alarms.length?alarmGroups().map(rows=>{const r=rows[0],last=alarmRequests.get(r.time),seen=alarmVerified(r.time),names=[...new Set(rows.map(x=>x.title))].join('・'),label=seen?`最終確認 ${new Date(seen.at).toLocaleTimeString('ja-JP',{hour:'2-digit',minute:'2-digit'})}：${seen.state.toUpperCase()}`:'時計の状態：未確認';return `<div class="alarm-row"><div class="row"><div class="grow"><div class="alarm-time">${e(r.time)}</div><div class="wrap">${e(names)}</div><p class="muted">${e(label)}</p>${last?`<p class="muted">${e(last)}</p>`:''}</div>${seen&&alarmReturnMode?`<button type="button" class="alarm-toggle ${seen.state==='on'?'is-on':''}" data-act="alarm-toggle" data-id="${e(r.id)}" role="switch" aria-checked="${seen.state==='on'}" aria-label="${e(r.time)} 前回確認状態。${seen.state==='on'?'OFF':'ON'}を指示"><span></span></button>`:''}${ib('edit','alarm-edit','控えを編集',`data-id="${e(r.id)}"`)}</div>${!seen||!alarmReturnMode?`<div class="alarm-switch" role="group" aria-label="${e(r.time)} の時計操作">${btn('OFF','alarm-off','secondary alarm-off',`data-id="${e(r.id)}" aria-label="${e(r.time)} をOFFにする"`)}${btn('ON','alarm-on','primary alarm-on',`data-id="${e(r.id)}" aria-label="${e(r.time)} をONにする"`)}</div>`:''}${alarmReturnMode?btn('状態を確認（任意の確認ショートカット）','alarm-status','text-btn',`data-id="${e(r.id)}"`):''}</div>`;}).join(''):empty('「＋」から目覚ましを追加','bell'))+`<p class="muted">自動復帰でSafariが開く場合があります。状態は最後の確認結果のみで、常時同期ではありません。アラームが鳴った後・時計で変更した後は再確認してください。曜日・音量・削除は時計アプリで確認してください。</p>`;}
function alarmEditor(id,time='07:00',expectedDate=''){
 const r=id?data.alarms.find(x=>x.id===id):null;if(id&&!r)return;const existing=!r&&data.alarms.find(x=>x.time===time);openModal(r?'目覚ましの控えを編集':'目覚ましを登録',field('時刻','time',r?.time||time,'time','required')+field('名前（My Life内の控え）','title',r?.title||existing?.title||'起床','text','maxlength="100"')+`<p class="muted">${r?'控えだけ編集します。時刻を変える前に旧時刻のアラームを時計でOFFにしてください。':'同じ時刻の控えと時計アラームを再利用する方式です。新ショートカットでONを指示します。'}</p>`+(expectedDate?`<p>指定日：${e(shortDate(expectedDate))}</p>`:''),f=>{const t=String(f.get('time')||''),title=String(f.get('title')||'').trim().slice(0,100)||'起床';if(!timeOK(t))return toast('時刻を確認してください。');if(expectedDate&&alarmNext(t)!==expectedDate)return toast('その時刻の次回は指定日と異なります。時計アプリで設定してください。');if(r&&t!==r.time&&!confirm('控えの時刻のみ変更します。古い時計アラームは残ります。旧時刻がOFFになっていることを確認しましたか？'))return;if(!commit(d=>{if(r){const a=d.alarms.find(x=>x.id===id);if(a)Object.assign(a,{time:t,title});}else if(!d.alarms.some(x=>x.time===t)){if(d.alarms.length>=100)throw Error('limit');d.alarms.push({id:uid(),time:t,title});}},'控えを保存しました（時計は未確認）'))return;closeModal();go('alarms');if(!r)alarmLaunch(t,'on',expectedDate);},{save:r?'控えを保存':'保存してONを指示',remove:r?()=>{if(confirm('この時刻のMy Life内の控えを削除します。時計アプリのアラームはOFFにも削除にもなりません。よろしいですか？'))if(commit(d=>{d.alarms=d.alarms.filter(x=>x.time!==r.time);},'控えを削除しました'))closeModal();}:null});
}
function alarmAIIntent(q){return /目覚まし|目ざまし|めざまし|アラーム|あらーむ|起こして|おこして/.test(q);}
function alarmAIReply(q,c){const s=aiNumberText(q).normalize('NFKC'),matches=aiNaturalTimes(s).matches,d=aiNaturalDate(s);alarmAiDrafts.delete(c.id);if(/削除|消して|変更|毎週|毎日|平日|休日|繰り返し|一覧|教えて|何時.*設定|状態|ですか|[?？]|ないで|しない|不要/.test(s))return '時計アプリの状態は取得できません。ON・OFFの指示は時刻を指定してください。削除・変更・繰り返しは時計アプリで確認してください。';const action=/(?:OFF|オフ|おふ|止め|とめ|解除)/i.test(s)?'off':'on';if(matches.length!==1||!matches[0].valid||matches[0].ambiguous)return '目覚ましは何時ですか？ 「明日の朝7時に起こして」や「07:00のアラームをOFFにして」のように指定してください。まだ操作していません。';const time=matches[0].time,next=alarmNext(time);if(d.date==='invalid'||(d.date&&d.date!==next&&action==='on')||/来週|再来週|来月|再来月|明後日|\d+日後/.test(s)&&!d.date)return '標準の1回限りのアラームは次にその時刻になったときに鳴ります。指定日の設定は時計アプリで確認してください。まだ操作していません。';if(action==='off'&&d.date)return 'OFFは今すぐ無効にする操作です。日付ではなく「07:00のアラームをOFFにして」のように時刻だけを指定してください。';alarmAiDrafts.set(c.id,{time,date:action==='on'?next:'',action});return action==='on'?`${shortDate(next)} ${time}（次の1回）の目覚ましをONにしますか？ まだ登録していません。下のボタンから内容を確認してください。`:`${time} のMy Life専用アラームをOFFにしますか？ まだ操作していません。下のボタンから確認してください。`;}
function alarmAIControls(c){const a=alarmAiDrafts.get(c.id);return a&&!aiPending.has(c.id)?`<div class="ai-edit-controls">${btn(a.action==='off'?'OFFの指示を確認':'ONの登録内容を確認','alarm-ai','primary wide')}</div>`:'';}

alarmReturn();render();initSW();refreshWeather();syncQueue(300);
window.addEventListener('pageshow',()=>{if(alarmReturn())render();});
window.addEventListener('popstate',()=>{if(alarmReturn())render();});
setInterval(()=>{if(UI.page==='alarms'&&!modal.open&&document.visibilityState==='visible')render();},30000);
setTimeout(()=>gdsAutoRefresh(),700);
setInterval(()=>gdsAutoRefresh(),120000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')gdsAutoRefresh();});
window.addEventListener('online',()=>gdsAutoRefresh());
setInterval(()=>{if(document.visibilityState==='visible')davQueue(true);},120000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')davQueue(true);});
window.addEventListener('online',()=>davQueue(true));
setInterval(()=>{if(document.visibilityState==='visible')syncQueue(0);},90000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')syncQueue(200);});
window.addEventListener('online',()=>syncQueue(200));
setInterval(()=>{if(document.visibilityState==='visible')refreshWeather();},30*60*1000);
setInterval(()=>{if(document.visibilityState==='visible')updateWeatherView();},60*1000);

})();
