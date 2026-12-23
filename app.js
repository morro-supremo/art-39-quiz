'use strict';
const paintings = [
['Богатыри','В. М. Васнецов','history'],
['Снегурочка','В. М. Васнецов','fantasy'],
['Алёнушка','В. М. Васнецов','fantasy'],
['Иван-царевич на Сером Волке','В. М. Васнецов','fantasy'],
['Бурлаки на Волге','И. Е. Репин','people'],
['Иван Грозный и сын его Иван','И. Е. Репин','history'],
['Не ждали','И. Е. Репин','people'],
['Тройка','В. Г. Перов','people'],
['Охотники на привале','В. Г. Перов','people'],
['Взятие снежного городка','В. И. Суриков','history'],
['Утро стрелецкой казни','В. И. Суриков','history'],
['Боярыня Морозова','В. И. Суриков','history'],
['Рожь','И. И. Шишкин','landscape'],
['Утро в сосновом лесу','И. И. Шишкин','landscape'],
['Март','И. И. Левитан','landscape'],
['Золотая осень','И. И. Левитан','landscape'],
['Над вечным покоем','И. И. Левитан','landscape'],
['Девятый вал','И. К. Айвазовский','landscape'],
['Жнецы','А. Г. Венецианов','people'],
['На пашне. Весна','А. Г. Венецианов','people'],
['Апофеоз войны','В. В. Верещагин','history'],
['Царевна-Лебедь','М. А. Врубель','fantasy'],
['Шестикрылый Серафим','М. А. Врубель','fantasy'],
['Демон сидящий','М. А. Врубель','fantasy'],
['Пётр I допрашивает царевича Алексея Петровича в Петергофе','Н. Н. Ге','history'],
['Явление Христа народу','А. А. Иванов','history'],
['Георгий Победоносец','В. В. Кандинский','fantasy'],
['Портрет А. С. Пушкина','О. А. Кипренский','portrait'],
['Неизвестная','И. Н. Крамской','portrait'],
['Христос в пустыне','И. Н. Крамской','portrait'],
['Берёзовая роща','А. И. Куинджи','landscape'],
['Ночь на Днепре','А. И. Куинджи','landscape'],
['Купчиха за чаем','Б. М. Кустодиев','portrait'],
['Купание красного коня','К. С. Петров-Водкин','fantasy'],
['Грачи прилетели','А. К. Саврасов','landscape'],
['Девочка с персиками','В. А. Серов','portrait'],
['Похищение Европы','В. А. Серов','fantasy'],
['Сватовство майора','П. А. Федотов','people'],
['Над городом','М. З. Шагал','fantasy']
].map(([title,artist,genre],i)=>({id:i+1,title,artist,genre,img:i===38?null:'art-'+String(i+1).padStart(2,'0')+'.jpg'}));
const sources = {"3":"https://commons.wikimedia.org/wiki/File:Viktor_Vasnetsov_-_%D0%90%D0%BB%D0%B5%D0%BD%D1%83%D1%88%D0%BA%D0%B0_-_Google_Art_Project.jpg","4":"https://commons.wikimedia.org/wiki/File:Wiktor_Michajlowitsch_Wassnezow_004.jpg","5":"https://commons.wikimedia.org/wiki/File:Ilya_Repin_-_Barge_Haulers_on_the_Volga_-_Google_Art_Project.jpg","6":"https://commons.wikimedia.org/wiki/File:Iv%C3%A1n_el_Terrible_y_su_hijo,_por_Ili%C3%A1_Repin.jpg","7":"https://commons.wikimedia.org/wiki/File:Ilya_Repin_Unexpected_visitors.jpg","9":"https://commons.wikimedia.org/wiki/File:Wassili_Grigorjewitsch_Perow_-_Hunters_resting.jpg","10":"https://commons.wikimedia.org/wiki/File:SurikovSnowFortress.jpg","11":"https://commons.wikimedia.org/wiki/File:Surikov_streltsi.jpg","12":"https://commons.wikimedia.org/wiki/File:Surikov_Boyarynya_Morozova_gtg.jpg","13":"https://commons.wikimedia.org/wiki/File:Ivan_Shishkin_-_%D0%A0%D0%BE%D0%B6%D1%8C_-_Google_Art_Project.jpg","14":"https://commons.wikimedia.org/wiki/File:Shishkin,_Ivan_-_Morning_in_a_Pine_Forest.jpg","15":"https://commons.wikimedia.org/wiki/File:Mart_levitan.jpg","16":"https://commons.wikimedia.org/wiki/File:Levitan_Zolotaya_Osen.jpg","17":"https://commons.wikimedia.org/wiki/File:Levitan_nad_vech_pok28.jpg","20":"https://commons.wikimedia.org/wiki/File:Aleksey_Venetsianov_-_%D0%9D%D0%B0_%D0%BF%D0%B0%D1%88%D0%BD%D0%B5._%D0%92%D0%B5%D1%81%D0%BD%D0%B0_-_Google_Art_ProjectFXD.jpg","21":"https://commons.wikimedia.org/wiki/File:Apotheosis.jpg","24":"https://commons.wikimedia.org/wiki/File:Vrubel_Demon.jpg","25":"https://commons.wikimedia.org/wiki/File:Peter_the_Great_Interrogating_the_Tsarevich_Alexei_Petrovich.jpg","26":"https://commons.wikimedia.org/wiki/File:%D0%90%D0%BB%D0%B5%D0%BA%D1%81%D0%B0%D0%BD%D0%B4%D1%80_%D0%90%D0%BD%D0%B4%D1%80%D0%B5%D0%B5%D0%B2%D0%B8%D1%87_%D0%98%D0%B2%D0%B0%D0%BD%D0%BE%D0%B2_-_%D0%AF%D0%B2%D0%BB%D0%B5%D0%BD%D0%B8%D0%B5_%D0%A5%D1%80%D0%B8%D1%81%D1%82%D0%B0_%D0%BD%D0%B0%D1%80%D0%BE%D0%B4%D1%83_(%D0%AF%D0%B2%D0%BB%D0%B5%D0%BD%D0%B8%D0%B5_%D0%9C%D0%B5%D1%81%D1%81%D0%B8%D0%B8)_-_Google_Art_Project.jpg","28":"https://commons.wikimedia.org/wiki/File:Orest_Kiprensky_-_%D0%9F%D0%BE%D1%80%D1%82%D1%80%D0%B5%D1%82_%D0%BF%D0%BE%D1%8D%D1%82%D0%B0_%D0%90.%D0%A1.%D0%9F%D1%83%D1%88%D0%BA%D0%B8%D0%BD%D0%B0_-_Google_Art_Project.jpg","29":"https://commons.wikimedia.org/wiki/File:Kramskoy_Portrait_of_a_Woman.jpg","31":"https://commons.wikimedia.org/wiki/File:Archip_Iwanowitsch_Kuindshi_005.jpg","32":"https://commons.wikimedia.org/wiki/File:Kuindzhi_Moonlit_night_on_the_Dnieper_1880_grm_x2.jpg","33":"https://commons.wikimedia.org/wiki/File:Boris_Kustodiev_-_Merchant%27s_Wife_at_Tea_-_Google_Art_Project.jpg","34":"https://commons.wikimedia.org/wiki/File:Bathing_of_a_Red_Horse_(Petrov-Vodkin).jpg","36":"https://commons.wikimedia.org/wiki/File:Valentin_Serov_-_%D0%94%D0%B5%D0%B2%D0%BE%D1%87%D0%BA%D0%B0_%D1%81_%D0%BF%D0%B5%D1%80%D1%81%D0%B8%D0%BA%D0%B0%D0%BC%D0%B8._%D0%9F%D0%BE%D1%80%D1%82%D1%80%D0%B5%D1%82_%D0%92.%D0%A1.%D0%9C%D0%B0%D0%BC%D0%BE%D0%BD%D1%82%D0%BE%D0%B2%D0%BE%D0%B9_-_Google_Art_Project.jpg","37":"https://commons.wikimedia.org/wiki/File:Europe_serov.jpg","38":"https://commons.wikimedia.org/wiki/File:Pavel_Fedotov_-_%D0%A1%D0%B2%D0%B0%D1%82%D0%BE%D0%B2%D1%81%D1%82%D0%B2%D0%BE_%D0%BC%D0%B0%D0%B9%D0%BE%D1%80%D0%B0_-_Google_Art_Project.jpg","1":"https://commons.wikimedia.org/wiki/File:1898_Vasnetsov_Bogatyrs_anagoria.JPG","2":"https://commons.wikimedia.org/wiki/File:Vasnetsov_Snegurochka.jpg","8":"https://commons.wikimedia.org/wiki/File:%D0%A2%D1%80%D0%BE%D0%B9%D0%BA%D0%B0_-_%D0%92%D0%B0%D1%81%D0%B8%D0%BB%D0%B8%D0%B9_%D0%93%D1%80%D0%B8%D0%B3%D0%BE%D1%80%D1%8C%D0%B5%D0%B2%D0%B8%D1%87_%D0%9F%D0%B5%D1%80%D0%BE%D0%B2_(1866).jpg","18":"https://commons.wikimedia.org/wiki/File:Hovhannes_Aivazovsky_-_The_Ninth_Wave_-_Google_Art_Project.jpg","19":"https://commons.wikimedia.org/wiki/File:Venetsianov_Reapers.jpg","22":"https://commons.wikimedia.org/wiki/File:Tsarevna-Lebed_by_Mikhail_Vrubel.jpg","23":"https://commons.wikimedia.org/wiki/File:Vrubel_Azrail.jpg","30":"https://commons.wikimedia.org/wiki/File:Kramskoi_Christ_dans_le_d%C3%A9sert.jpg","35":"https://commons.wikimedia.org/wiki/File:Aleksey_Savrasov_-_%D0%93%D1%80%D0%B0%D1%87%D0%B8_%D0%BF%D1%80%D0%B8%D0%BB%D0%B5%D1%82%D0%B5%D0%BB%D0%B8_-_Google_Art_Project.jpg","27":"https://my.tretyakov.ru/app/masterpiece/21701","39":"https://www.tg-m.ru/catalog/picture/13601"};
const $ = id=>document.getElementById(id);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const byId=id=>data.find(x=>x.id===id);
let arch=false,data=paintings,key='art39-quiz-v1';
photoCredits.forEach(([url],i)=>sources[101+i]=url);
const isStyle=x=>x.genre==='style';
const storage={read(k){try{return localStorage.getItem(k)}catch{return null}},write(k,v){try{localStorage.setItem(k,v)}catch{}}};
function setTheme(dark){
 document.documentElement.dataset.theme=dark?'dark':'light';
 document.querySelector('[name="theme-color"]').content=dark?'#0d0d0d':'#f9f8f4';
 const label=dark?'Включить светлую тему':'Включить тёмную тему';
 $('theme').setAttribute('aria-label',label);$('theme').title=label;
}
setTheme(document.documentElement.dataset.theme==='dark');
$('theme').onclick=()=>{
 const dark=document.documentElement.dataset.theme!=='dark';
 setTheme(dark);storage.write('art-theme',dark?'dark':'light')
};

const modes=['pair','title','artist','write'];
const extraModes=['architect','style'];
const optionText=(x,mode)=>mode==='artist'||extraModes.includes(mode)?x[mode]:x.title;
function buildOptions(item,mode){
 if(extraModes.includes(mode)){
  const pool=shuffle(data.filter(x=>x[mode]&&x[mode]!==item[mode]));
  // Don't mix a broad period with a more specific form that also fits the same photo.
  const allowed=pool.filter(x=>mode!=='style'||!([101,102,103,104,105,106].includes(item.id)&&
   (x.id===101||(item.id===101&&[102,103,104,105,106].includes(x.id)))));
  const values=new Map(allowed.map(x=>[x[mode],x.id]));
  return shuffle([item.id,...Array.from(values.values()).slice(0,3)]);
 }
 const others=shuffle(data.filter(x=>x.id!==item.id&&(!arch||x.genre===item.genre||(mode==='artist'&&isStyle(item)&&x.artist==='XII век'))));
 let chosen=[item], used=new Set([mode==='artist'?item.artist:item.title]);
 function pick(list,limit){let n=0;for(const x of list){let k=mode==='artist'?x.artist:x.title;if(chosen.length>=4||n>=limit)break;if(!used.has(k)){used.add(k);chosen.push(x);n++}}}
 if(!arch&&mode!=='artist') pick(others.filter(x=>x.artist===item.artist),1);
 pick(others.filter(x=>x.genre===item.genre),2);
 pick(others,3);
 return shuffle(chosen.map(x=>x.id));
}
function makeSession(mode='pair',ids=data.filter(x=>mode!=='architect'||x.architect).map(x=>x.id),review=false){
 return {mode,ids:shuffle(ids),index:0,correct:0,wrong:[],selected:null,options:[],draft:{title:'',author:''},review,done:false};
}
let localPaintingUrl=null;
let state;
function switchSection(section){
 arch=section==='architecture';
 data=arch?Architecture.entries:paintings;key=arch?'architecture-quiz-v1':'art39-quiz-v1';
 storage.write('art-section',section);
 document.body.dataset.section=section;
 document.querySelectorAll('[data-section]:is(button)').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.section===section)));
 $('size').textContent=data.length;
 $('size').parentElement.setAttribute('aria-label','Арт '+data.length);
 document.title=arch?'АРТ / 21 — Архитектура':'АРТ / 39 — Угадай картину';
 document.querySelector('button[data-mode=pair]').textContent=arch?'Всё':'Название + автор';
 document.querySelector('button[data-mode=artist]').textContent=arch?'Даты':'Автор';
 for(const m of extraModes)document.querySelector('button[data-mode='+m+']').hidden=!arch;
 $('rules-art').hidden=arch;$('rules-arch').hidden=!arch;
 $('author-label').textContent=arch?'Год, период или век':'Фамилия автора';
 $('written-author').placeholder=arch?'Введи дату…':'Только фамилия…';
 $('painting').alt=arch?'Фотография для определения архитектуры':'Картина для определения названия и автора';
 $('large-image').alt=arch?'Увеличенная фотография':'Увеличенная картина';
 $('zoom').title=arch?'Увеличить фотографию':'Увеличить картину';
 $('zoom').setAttribute('aria-label',$('zoom').title);
 $('art-image-wrap').setAttribute('aria-label',$('zoom').title);
 $('image-dialog').setAttribute('aria-label',arch?'Фотография крупным планом':'Картина крупным планом');
 state=null;
 try{state=JSON.parse(localStorage.getItem(key))}catch{}
if(!state||!(modes.includes(state.mode)||(arch&&extraModes.includes(state.mode)))||!Array.isArray(state.ids)||!state.ids.length||state.ids.some(id=>!byId(id))||!Number.isInteger(state.index)||state.index<0||state.index>=state.ids.length){state=makeSession()}

 render();
}
document.querySelectorAll('button[data-section]').forEach(b=>b.onclick=()=>{
 if(b.dataset.section===document.body.dataset.section)return;
 save();history.replaceState(null,'','#'+b.dataset.section);switchSection(b.dataset.section)
});
window.addEventListener('hashchange',()=>switchSection(location.hash==='#architecture'?'architecture':'art'));
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{}}
function start(mode,ids,review){state=makeSession(mode,ids,review);render();window.scrollTo({top:0,behavior:'instant'})}
function updateStats(){
 const total=state.ids.length, answered=state.done?total:state.index+(state.selected!==null?1:0);
 const num=n=>String(n).padStart(2,'0');
 $('question-count').replaceChildren(create('span','count-label',state.done?'Итог':arch?'Вопрос':'Картина'),create('b','',num(state.done?total:state.index+1)),create('span','fraction',' / '+num(total)));
 $('right-count').textContent=state.correct;
 $('wrong-count').textContent=state.wrong.length;
 $('progress').replaceChildren(...state.ids.map((id,i)=>create('i',i<answered?(state.wrong.includes(id)?'miss':'hit'):i===state.index?'now':'')));
 document.body.dataset.mode=state.mode;
 document.body.classList.toggle('finished',state.done);
 document.body.classList.toggle('answered',state.selected!==null);
 document.querySelectorAll('.mode').forEach(b=>{b.classList.toggle('active',b.dataset.mode===state.mode);b.setAttribute('aria-pressed',String(b.dataset.mode===state.mode))});
 $('keyboard-tip').textContent=state.mode==='write'?'Enter — проверить или перейти дальше':'Клавиши 1–4 · Enter — дальше';
}
const create=(tag,cls,value)=>{let el=document.createElement(tag);if(cls)el.className=cls;if(value!==undefined)el.textContent=value;return el};
function render(){
 if(state.done){renderSummary();return}
 $('summary').hidden=true;$('quiz').hidden=false;
 const item=byId(state.ids[state.index]);
 if(state.mode!=='write'&&(!state.options||state.options.length!==4))state.options=buildOptions(item,state.mode);
 updateStats();
 const url=item.id===39?localPaintingUrl:item.img;
 $('rights-art').hidden=!!url;
 if(!url){
  $('rights-art').querySelector('p').textContent='Эта картина доступна в каталоге музея.';
  $('rights-art').querySelector('a').href=sources[39];
  $('rights-art').querySelectorAll('input,label,small').forEach(el=>el.hidden=false);
 }
 $('art-image-wrap').hidden=!url;
 $('zoom').hidden=!url;
 if(url){
   if($('painting').getAttribute('src')!==url){
     $('gallery').classList.add('loading');
     $('swatches').replaceChildren();
     $('painting').src=url;$('large-image').src=url;
   }
 }
 else{$('gallery').classList.remove('loading');$('swatches').replaceChildren();$('painting').removeAttribute('src');$('large-image').removeAttribute('src')}
 $('practice-label').hidden=!state.review;
 $('practice-label').textContent='Повторение ошибок';
 const headings={pair:['Угадай','картину'],title:['Какое','название?'],artist:['Кто','автор?'],write:['Впиши','ответ']};
 if(arch){
  const topic=isStyle(item);
  headings.architect=['Кто','архитектор?'];
  headings.style=['Какой','стиль?'];
  if(['artist','architect','style'].includes(state.mode)){
   $('practice-label').hidden=false;
   const example={101:'Софийский собор в Новгороде',107:'Малые Корелы',109:'Храм Покрова в Филях',120:'Дом культуры имени Русакова'};
   const caption=state.mode==='artist'?({108:'Преображенская церковь в Кижах',117:'Первоначальная постройка',119:'Начало перестройки',121:'Год открытия'}[item.id]||item.title):
    (example[item.id]||({105:state.mode==='style'?'Центральная церковь собора Василия Блаженного':'Собор Василия Блаженного',117:'Первый храм Христа Спасителя',119:'Ярославский вокзал · перестройка'}[item.id]||item.title));
   $('practice-label').textContent=(state.review?'Повторение · ':'')+caption;
   if(state.mode==='architect'&&item.id===106)headings.architect=['Чей проект','по версии учёных?'];
   if(state.mode==='architect'&&[105,110,121].includes(item.id))headings.architect=['Кто из зодчих','участвовал?'];
  }
  headings.pair=topic?['Угадай','направление']:['Угадай','сооружение'];
  headings.title=topic?['Какой','стиль?']:['Какое','название?'];
  headings.artist=topic?['Какой','период?']:['Назови','дату'];
  headings.write=topic?['Какой','стиль?']:['Впиши','ответ'];
 }
 $('title-label').textContent=arch?(isStyle(item)?'Направление':'Название объекта'):'Название картины';
 $('written-title').placeholder=arch&&isStyle(item)?'Введи направление…':'Напиши название…';
 const [verb,noun]=headings[state.mode];
 $('question').replaceChildren(verb+' ',create('em','',noun));
 $('answers').hidden=state.mode==='write';$('written-form').hidden=state.mode!=='write';
 if(state.mode==='write'){renderWritten(item);save();return}
 $('answers').replaceChildren();
 const selected=state.selected;
 state.options.forEach((id,index)=>{
  const x=byId(id);const b=create('button','answer');b.type='button';
  b.append(create('span','letter',String(index+1)));const content=create('span','option-content');
  content.append(create('span','option-title',optionText(x,state.mode)));
  if(state.mode==='pair'){
   if(!arch)content.append(create('span','option-author',x.artist));
   else {
    if(x.architect)content.append(create('span','option-author',x.architect));
    content.append(create('span','option-info',archInfo(x)));
   }
  }
  b.append(content); const result=create('span','result-icon'); b.append(result);
  if(selected!==null){b.disabled=true;if(id===item.id){b.classList.add('correct');result.textContent='✓'}else if(id===selected){b.classList.add('incorrect');result.textContent='×'}}
  b.addEventListener('click',()=>choose(id));$('answers').append(b);
 });
 let f=$('feedback');f.replaceChildren();f.className='feedback';
 if(selected!==null){const good=selected===item.id;f.classList.add(good?'correct-feedback':'wrong-feedback');f.append(create('strong','',good?'Верно! ':'Неверно. '),document.createTextNode(item.title+' — '),create('span','credit',item.artist+'.'));addSource(f,item)}
 else {f.textContent=''}
 $('next').disabled=selected===null;
 $('next').textContent=state.index===state.ids.length-1?'Посмотреть результат':(arch?'Дальше':'Следующая картина');
 save();
}
function archInfo(x){return (isStyle(x)?'':x.style+' · ')+x.artist}
function addSource(f,item){
 if(arch){
  const [url,author,license,link]=photoCredits[item.id-101];
  const who=item.architect||(!isStyle(item)?'Автор неизвестен':'');
  if(who)f.append(create('div','author-note',who));
  if(!isStyle(item))f.append(create('div','style-note',item.style));
  f.append(create('p','fact',item.note));
  const credit=create('div','attribution'),source=create('a','','Фото: '+author);
  source.href=url;source.target='_blank';source.rel='noopener noreferrer';
  credit.append(source,' · ');
  if(link){const a=create('a','',license);a.href=link;a.target='_blank';a.rel='noopener noreferrer';credit.append(a)}
  else credit.append(license);
  credit.append(' · Размер изменён');f.append(credit);return;
 }
 const source=create('a','source-link',item.id===39?'Посмотреть репродукцию в каталоге музея':'Источник репродукции');
 source.href=sources[item.id];source.target='_blank';source.rel='noopener noreferrer';f.append(source);
}
const fields=['title','author','architect','style'];
const activeFields=()=>fields.filter(k=>!$('written-'+k).disabled);
const fieldFilled=k=>!!ArtAnswers.clean($('written-'+k).value)||(arch&&$('written-'+k).value.trim()==='?');
const writtenReady=()=>activeFields().every(fieldFilled);
function setWrittenStatus(field,status,input,ok){
 $(field).classList.toggle('field-correct',ok===true);
 $(field).classList.toggle('field-wrong',ok===false);
 $(status).textContent=ok===true?'✓ Верно':ok===false?'× Неверно':'';
 $(input).setAttribute('aria-invalid',String(ok===false));
}
function renderWritten(item){
 const submitted=state.selected!==null;
 const draft=submitted?state.selected:(state.draft??{title:'',author:''});
 const enabled={title:true,author:true,architect:arch&&!!item.architect,style:arch&&!isStyle(item)};
 $('architect-label').textContent=({105:'Один из зодчих',106:'Предполагаемый автор',110:'Один из зодчих',117:'Автор первого храма',119:'Автор перестройки',120:'Автор ДК Русакова',121:'Один из архитекторов'}[item.id]||'Архитектор');
 $('style-label').textContent=item.id===105?'Стиль центральной церкви':'Стиль';
 const visible=fields.filter(k=>enabled[k]);
 for(const k of fields){
  const input=$('written-'+k);
  $(k+'-field').hidden=!enabled[k];input.disabled=!enabled[k];input.required=enabled[k];
  input.setAttribute('enterkeyhint',visible.at(-1)===k?'done':'next');
  input.value=enabled[k]?(draft[k]??''):'';
  input.readOnly=submitted;
  setWrittenStatus(k+'-field',k+'-status','written-'+k,submitted?draft[k+'Ok']:null);
 }
 const f=$('feedback');f.replaceChildren();f.className='feedback';
 if(submitted){
   f.classList.add(draft.correct?'correct-feedback':'wrong-feedback');
   f.append(create('strong','',draft.correct?'Верно! ':visible.some(k=>draft[k+'Ok'])?'Частично верно. ':'Неверно. '),
     document.createTextNode(item.title+' — '),create('span','credit',(arch?item.artist:ArtAnswers.surname(item))+'.'));
   addSource(f,item);
 }else f.textContent='';
 const b=$('next');
 b.textContent=submitted?(state.index===state.ids.length-1?'Посмотреть результат':(arch?'Дальше':'Следующая картина')):'Проверить';
 b.disabled=!submitted&&!writtenReady();
}
function saveDraft(){
 if(state.mode!=='write'||state.selected!==null)return;
 state.draft=Object.fromEntries(activeFields().map(k=>[k,$('written-'+k).value]));
 $('next').disabled=!writtenReady();
 save();
}
function showResult(){
 render();
 if(window.matchMedia('(max-width:800px)').matches) {
  requestAnimationFrame(()=>{if(state.selected!==null)$('next').scrollIntoView({block:'nearest',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})});
 }
}
function submitWritten(){
 if(state.mode!=='write'||state.done||state.selected!==null)return;
 if(!writtenReady()){
  $('written-'+activeFields().find(k=>!fieldFilled(k))).focus();
  return;
 }
 const item=byId(state.ids[state.index]);
 state.selected=(arch?Architecture:ArtAnswers).check(item,...fields.map(k=>$('written-'+k).value));
 if(state.selected.correct)state.correct++;else state.wrong.push(item.id);
 showResult();
 $('next').focus({preventScroll:true});
}
function choose(id){
 if(state.mode==='write'||state.done||state.selected!==null||!state.options.includes(id))return;
 state.selected=id;let actual=state.ids[state.index];if(id===actual)state.correct++;else state.wrong.push(actual);
 showResult();
}
function next(){
 if(state.done)return;
 if(state.mode==='write'&&state.selected===null){submitWritten();return}
 if(state.selected===null)return;
 if(state.index===state.ids.length-1){state.done=true;render();window.scrollTo(0,0);return}
 state.index++;state.selected=null;state.options=[];state.draft={title:'',author:''};render();
 if(window.matchMedia('(max-width:800px)').matches)window.scrollTo({top:0,behavior:'instant'});
}
function renderSummary(){
 $('quiz').hidden=true;$('summary').hidden=false;updateStats();
 const percent=Math.round(state.correct/state.ids.length*100);
 $('result-title').textContent=percent===100?'Все ответы верны!':'Тест завершён';
 $('result-caption').textContent=state.wrong.length?'Повтори вопросы, в которых ошибся.':'Ты ответил правильно на каждый вопрос.';
 $('percent').textContent=percent+'%';$('score-sub').textContent=state.correct+' из '+state.ids.length+' верно';
 $('review').hidden=state.wrong.length===0;
 $('mistakes').replaceChildren();
 if(state.wrong.length){$('mistakes').append(create('h3','','Для повторения'));for(const id of state.wrong){const x=byId(id),c=create('div','mistake-card'),img=create('img');const src=x.id===39?localPaintingUrl:x.img;if(src)img.src=src;else img.hidden=true;img.alt='';const t=create('div');t.append(create('b','',x.title),create('span','',arch?[x.architect,archInfo(x)].filter(Boolean).join(' · '):x.artist));if(x.id===39&&!localPaintingUrl){const a=create('a','source-link','Репродукция в музее');a.href=sources[39];a.target='_blank';a.rel='noopener noreferrer';t.append(a)}c.append(img,t);$('mistakes').append(c)}}
 save();
}
document.querySelectorAll('.mode').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.mode!==state.mode)start(b.dataset.mode)}));
$('restart').addEventListener('click',()=>{
 if(!state.done&&(state.index>0||state.selected!==null||Object.values(state.draft||{}).some(Boolean))&&!confirm('Начать заново? Текущий результат сбросится.'))return;
 start(state.mode)
});
$('again').addEventListener('click',()=>start(state.mode));
$('review').addEventListener('click',()=>{if(state.wrong.length)start(state.mode,[...state.wrong],true)});
$('next').addEventListener('click',next);
$('art-image-wrap').addEventListener('click',()=>$('image-dialog').showModal());
$('zoom').addEventListener('click',()=>$('image-dialog').showModal());
$('close-zoom').addEventListener('click',()=>$('image-dialog').close());
$('image-dialog').addEventListener('click',e=>{if(e.target===$('image-dialog'))$('image-dialog').close()});
for(const k of fields)$('written-'+k).addEventListener('input',saveDraft);
$('written-form').addEventListener('submit',e=>{e.preventDefault();if(state.selected===null)submitWritten();else next()});
$('local-painting').addEventListener('change',e=>{
 const file=e.target.files?.[0];if(!file||!file.type.startsWith('image/'))return;
 if(localPaintingUrl)URL.revokeObjectURL(localPaintingUrl);
 localPaintingUrl=URL.createObjectURL(file);render();
});
document.addEventListener('keydown',e=>{
 if(e.target.type==='file'||e.target.tagName==='SUMMARY'||$('image-dialog').open||state.done||e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return;
 if(state.mode==='write'){
  if(e.key==='Enter'&&e.target.matches('#written-form input')&&state.selected===null){
   e.preventDefault();
   const list=activeFields(),following=list[list.indexOf(e.target.name)+1];
   if(following)$('written-'+following).focus();else submitWritten();
   return
  }
  if(e.key==='Enter'&&state.selected!==null&&document.activeElement?.tagName!=='BUTTON'&&document.activeElement?.tagName!=='A'){e.preventDefault();next()}
  return
 }
 if(['1','2','3','4'].includes(e.key)&&state.selected===null){e.preventDefault();choose(state.options[+e.key-1]);$('next').focus({preventScroll:true})}
 if(e.key==='Enter'&&state.selected!==null&&document.activeElement?.tagName!=='BUTTON'&&document.activeElement?.tagName!=='A'){e.preventDefault();next()}
});

// The frame and colour strip come from a small sample of the displayed painting.
$('painting').addEventListener('load',()=>{
 const gallery=$('gallery');
 gallery.classList.remove('loading');
 try{
  const c=document.createElement('canvas');c.width=c.height=36;
  const ctx=c.getContext('2d');ctx.drawImage($('painting'),0,0,36,36);
  const bytes=ctx.getImageData(0,0,36,36).data;
  const colors=[];
  for(let i=0;i<bytes.length;i+=4)colors.push([bytes[i],bytes[i+1],bytes[i+2]]);
  const light=([r,g,b])=>.3*r+.59*g+.11*b;
  colors.sort((a,b)=>light(a)-light(b));
  const palette=[.06,.28,.52,.76,.94].map(q=>{
   const range=colors.slice(Math.floor(1296*(q-.05)),Math.floor(1296*(q+.05)));
   return [0,1,2].map(j=>Math.round(range.reduce((n,x)=>n+x[j],0)/range.length));
  });
  const rgb=color=>'rgb('+color.join(',')+')';
  gallery.style.setProperty('--tone',rgb(palette[2]));
  $('swatches').replaceChildren(...palette.map(color=>{const el=create('i');el.style.background=rgb(color);return el}));
 }catch{}
});
$('painting').addEventListener('error',()=>{
 if(!$('painting').hasAttribute('src'))return;
 $('gallery').classList.remove('loading');
 $('art-image-wrap').hidden=true;$('zoom').hidden=true;$('rights-art').hidden=false;
 const id=state.ids[state.index];
 $('rights-art').querySelector('a').href=sources[id];
 $('rights-art').querySelector('p').textContent='Изображение не загрузилось.';
 $('rights-art').querySelector('a').textContent='Открыть источник ↗';
 $('rights-art').querySelectorAll('input,label,small').forEach(el=>el.hidden=id!==39);
 if(id===39)localPaintingUrl=null;
});
switchSection(location.hash==='#architecture'?'architecture':location.hash==='#art'?'art':storage.read('art-section')==='architecture'?'architecture':'art');
