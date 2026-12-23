'use strict';
const Architecture=(()=>{
  // Each line follows the order of the study sheet.
  const rows=[
    ['Древнерусская архитектура','XI–XVII века','Пример — Софийский собор в Великом Новгороде. Здесь указан период из учебной карточки.',['древнерусское зодчество','архитектура Древней Руси','зодчество Древней Руси']],
    ['Храм Покрова на Нерли','XII век','Купольный храм. Обрати внимание на белые стены, узкие окна и одну главу.',['Покрова на Нерли','Церковь Покрова на Нерли','Покров на Нерли','Церковь Покрова Богородицы на Нерли']],
    ['Церковь Спаса на Нередице','XII век','Купольный храм под Новгородом. У него компактный объём и широкая глава.',['Спас на Нередице','Храм Спаса на Нередице','Спаса на Нередице','Церковь Спаса Преображения на Нередице']],
    ['Успенский собор Московского Кремля','1475–1479','Пять золотых куполов. Архитектор — Аристотель Фиораванти.',['Успенский собор','Успенский собор в Москве','Успенский собор Кремля','Успенский собор в Московском Кремле','Успенский собор в Кремле']],
    ['Собор Василия Блаженного','1555–1561','Его также называют Покровским собором. Вокруг центрального шатра расположены церкви с разноцветными главами.',['Храм Василия Блаженного','Василия Блаженного','Покровский собор','Собор Покрова на Рву','Собор Покрова Пресвятой Богородицы на Рву']],
    ['Церковь Вознесения в Коломенском','1532','Шатровый храм. Белая башня завершается высоким каменным шатром.',['Храм Вознесения в Коломенском','Церковь Вознесения Господня в Коломенском','Вознесение в Коломенском','Вознесения в Коломенском','Церковь Вознесения','Храм Вознесения Господня в Коломенском']],
    ['Деревянное зодчество Русского Севера','XVII–XVIII века','Пример — деревянные постройки музея «Малые Корелы». Период указан для темы из учебной карточки.',['Деревянное зодчество','Деревянная архитектура Русского Севера','Северное деревянное зодчество','Русское деревянное зодчество']],
    ['Кижи','1714','Дата относится к Преображенской церкви Кижского погоста. Её венчают 22 главы.',['Кижский погост','Кижский ансамбль','Церковь Преображения Господня в Кижах','Преображенская церковь в Кижах','Преображенская церковь','Церковь Преображения в Кижах']],
    ['Московское барокко','XVII–XVIII века','Пример — церковь Покрова в Филях. Признаки стиля — ярусная композиция и белокаменный декор на красном фоне.',['Нарышкинское барокко','Нарышкинский стиль','Московское нарышкинское барокко']],
    ['Теремной дворец','1635–1636','Московский Кремль. Приметы — узорная кровля и резные наличники окон.',['Теремной дворец Московского Кремля','Теремной дворец в Кремле','Теремной дворец в Москве']],
    ['Петропавловский собор в Казани','1723–1726','У казанского собора богатый цветной декор и отдельная колокольня.',['Петропавловский собор Казань','Казанский Петропавловский собор','Петропавловский собор Казани','Собор Петра и Павла в Казани','Собор Петра и Павла Казань']],
    ['Петропавловский собор в Санкт-Петербурге','1712–1733','Петровское барокко. Отличительная деталь — высокий золочёный шпиль.',['Петропавловский собор','Петропавловский собор в Петербурге','Петропавловский собор СПб','Петропавловский собор в СПб','Петропавловский собор Санкт Петербург','Собор Петра и Павла в Санкт Петербурге','Собор Петра и Павла в Петербурге']],
    ['Зимний дворец','1754–1762','Елизаветинское барокко. Архитектор — Б. Ф. Растрелли.',['Зимний дворец в Санкт Петербурге','Зимний дворец в Петербурге','Зимний дворец Эрмитаж']],
    ['Таврический дворец','1783–1789','Классицизм. За шестиколонным портиком виден низкий зелёный купол.',['Таврический дворец в Петербурге','Таврический дворец в Санкт Петербурге']],
    ['Казанский собор в Санкт-Петербурге','1801–1811','Классицизм. Изогнутая колоннада охватывает площадь перед собором.',['Казанский собор','Казанский собор в Петербурге','Казанский собор Санкт Петербург','Казанский собор СПб','Казанский собор в СПб','Собор Казанской иконы Божией Матери в Санкт Петербурге']],
    ['Александринский театр','1832','Классицизм. Над колоннами фасада — колесница Аполлона. Архитектор — К. И. Росси.',['Александринка','Александринский театр в Санкт Петербурге','Александринский театр в Петербурге']],
    ['Храм Христа Спасителя','1839–1883','Русский стиль. Это даты строительства первого храма. На фото — воссозданное здание.',['Храм Христа Спасителя в Москве','ХХС','Собор Христа Спасителя','Храм Христа Спасителя Москва']],
    ['Большой Кремлёвский дворец','1838–1849','Русский стиль. Узнаётся по длинному симметричному фасаду и центральной надстройке с флагом.',['Большой дворец Кремля','БКД','Большой Кремлевский дворец в Москве']],
    ['Ярославский вокзал','1902','Модерн. В карточке указан год начала перестройки по проекту Ф. О. Шехтеля.',['Ярославский вокзал в Москве','Ярославский железнодорожный вокзал','Ярославский вокзал Москва'],['1902–1904']],
    ['Конструктивизм','1920–1930-е годы','Пример — Дом культуры имени Русакова в Москве. Из фасада выступают три объёма зрительного зала.',['Советский конструктивизм','Русский конструктивизм'],['20–30-е годы XX века','20–30-е','1920–1930','1920–1939']],
    ['Высотное здание МГУ','1953','Сталинский ампир. Главное здание МГУ на Воробьёвых горах.',['МГУ','Высотка МГУ','Главное здание МГУ','Московский государственный университет','Главное здание Московского государственного университета','Здание МГУ','Высотка на Воробьевых горах','МГУ на Воробьевых горах','МГУ имени Ломоносова']]
  ];
  const entries=rows.map(([title,artist,note,aliases,dates=[]],i)=>({id:101+i,title,artist,note,aliases,dates,genre:[0,6,8,19].includes(i)?'style':'object',img:'arch-'+String(i+1).padStart(2,'0')+'.jpg'}));
  function dateKey(s){
    return String(s).normalize('NFKC').toLowerCase().replace(/[хі]/g,ch=>ch==='х'?'x':'i')
      .replace(/\b(xviii|xvii|xii|xi|xx)\b/g,r=>({xi:11,xii:12,xvii:17,xviii:18,xx:20})[r])
      .replace(/(?:век(?:ов|а|ах|е)?|вв?\.?|год(?:а|ы|у|ов|ах)?|гг?\.?|лет)/g,' ')
      .replace(/(\d)\s*[-–—]?\s*(?:ые|е|й)(?![а-я])/g,'$1')
      .replace(/[^a-zа-я0-9]+/g,' ').trim();
  }
  function check(item,title,author){
    const titleOk=[item.title,...item.aliases].some(x=>ArtAnswers.clean(x)===ArtAnswers.clean(title));
    const authorOk=[item.artist,...item.dates].some(x=>dateKey(x)===dateKey(author));
    return {title,author,titleOk,authorOk,correct:titleOk&&authorOk};
  }
  return {entries,check};
})();
const photoCredits=[
 [
  "https://commons.wikimedia.org/wiki/File:Saint_Sophia_Cathedral_in_Novgorod_pic1.JPG",
  "Alf van Beem",
  "Public domain",
  ""
 ],
 [
  "https://commons.wikimedia.org/wiki/File:Bogolyubovo_asv2019-01_img02_Intercession_Church.jpg",
  "A.Savin",
  "FAL",
  "https://artlibre.org/licence/lal/en"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:Nereditsa_05.jpg",
  "Wikingenge",
  "CC BY-SA 3.0",
  "https://creativecommons.org/licenses/by-sa/3.0"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:Dormition_Cathedral,_Moscow.jpg",
  "Daniel Kruczynski",
  "CC BY-SA 2.0",
  "https://creativecommons.org/licenses/by-sa/2.0"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:Saint_Basil%27s_Cathedral_in_Moscow.jpg",
  "Tsy1980",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:Kolomenskoe_Ascension_Church_and_the_bell_tower_of_the_George_Church.jpg",
  "A.Savin",
  "CC BY-SA 3.0",
  "https://creativecommons.org/licenses/by-sa/3.0"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:Wooden_church_and_house_01.jpg",
  "Alx0yago",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:Kizhi_06-2017_img08_Pogost_view.jpg",
  "A.Savin",
  "FAL",
  "https://artlibre.org/licence/lal/en"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:Moscow_Fili_ChurchProtectionTheotokos3.jpg",
  "Ludvig14",
  "CC BY-SA 3.0",
  "https://creativecommons.org/licenses/by-sa/3.0"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:Moscou-Kremlin-%D0%A2%D0%B5%D1%80%D0%B5%D0%BC%D0%BD%D0%BE%D0%B9_%D0%B4%D0%B2%D0%BE%D1%80%D0%B5%D1%86.jpg",
  "Kremlin.ru",
  "CC BY 4.0",
  "https://creativecommons.org/licenses/by/4.0"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:%D0%9F%D0%B5%D1%82%D1%80%D0%BE%D0%BF%D0%B0%D0%B2%D0%BB%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9_%D1%81%D0%BE%D0%B1%D0%BE%D1%80_%D0%B2_%D0%9A%D0%B0%D0%B7%D0%B0%D0%BD%D0%B8_00.jpg",
  "Insider",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:Peters_Great_boathouse_Saint_Peter_and_Paul_Cathedral_in_Saint_Petersburg.jpg",
  "Wolfgang Moroder",
  "CC BY-SA 3.0",
  "https://creativecommons.org/licenses/by-sa/3.0"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:Winter_Palace_Panorama_3.jpg",
  "Florstein (Telegram:WikiPhoto.Space)",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:RUS-2016-SPB-Tauride_Palace.jpg",
  "Godot13",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:Kazan_Cathedral_Saint_Petersburg.jpg",
  "Wolfgang Moroder",
  "CC BY-SA 3.0",
  "https://creativecommons.org/licenses/by-sa/3.0"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:Alexandrinsky_Theatre.jpg",
  "Florstein (Telegram:WikiPhoto.Space)",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:Cathedral_of_Christ_the_Saviour_-_Moscow_2024-8.jpg",
  "Юрий Д.К.",
  "CC BY 4.0",
  "https://creativecommons.org/licenses/by/4.0"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0_-_%D0%9A%D1%80%D0%B5%D0%BC%D0%BB%D1%8C,_%D0%91%D0%BE%D0%BB%D1%8C%D1%88%D0%BE%D0%B9_%D0%9A%D1%80%D0%B5%D0%BC%D0%BB%D0%B5%D0%B2%D1%81%D0%BA%D0%B8%D0%B9_%D0%B4%D0%B2%D0%BE%D1%80%D0%B5%D1%86.jpg",
  "Aniacra",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:Yaroslavsky_Train_Terminal,_Moscow,_Russia_-_2013-05-19_-_90650652.jpg",
  "Sergey Ashmarin",
  "CC BY-SA 3.0",
  "https://creativecommons.org/licenses/by-sa/3.0"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:Moscow_RusakovWorkersClub_2253.jpg",
  "Ludvig14",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0"
 ],
 [
  "https://commons.wikimedia.org/wiki/File:Moscow_State_University.jpg",
  "Dmitry A. Mottl",
  "CC BY-SA 3.0",
  "https://creativecommons.org/licenses/by-sa/3.0"
 ]
];
