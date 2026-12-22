'use strict';
// The same strict normalization applies to the canonical titles and accepted variants.
const ArtAnswers = (() => {
  const clean = value => String(value ?? '').normalize('NFKC').toLocaleLowerCase('ru-RU')
    .replace(/ё/g, 'е').replace(/[^\p{L}\p{N}]+/gu, '');
  const aliases = {
    1: ['Три богатыря'],
    4: ['Иван-царевич и серый волк'],
    6: [
      'Иван Грозный и сын его Иван 16 ноября 1581 года',
      'Иван Грозный и сын его Иван 16 ноября 1581 г.',
      'Иван Грозный и его сын Иван',
      'Иван Грозный и сын Иван',
      'Иван Грозный убивает своего сына',
      'Иван Грозный убивает сына',
      'Иван Грозный убивает сына Ивана'
    ],
    8: ['Тройка. Ученики-мастеровые везут воду', 'Ученики-мастеровые везут воду'],
    18: ['9 вал', '9-й вал', '9-ый вал', 'Девятый (9) вал', '9-й (девятый) вал'],
    20: ['Весна. На пашне', 'Весна на пашне', 'На пашне весной'],
    23: ['Шестикрылый Серафим (Азраил)', 'Азраил'],
    24: ['Сидящий демон'],
    25: [
      ...['Пётр I','Пётр 1','Пётр Первый','Пётр Великий','Пётр І'].flatMap(king =>
        ['Алексея Петровича в Петергофе','Алексея в Петергофе','Алексея Петровича','Алексея'].map(name =>
          king + ' допрашивает царевича ' + name))
    ],
    26: ['Явление Мессии', 'Явление Христа народу (Явление Мессии)'],
    27: ['Всадник. Георгий Победоносец', 'Всадник. Святой Георгий','Всадник Святой Георгий','Святой Георгий','Святой Георгий Победоносец','Святой Георгий и дракон'],
    28: [
      'Портрет А.С. Пушкина', 'Портрет Пушкина', 'Портрет поэта А. С. Пушкина','Портрет поэта Пушкина',
      'Портрет Александра Сергеевича Пушкина','Портрет Александра Пушкина',
      'А. С. Пушкин (портрет)','Александр Сергеевич Пушкин (портрет)'
    ],
    29: ['Незнакомка', 'Портрет неизвестной'],
    32: ['Лунная ночь на Днепре'],
    36: ['Девочка с персиками (Портрет В. С. Мамонтовой)','Девочка с персиками (Портрет Веры Мамонтовой)'],
  };
  const surname = item => item.artist.trim().split(/\s+/).pop();
  const titleMatches = (item,value) => {
    const input=clean(value);
    return input.length>0 && [item.title,...(aliases[item.id]||[])].some(candidate=>clean(candidate)===input);
  };
  const authorMatches = (item,value) => clean(value).length>0 && clean(surname(item))===clean(value);
  const check = (item,title,author) => {
    const titleOk=titleMatches(item,title), authorOk=authorMatches(item,author);
    return {title:String(title).trim(),author:String(author).trim(),titleOk,authorOk,correct:titleOk&&authorOk};
  };
  return {clean,surname,titleMatches,authorMatches,check,aliases};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=ArtAnswers;
