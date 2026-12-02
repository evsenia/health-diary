/* Local photographic assets, approved breed/state sets. */
'use strict';
window.HealthCat=(()=>{
 const breeds={british:'Британец',don:'Донской сфинкс',sphynx:'Канадский сфинкс',maine:'Мейн-кун',siamese:'Сиамский',ordinary:'Домашний короткошёрстный',persian:'Персидский'};
 const coats={british:['grey','Серый'],don:['pink','Розовый'],sphynx:['spotted','Серо-розовый пятнистый'],maine:['tabby','Коричневый полосатый'],siamese:['seal','Сил-пойнт'],ordinary:['tabbywhite','Полосатый с белым'],persian:['cream','Кремовый']};
 const moodText={neutral:['Привет!','Здесь будет отражаться твоё самочувствие.'],calm:['Спокойствие','Сегодня можно наслаждаться спокойным моментом.'],stress:['Взволнованный','Похоже, день был напряжённым.'],sleep:['Сонный','Сегодня хочется немного больше отдыха.'],stressSleep:['Устал и волнуется','Сегодня было непросто.'],active:['Бодрый','Сегодня было движение!'],rest:['Отдыхает','После насыщенного дня хочется отдохнуть.'],travel:['Путешественник','Сегодня был день в дороге.'],unwell:['Уютный отдых','Сегодня хочется заботы и уюта.']};
 function mood(r){if(!r)return 'neutral';let f=Array.isArray(r.factors)?r.factors:[];if(r.well==='Плохое')return 'unwell';if(f.includes(0)&&f.includes(3))return 'stressSleep';if(f.includes(2)&&f.includes(3))return 'rest';if(f.includes(0))return 'stress';if(f.includes(3))return 'sleep';if(f.includes(1))return 'travel';if(f.includes(2))return 'active';if(r.well==='Удовлетворительное')return 'rest';return 'calm'}

 function draw(p={},state='neutral',hero=false){
  const breed=Object.hasOwn(breeds,p.breed)?p.breed:'british';
  const photo=({neutral:'calm',calm:'calm',stress:'stress',sleep:'sleep',stressSleep:'stress',active:'active',rest:'sleep',travel:'travel',unwell:'unwell'})[state]||'calm';
  return `<img class="cat-photo${hero?' cat-hero-photo':''}" src="assets/cats/${breed}-${photo}.webp" alt="${breeds[breed]}: ${moodText[state]?.[0]||'Спокойствие'}" width="500" height="400" decoding="async">`;
 }
 return {breeds,coats,mood,moodText,draw};
})();
