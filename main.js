'use strict';

const { Plugin, ItemView, setIcon, Platform } = require('obsidian');

const VIEW_TYPE = 'mini-games-view';

/* ---------- languages ---------- */

const LANGS = [
  ['en', 'English'],
  ['ru', 'Русский'],
  ['uk', 'Українська'],
  ['de', 'Deutsch'],
  ['fr', 'Français'],
  ['es', 'Español'],
];
const LOCALES = { en: 'en-US', ru: 'ru-RU', uk: 'uk-UA', de: 'de-DE', fr: 'fr-FR', es: 'es-ES' };
let LANG = 'en';

const I18N = {
  en: {
    'app.title': 'Mini Games',
    'app.sub': 'Pick a game and take a short break.',
    'app.lang': 'Language',
    'app.notPlayed': 'Not played yet',
    'app.soon': 'Coming soon',
    'app.soonDesc': 'New games will appear here.',
    'app.allGames': 'All games',
    'app.open': 'Open mini games',
    'app.best': 'Best: {n}',
    'tier.easy': 'Easy',
    'tier.medium': 'Medium',
    'tier.hard': 'Hard',
    'common.pause': 'Paused',
    'common.continue': 'Continue',
    'common.again': 'Try again',
    'common.newGame': 'New game',
    'common.levels': 'Levels',

    'plane.name': 'Little Bird',
    'plane.desc': 'Tap to flap and steer the little bird through the gaps between brick towers. Pixel art, medals and just one more try.',
    'plane.hint': 'Space, ↑ or tap — flap · Esc — back to games',
    'plane.ready': 'Get ready!',
    'plane.start': 'Tap or press space to flap',
    'plane.resume': 'Tap to continue',
    'plane.retry': 'Tap to play again',
    'plane.over': 'Game over',
    'plane.newBest': 'New best!',
    'plane.medal': 'Medal',
    'plane.score': 'Score',
    'plane.bestShort': 'Best',
    'plane.new': 'NEW',

    'merge.name': 'Doubles',
    'merge.desc': 'Slide the tiles with arrows or swipes: equal numbers add up. Reach 2048.',
    'merge.hint': 'Arrows, WASD or swipe — slide · Esc — back to games',
    'merge.score': 'Score',
    'merge.won': '{n} reached!',
    'merge.wonText': 'You can keep going and score even more.',
    'merge.keep': 'Keep playing',
    'merge.noMoves': 'No moves left',
    'merge.final': 'Score: {n}',
    'merge.record': ' — a new best!',

    'moto.name': 'Motocross',
    'moto.desc': 'Ride a motorbike over hand-drawn tracks: throttle, brake and lean. 12 tracks from easy to hard.',
    'moto.hint': '↑ throttle · ↓ brake · ← → lean · R — restart · Esc — back',
    'moto.tracks': 'Tracks',
    'moto.restart': 'Restart (R)',
    'moto.leanBack': 'Lean back',
    'moto.leanFwd': 'Lean forward',
    'moto.brake': 'Brake',
    'moto.gas': 'Throttle',
    'moto.bestTime': 'Best: {t}',
    'moto.notDone': 'Not finished',
    'moto.locked': 'Finish the previous one',
    'moto.pauseText': 'Tap to continue.',
    'moto.crash': 'Crash!',
    'moto.crashText': 'Try again: R or Enter.',
    'moto.restartShort': 'Restart',
    'moto.toTracks': 'Tracks',
    'moto.next': 'Next track',
    'moto.newRecord': ' — new track record!',
    'moto.prevBest': ' · best {t}',
    'moto.finish': 'Finish!',
    'moto.allDone': 'All tracks done!',
    'moto.progress': 'Tracks done: {n} of {m}',
    'lvl.e1': 'First ride', 'lvl.e2': 'Waves', 'lvl.e3': 'Bumps', 'lvl.e4': 'The climb',
    'lvl.m1': 'Springboard', 'lvl.m2': 'Stairs', 'lvl.m3': 'Ravine', 'lvl.m4': 'Double jump',
    'lvl.h1': 'Rollercoaster', 'lvl.h2': 'Drops', 'lvl.h3': 'Sawtooth', 'lvl.h4': 'Finale',

    'sweets.name': 'Sweet Rows',
    'sweets.desc': 'Line up three matching sweets. 15 levels with goals, ice and stones.',
    'sweets.hint': 'Drag a sweet to its neighbour or tap two in turn · Esc — back',
    'sweets.restart': 'Restart the level',
    'sweets.moves': 'moves',
    'sweets.shuffle': 'No moves — shuffling',
    'sweets.combo3': 'Sweet!',
    'sweets.combo4': 'Great!',
    'sweets.combo5': 'Incredible!',
    'sweets.win': 'Level complete!',
    'sweets.lose': 'Out of moves',
    'sweets.points': 'Score: {n}',
    'sweets.bonus': ' (move bonus {n})',
    'sweets.left': 'Still to do: {list}. Try again!',
    'sweets.leftIce': 'ice {n}',
    'sweets.leftStones': 'stones {n}',
    'sweets.leftScore': 'points {n}',
    'sweets.c0': 'hearts', 'sweets.c1': 'lollipops', 'sweets.c2': 'stars',
    'sweets.c3': 'jellies', 'sweets.c4': 'drops', 'sweets.c5': 'crystals',
    'sweets.next': 'Next level',
    'sweets.again': 'Play again',
    'sweets.stars': 'Stars: {n} of {m}',
    'lvl.s1': 'First sweets', 'lvl.s2': 'Thin ice', 'lvl.s3': 'Hearts and drops', 'lvl.s4': 'Pebbles',
    'lvl.s5': 'Ice frame', 'lvl.s6': 'Double ice', 'lvl.s7': 'Sweet order', 'lvl.s8': 'Stone wall',
    'lvl.s9': 'Point hunt', 'lvl.s10': 'Ice cross', 'lvl.s11': 'Freezer', 'lvl.s12': 'Rubble',
    'lvl.s13': 'Big order', 'lvl.s14': 'Glacier', 'lvl.s15': 'Grand finale',
  },

  ru: {
    'app.title': 'Мини-игры',
    'app.sub': 'Выбери игру и передохни пару минут.',
    'app.lang': 'Язык',
    'app.notPlayed': 'Ещё не играли',
    'app.soon': 'Скоро',
    'app.soonDesc': 'Здесь появятся новые игры.',
    'app.allGames': 'Все игры',
    'app.open': 'Открыть мини-игры',
    'app.best': 'Рекорд: {n}',
    'tier.easy': 'Лёгкие',
    'tier.medium': 'Средние',
    'tier.hard': 'Сложные',
    'common.pause': 'Пауза',
    'common.continue': 'Продолжить',
    'common.again': 'Ещё раз',
    'common.newGame': 'Новая игра',
    'common.levels': 'Уровни',

    'plane.name': 'Птичка',
    'plane.desc': 'Тапай, чтобы птичка взмахнула крыльями и пролетела между кирпичными башнями. Пиксель-арт, медали и «ещё одна попытка».',
    'plane.hint': 'Пробел, ↑ или тап — взмах · Esc — к списку игр',
    'plane.ready': 'Приготовься!',
    'plane.start': 'Тап или пробел — взмах',
    'plane.resume': 'Тап — продолжить',
    'plane.retry': 'Тап — ещё раз',
    'plane.over': 'Игра окончена',
    'plane.newBest': 'Новый рекорд!',
    'plane.medal': 'Медаль',
    'plane.score': 'Счёт',
    'plane.bestShort': 'Рекорд',
    'plane.new': 'НОВЫЙ',

    'merge.name': 'Удвоение',
    'merge.desc': 'Сдвигай плитки стрелками или свайпом: одинаковые числа складываются. Дойди до 2048.',
    'merge.hint': 'Стрелки, WASD или свайп — сдвиг · Esc — к списку игр',
    'merge.score': 'Счёт',
    'merge.won': 'Есть {n}!',
    'merge.wonText': 'Можно играть дальше и набрать ещё больше.',
    'merge.keep': 'Играть дальше',
    'merge.noMoves': 'Ходов больше нет',
    'merge.final': 'Счёт: {n}',
    'merge.record': ' — это рекорд!',

    'moto.name': 'Мотокросс',
    'moto.desc': 'Проведи мотоцикл по нарисованным трассам: газ, тормоз и наклоны. 12 трасс от лёгких до сложных.',
    'moto.hint': '↑ газ · ↓ тормоз · ← → наклон · R — заново · Esc — назад',
    'moto.tracks': 'Трассы',
    'moto.restart': 'Заново (R)',
    'moto.leanBack': 'Наклон назад',
    'moto.leanFwd': 'Наклон вперёд',
    'moto.brake': 'Тормоз',
    'moto.gas': 'Газ',
    'moto.bestTime': 'Лучшее: {t}',
    'moto.notDone': 'Не пройдена',
    'moto.locked': 'Пройди предыдущую',
    'moto.pauseText': 'Нажми, чтобы продолжить.',
    'moto.crash': 'Авария',
    'moto.crashText': 'Попробуй ещё раз: R или Enter.',
    'moto.restartShort': 'Заново',
    'moto.toTracks': 'К трассам',
    'moto.next': 'Следующая трасса',
    'moto.newRecord': ' — новый рекорд трассы!',
    'moto.prevBest': ' · лучшее {t}',
    'moto.finish': 'Финиш!',
    'moto.allDone': 'Все трассы пройдены!',
    'moto.progress': 'Пройдено трасс: {n} из {m}',
    'lvl.e1': 'Первый выезд', 'lvl.e2': 'Волны', 'lvl.e3': 'Кочки', 'lvl.e4': 'Подъём',
    'lvl.m1': 'Трамплин', 'lvl.m2': 'Ступеньки', 'lvl.m3': 'Овраг', 'lvl.m4': 'Два прыжка',
    'lvl.h1': 'Горки', 'lvl.h2': 'Обрывы', 'lvl.h3': 'Пила', 'lvl.h4': 'Финал',

    'sweets.name': 'Сладкий ряд',
    'sweets.desc': 'Собирай по три одинаковые сладости в ряд. 15 уровней с целями, льдом и камнями.',
    'sweets.hint': 'Потяни сладость к соседней или нажми две по очереди · Esc — назад',
    'sweets.restart': 'Начать уровень заново',
    'sweets.moves': 'ходов',
    'sweets.shuffle': 'Ходов нет — перемешиваем',
    'sweets.combo3': 'Здорово!',
    'sweets.combo4': 'Отлично!',
    'sweets.combo5': 'Невероятно!',
    'sweets.win': 'Уровень пройден!',
    'sweets.lose': 'Ходы закончились',
    'sweets.points': 'Очки: {n}',
    'sweets.bonus': ' (бонус за ходы {n})',
    'sweets.left': 'Осталось: {list}. Попробуй ещё раз!',
    'sweets.leftIce': 'лёд {n}',
    'sweets.leftStones': 'камни {n}',
    'sweets.leftScore': 'очков {n}',
    'sweets.c0': 'сердечки', 'sweets.c1': 'леденцы', 'sweets.c2': 'звёзды',
    'sweets.c3': 'мармелад', 'sweets.c4': 'капли', 'sweets.c5': 'кристаллы',
    'sweets.next': 'Следующий уровень',
    'sweets.again': 'Ещё раз',
    'sweets.stars': 'Звёзд: {n} из {m}',
    'lvl.s1': 'Первые сладости', 'lvl.s2': 'Тонкий лёд', 'lvl.s3': 'Сердечки и капли', 'lvl.s4': 'Камешки',
    'lvl.s5': 'Ледяная рамка', 'lvl.s6': 'Двойной лёд', 'lvl.s7': 'Сладкий заказ', 'lvl.s8': 'Каменная стена',
    'lvl.s9': 'Охота за очками', 'lvl.s10': 'Ледяной крест', 'lvl.s11': 'Морозилка', 'lvl.s12': 'Завал',
    'lvl.s13': 'Большой заказ', 'lvl.s14': 'Ледник', 'lvl.s15': 'Большой финал',
  },

  uk: {
    'app.title': 'Міні-ігри',
    'app.sub': 'Обери гру й відпочинь кілька хвилин.',
    'app.lang': 'Мова',
    'app.notPlayed': 'Ще не грали',
    'app.soon': 'Незабаром',
    'app.soonDesc': 'Тут з’являться нові ігри.',
    'app.allGames': 'Усі ігри',
    'app.open': 'Відкрити міні-ігри',
    'app.best': 'Рекорд: {n}',
    'tier.easy': 'Легкі',
    'tier.medium': 'Середні',
    'tier.hard': 'Складні',
    'common.pause': 'Пауза',
    'common.continue': 'Продовжити',
    'common.again': 'Ще раз',
    'common.newGame': 'Нова гра',
    'common.levels': 'Рівні',

    'plane.name': 'Пташка',
    'plane.desc': 'Тапай, щоб пташка змахнула крилами й пролетіла між цегляними вежами. Піксель-арт, медалі й «ще одна спроба».',
    'plane.hint': 'Пробіл, ↑ або тап — змах · Esc — до списку ігор',
    'plane.ready': 'Приготуйся!',
    'plane.start': 'Тап або пробіл — змах',
    'plane.resume': 'Тап — продовжити',
    'plane.retry': 'Тап — ще раз',
    'plane.over': 'Гру завершено',
    'plane.newBest': 'Новий рекорд!',
    'plane.medal': 'Медаль',
    'plane.score': 'Рахунок',
    'plane.bestShort': 'Рекорд',
    'plane.new': 'НОВИЙ',

    'merge.name': 'Подвоєння',
    'merge.desc': 'Зсувай плитки стрілками або свайпом: однакові числа додаються. Дійди до 2048.',
    'merge.hint': 'Стрілки, WASD або свайп — зсув · Esc — до списку ігор',
    'merge.score': 'Рахунок',
    'merge.won': 'Є {n}!',
    'merge.wonText': 'Можна грати далі й набрати ще більше.',
    'merge.keep': 'Грати далі',
    'merge.noMoves': 'Ходів більше немає',
    'merge.final': 'Рахунок: {n}',
    'merge.record': ' — це рекорд!',

    'moto.name': 'Мотокрос',
    'moto.desc': 'Проведи мотоцикл намальованими трасами: газ, гальмо й нахили. 12 трас від легких до складних.',
    'moto.hint': '↑ газ · ↓ гальмо · ← → нахил · R — заново · Esc — назад',
    'moto.tracks': 'Траси',
    'moto.restart': 'Заново (R)',
    'moto.leanBack': 'Нахил назад',
    'moto.leanFwd': 'Нахил уперед',
    'moto.brake': 'Гальмо',
    'moto.gas': 'Газ',
    'moto.bestTime': 'Найкраще: {t}',
    'moto.notDone': 'Не пройдена',
    'moto.locked': 'Пройди попередню',
    'moto.pauseText': 'Натисни, щоб продовжити.',
    'moto.crash': 'Аварія',
    'moto.crashText': 'Спробуй ще раз: R або Enter.',
    'moto.restartShort': 'Заново',
    'moto.toTracks': 'До трас',
    'moto.next': 'Наступна траса',
    'moto.newRecord': ' — новий рекорд траси!',
    'moto.prevBest': ' · найкраще {t}',
    'moto.finish': 'Фініш!',
    'moto.allDone': 'Усі траси пройдено!',
    'moto.progress': 'Пройдено трас: {n} з {m}',
    'lvl.e1': 'Перший виїзд', 'lvl.e2': 'Хвилі', 'lvl.e3': 'Купини', 'lvl.e4': 'Підйом',
    'lvl.m1': 'Трамплін', 'lvl.m2': 'Сходинки', 'lvl.m3': 'Яр', 'lvl.m4': 'Два стрибки',
    'lvl.h1': 'Гірки', 'lvl.h2': 'Урвища', 'lvl.h3': 'Пилка', 'lvl.h4': 'Фінал',

    'sweets.name': 'Солодкий ряд',
    'sweets.desc': 'Збирай по три однакові солодощі в ряд. 15 рівнів із цілями, кригою та камінням.',
    'sweets.hint': 'Потягни солодощ до сусідньої або натисни дві по черзі · Esc — назад',
    'sweets.restart': 'Почати рівень заново',
    'sweets.moves': 'ходів',
    'sweets.shuffle': 'Ходів немає — перемішуємо',
    'sweets.combo3': 'Чудово!',
    'sweets.combo4': 'Відмінно!',
    'sweets.combo5': 'Неймовірно!',
    'sweets.win': 'Рівень пройдено!',
    'sweets.lose': 'Ходи закінчилися',
    'sweets.points': 'Очки: {n}',
    'sweets.bonus': ' (бонус за ходи {n})',
    'sweets.left': 'Залишилося: {list}. Спробуй ще раз!',
    'sweets.leftIce': 'крига {n}',
    'sweets.leftStones': 'каміння {n}',
    'sweets.leftScore': 'очок {n}',
    'sweets.c0': 'сердечка', 'sweets.c1': 'льодяники', 'sweets.c2': 'зірки',
    'sweets.c3': 'мармелад', 'sweets.c4': 'краплі', 'sweets.c5': 'кристали',
    'sweets.next': 'Наступний рівень',
    'sweets.again': 'Ще раз',
    'sweets.stars': 'Зірок: {n} з {m}',
    'lvl.s1': 'Перші солодощі', 'lvl.s2': 'Тонка крига', 'lvl.s3': 'Сердечка й краплі', 'lvl.s4': 'Камінці',
    'lvl.s5': 'Крижана рамка', 'lvl.s6': 'Подвійна крига', 'lvl.s7': 'Солодке замовлення', 'lvl.s8': 'Кам’яна стіна',
    'lvl.s9': 'Полювання на очки', 'lvl.s10': 'Крижаний хрест', 'lvl.s11': 'Морозилка', 'lvl.s12': 'Завал',
    'lvl.s13': 'Велике замовлення', 'lvl.s14': 'Льодовик', 'lvl.s15': 'Великий фінал',
  },

  de: {
    'app.title': 'Minispiele',
    'app.sub': 'Wähle ein Spiel und mach eine kurze Pause.',
    'app.lang': 'Sprache',
    'app.notPlayed': 'Noch nicht gespielt',
    'app.soon': 'Demnächst',
    'app.soonDesc': 'Hier erscheinen neue Spiele.',
    'app.allGames': 'Alle Spiele',
    'app.open': 'Minispiele öffnen',
    'app.best': 'Rekord: {n}',
    'tier.easy': 'Leicht',
    'tier.medium': 'Mittel',
    'tier.hard': 'Schwer',
    'common.pause': 'Pause',
    'common.continue': 'Weiter',
    'common.again': 'Nochmal',
    'common.newGame': 'Neues Spiel',
    'common.levels': 'Level',

    'plane.name': 'Vögelchen',
    'plane.desc': 'Tippe, damit das Vögelchen flattert und durch die Lücken zwischen Backsteintürmen fliegt. Pixelgrafik, Medaillen und noch ein Versuch.',
    'plane.hint': 'Leertaste, ↑ oder Tippen — flattern · Esc — zur Spieleliste',
    'plane.ready': 'Mach dich bereit!',
    'plane.start': 'Tippen oder Leertaste — flattern',
    'plane.resume': 'Tippen — weiter',
    'plane.retry': 'Tippen — nochmal',
    'plane.over': 'Spiel vorbei',
    'plane.newBest': 'Neuer Rekord!',
    'plane.medal': 'Medaille',
    'plane.score': 'Punkte',
    'plane.bestShort': 'Rekord',
    'plane.new': 'NEU',

    'merge.name': 'Verdoppeln',
    'merge.desc': 'Schiebe die Kacheln mit Pfeilen oder Wischen: gleiche Zahlen addieren sich. Erreiche 2048.',
    'merge.hint': 'Pfeile, WASD oder Wischen — schieben · Esc — zur Spieleliste',
    'merge.score': 'Punkte',
    'merge.won': '{n} geschafft!',
    'merge.wonText': 'Du kannst weiterspielen und noch mehr holen.',
    'merge.keep': 'Weiterspielen',
    'merge.noMoves': 'Keine Züge mehr',
    'merge.final': 'Punkte: {n}',
    'merge.record': ' — neuer Rekord!',

    'moto.name': 'Motocross',
    'moto.desc': 'Fahr ein Motorrad über gezeichnete Strecken: Gas, Bremse und Gewicht verlagern. 12 Strecken von leicht bis schwer.',
    'moto.hint': '↑ Gas · ↓ Bremse · ← → kippen · R — neu · Esc — zurück',
    'moto.tracks': 'Strecken',
    'moto.restart': 'Neu starten (R)',
    'moto.leanBack': 'Nach hinten',
    'moto.leanFwd': 'Nach vorne',
    'moto.brake': 'Bremse',
    'moto.gas': 'Gas',
    'moto.bestTime': 'Bestzeit: {t}',
    'moto.notDone': 'Nicht geschafft',
    'moto.locked': 'Erst die vorige schaffen',
    'moto.pauseText': 'Tippe, um weiterzufahren.',
    'moto.crash': 'Sturz!',
    'moto.crashText': 'Versuch es nochmal: R oder Enter.',
    'moto.restartShort': 'Neu starten',
    'moto.toTracks': 'Zu den Strecken',
    'moto.next': 'Nächste Strecke',
    'moto.newRecord': ' — neuer Streckenrekord!',
    'moto.prevBest': ' · Bestzeit {t}',
    'moto.finish': 'Ziel!',
    'moto.allDone': 'Alle Strecken geschafft!',
    'moto.progress': 'Strecken geschafft: {n} von {m}',
    'lvl.e1': 'Erste Fahrt', 'lvl.e2': 'Wellen', 'lvl.e3': 'Buckel', 'lvl.e4': 'Der Anstieg',
    'lvl.m1': 'Sprungschanze', 'lvl.m2': 'Treppen', 'lvl.m3': 'Schlucht', 'lvl.m4': 'Doppelsprung',
    'lvl.h1': 'Achterbahn', 'lvl.h2': 'Abgründe', 'lvl.h3': 'Sägezahn', 'lvl.h4': 'Finale',

    'sweets.name': 'Süße Reihe',
    'sweets.desc': 'Bring drei gleiche Süßigkeiten in eine Reihe. 15 Level mit Zielen, Eis und Steinen.',
    'sweets.hint': 'Ziehe eine Süßigkeit zum Nachbarn oder tippe zwei nacheinander · Esc — zurück',
    'sweets.restart': 'Level neu starten',
    'sweets.moves': 'Züge',
    'sweets.shuffle': 'Keine Züge — wird gemischt',
    'sweets.combo3': 'Lecker!',
    'sweets.combo4': 'Super!',
    'sweets.combo5': 'Unglaublich!',
    'sweets.win': 'Level geschafft!',
    'sweets.lose': 'Keine Züge mehr',
    'sweets.points': 'Punkte: {n}',
    'sweets.bonus': ' (Zugbonus {n})',
    'sweets.left': 'Noch offen: {list}. Versuch es nochmal!',
    'sweets.leftIce': 'Eis {n}',
    'sweets.leftStones': 'Steine {n}',
    'sweets.leftScore': 'Punkte {n}',
    'sweets.c0': 'Herzen', 'sweets.c1': 'Lutscher', 'sweets.c2': 'Sterne',
    'sweets.c3': 'Gummis', 'sweets.c4': 'Tropfen', 'sweets.c5': 'Kristalle',
    'sweets.next': 'Nächstes Level',
    'sweets.again': 'Nochmal spielen',
    'sweets.stars': 'Sterne: {n} von {m}',
    'lvl.s1': 'Erste Süßigkeiten', 'lvl.s2': 'Dünnes Eis', 'lvl.s3': 'Herzen und Tropfen', 'lvl.s4': 'Kieselsteine',
    'lvl.s5': 'Eisrahmen', 'lvl.s6': 'Doppeltes Eis', 'lvl.s7': 'Süße Bestellung', 'lvl.s8': 'Steinmauer',
    'lvl.s9': 'Punktejagd', 'lvl.s10': 'Eiskreuz', 'lvl.s11': 'Gefrierfach', 'lvl.s12': 'Geröll',
    'lvl.s13': 'Große Bestellung', 'lvl.s14': 'Gletscher', 'lvl.s15': 'Großes Finale',
  },

  fr: {
    'app.title': 'Mini-jeux',
    'app.sub': 'Choisis un jeu et fais une petite pause.',
    'app.lang': 'Langue',
    'app.notPlayed': 'Pas encore joué',
    'app.soon': 'Bientôt',
    'app.soonDesc': 'De nouveaux jeux arriveront ici.',
    'app.allGames': 'Tous les jeux',
    'app.open': 'Ouvrir les mini-jeux',
    'app.best': 'Record : {n}',
    'tier.easy': 'Faciles',
    'tier.medium': 'Moyens',
    'tier.hard': 'Difficiles',
    'common.pause': 'Pause',
    'common.continue': 'Continuer',
    'common.again': 'Rejouer',
    'common.newGame': 'Nouvelle partie',
    'common.levels': 'Niveaux',

    'plane.name': 'Petit oiseau',
    'plane.desc': 'Touche l’écran pour faire battre des ailes au petit oiseau entre les tours de briques. Pixel art, médailles et encore un essai.',
    'plane.hint': 'Espace, ↑ ou toucher — battre des ailes · Échap — liste des jeux',
    'plane.ready': 'Prépare-toi !',
    'plane.start': 'Touche ou espace pour battre des ailes',
    'plane.resume': 'Touche pour continuer',
    'plane.retry': 'Touche pour rejouer',
    'plane.over': 'Partie terminée',
    'plane.newBest': 'Nouveau record !',
    'plane.medal': 'Médaille',
    'plane.score': 'Score',
    'plane.bestShort': 'Record',
    'plane.new': 'NOUVEAU',

    'merge.name': 'Doublons',
    'merge.desc': 'Fais glisser les tuiles avec les flèches ou en balayant : les nombres égaux s’additionnent. Atteins 2048.',
    'merge.hint': 'Flèches, WASD ou balayage — glisser · Échap — liste des jeux',
    'merge.score': 'Score',
    'merge.won': '{n} atteint !',
    'merge.wonText': 'Tu peux continuer et marquer encore plus.',
    'merge.keep': 'Continuer',
    'merge.noMoves': 'Plus aucun coup',
    'merge.final': 'Score : {n}',
    'merge.record': ' — nouveau record !',

    'moto.name': 'Motocross',
    'moto.desc': 'Pilote une moto sur des pistes dessinées : gaz, frein et inclinaison. 12 pistes, des faciles aux difficiles.',
    'moto.hint': '↑ gaz · ↓ frein · ← → pencher · R — recommencer · Échap — retour',
    'moto.tracks': 'Pistes',
    'moto.restart': 'Recommencer (R)',
    'moto.leanBack': 'Pencher en arrière',
    'moto.leanFwd': 'Pencher en avant',
    'moto.brake': 'Frein',
    'moto.gas': 'Gaz',
    'moto.bestTime': 'Meilleur : {t}',
    'moto.notDone': 'Pas terminée',
    'moto.locked': 'Termine la précédente',
    'moto.pauseText': 'Touche pour continuer.',
    'moto.crash': 'Chute !',
    'moto.crashText': 'Réessaie : R ou Entrée.',
    'moto.restartShort': 'Recommencer',
    'moto.toTracks': 'Pistes',
    'moto.next': 'Piste suivante',
    'moto.newRecord': ' — nouveau record de la piste !',
    'moto.prevBest': ' · meilleur {t}',
    'moto.finish': 'Arrivée !',
    'moto.allDone': 'Toutes les pistes terminées !',
    'moto.progress': 'Pistes terminées : {n} sur {m}',
    'lvl.e1': 'Première sortie', 'lvl.e2': 'Vagues', 'lvl.e3': 'Bosses', 'lvl.e4': 'La montée',
    'lvl.m1': 'Tremplin', 'lvl.m2': 'Marches', 'lvl.m3': 'Ravin', 'lvl.m4': 'Double saut',
    'lvl.h1': 'Montagnes russes', 'lvl.h2': 'Falaises', 'lvl.h3': 'Dents de scie', 'lvl.h4': 'Finale',

    'sweets.name': 'Rangée sucrée',
    'sweets.desc': 'Aligne trois bonbons identiques. 15 niveaux avec objectifs, glace et pierres.',
    'sweets.hint': 'Glisse un bonbon vers son voisin ou touche-en deux à la suite · Échap — retour',
    'sweets.restart': 'Recommencer le niveau',
    'sweets.moves': 'coups',
    'sweets.shuffle': 'Aucun coup — on mélange',
    'sweets.combo3': 'Délicieux !',
    'sweets.combo4': 'Excellent !',
    'sweets.combo5': 'Incroyable !',
    'sweets.win': 'Niveau réussi !',
    'sweets.lose': 'Plus de coups',
    'sweets.points': 'Score : {n}',
    'sweets.bonus': ' (bonus de coups {n})',
    'sweets.left': 'Reste : {list}. Réessaie !',
    'sweets.leftIce': 'glace {n}',
    'sweets.leftStones': 'pierres {n}',
    'sweets.leftScore': 'points {n}',
    'sweets.c0': 'cœurs', 'sweets.c1': 'sucettes', 'sweets.c2': 'étoiles',
    'sweets.c3': 'gelées', 'sweets.c4': 'gouttes', 'sweets.c5': 'cristaux',
    'sweets.next': 'Niveau suivant',
    'sweets.again': 'Rejouer',
    'sweets.stars': 'Étoiles : {n} sur {m}',
    'lvl.s1': 'Premières douceurs', 'lvl.s2': 'Glace fine', 'lvl.s3': 'Cœurs et gouttes', 'lvl.s4': 'Cailloux',
    'lvl.s5': 'Cadre de glace', 'lvl.s6': 'Double glace', 'lvl.s7': 'Commande sucrée', 'lvl.s8': 'Mur de pierre',
    'lvl.s9': 'Chasse aux points', 'lvl.s10': 'Croix de glace', 'lvl.s11': 'Congélateur', 'lvl.s12': 'Éboulis',
    'lvl.s13': 'Grosse commande', 'lvl.s14': 'Glacier', 'lvl.s15': 'Grande finale',
  },

  es: {
    'app.title': 'Minijuegos',
    'app.sub': 'Elige un juego y tómate un pequeño descanso.',
    'app.lang': 'Idioma',
    'app.notPlayed': 'Aún sin jugar',
    'app.soon': 'Próximamente',
    'app.soonDesc': 'Aquí aparecerán juegos nuevos.',
    'app.allGames': 'Todos los juegos',
    'app.open': 'Abrir minijuegos',
    'app.best': 'Récord: {n}',
    'tier.easy': 'Fáciles',
    'tier.medium': 'Intermedios',
    'tier.hard': 'Difíciles',
    'common.pause': 'Pausa',
    'common.continue': 'Continuar',
    'common.again': 'Otra vez',
    'common.newGame': 'Nueva partida',
    'common.levels': 'Niveles',

    'plane.name': 'Pajarito',
    'plane.desc': 'Toca para que el pajarito aletee entre las torres de ladrillo. Pixel art, medallas y un intento más.',
    'plane.hint': 'Espacio, ↑ o toque — aletear · Esc — lista de juegos',
    'plane.ready': '¡Prepárate!',
    'plane.start': 'Toca o pulsa espacio para aletear',
    'plane.resume': 'Toca para seguir',
    'plane.retry': 'Toca para jugar otra vez',
    'plane.over': 'Fin del juego',
    'plane.newBest': '¡Nuevo récord!',
    'plane.medal': 'Medalla',
    'plane.score': 'Puntos',
    'plane.bestShort': 'Récord',
    'plane.new': 'NUEVO',

    'merge.name': 'Dobles',
    'merge.desc': 'Desliza las fichas con las flechas o deslizando: los números iguales se suman. Llega a 2048.',
    'merge.hint': 'Flechas, WASD o deslizar — mover · Esc — lista de juegos',
    'merge.score': 'Puntos',
    'merge.won': '¡{n} conseguido!',
    'merge.wonText': 'Puedes seguir jugando y sumar aún más.',
    'merge.keep': 'Seguir jugando',
    'merge.noMoves': 'No quedan movimientos',
    'merge.final': 'Puntos: {n}',
    'merge.record': ' — ¡nuevo récord!',

    'moto.name': 'Motocross',
    'moto.desc': 'Conduce una moto por pistas dibujadas: acelerar, frenar e inclinarse. 12 pistas de fáciles a difíciles.',
    'moto.hint': '↑ acelerar · ↓ frenar · ← → inclinar · R — reiniciar · Esc — atrás',
    'moto.tracks': 'Pistas',
    'moto.restart': 'Reiniciar (R)',
    'moto.leanBack': 'Inclinar atrás',
    'moto.leanFwd': 'Inclinar adelante',
    'moto.brake': 'Freno',
    'moto.gas': 'Acelerar',
    'moto.bestTime': 'Mejor: {t}',
    'moto.notDone': 'Sin completar',
    'moto.locked': 'Completa la anterior',
    'moto.pauseText': 'Toca para continuar.',
    'moto.crash': '¡Caída!',
    'moto.crashText': 'Inténtalo de nuevo: R o Enter.',
    'moto.restartShort': 'Reiniciar',
    'moto.toTracks': 'Pistas',
    'moto.next': 'Siguiente pista',
    'moto.newRecord': ' — ¡nuevo récord de la pista!',
    'moto.prevBest': ' · mejor {t}',
    'moto.finish': '¡Meta!',
    'moto.allDone': '¡Todas las pistas completadas!',
    'moto.progress': 'Pistas completadas: {n} de {m}',
    'lvl.e1': 'Primera salida', 'lvl.e2': 'Olas', 'lvl.e3': 'Baches', 'lvl.e4': 'La subida',
    'lvl.m1': 'Trampolín', 'lvl.m2': 'Escalones', 'lvl.m3': 'Barranco', 'lvl.m4': 'Doble salto',
    'lvl.h1': 'Montaña rusa', 'lvl.h2': 'Precipicios', 'lvl.h3': 'Dientes de sierra', 'lvl.h4': 'Final',

    'sweets.name': 'Fila dulce',
    'sweets.desc': 'Junta tres dulces iguales en fila. 15 niveles con objetivos, hielo y piedras.',
    'sweets.hint': 'Arrastra un dulce hacia su vecino o toca dos seguidos · Esc — atrás',
    'sweets.restart': 'Reiniciar el nivel',
    'sweets.moves': 'movimientos',
    'sweets.shuffle': 'Sin movimientos — mezclando',
    'sweets.combo3': '¡Dulce!',
    'sweets.combo4': '¡Genial!',
    'sweets.combo5': '¡Increíble!',
    'sweets.win': '¡Nivel superado!',
    'sweets.lose': 'Sin movimientos',
    'sweets.points': 'Puntos: {n}',
    'sweets.bonus': ' (bonus por movimientos {n})',
    'sweets.left': 'Falta: {list}. ¡Inténtalo de nuevo!',
    'sweets.leftIce': 'hielo {n}',
    'sweets.leftStones': 'piedras {n}',
    'sweets.leftScore': 'puntos {n}',
    'sweets.c0': 'corazones', 'sweets.c1': 'piruletas', 'sweets.c2': 'estrellas',
    'sweets.c3': 'gominolas', 'sweets.c4': 'gotas', 'sweets.c5': 'cristales',
    'sweets.next': 'Siguiente nivel',
    'sweets.again': 'Jugar otra vez',
    'sweets.stars': 'Estrellas: {n} de {m}',
    'lvl.s1': 'Primeros dulces', 'lvl.s2': 'Hielo fino', 'lvl.s3': 'Corazones y gotas', 'lvl.s4': 'Piedrecitas',
    'lvl.s5': 'Marco de hielo', 'lvl.s6': 'Hielo doble', 'lvl.s7': 'Pedido dulce', 'lvl.s8': 'Muro de piedra',
    'lvl.s9': 'Caza de puntos', 'lvl.s10': 'Cruz de hielo', 'lvl.s11': 'Congelador', 'lvl.s12': 'Escombros',
    'lvl.s13': 'Gran pedido', 'lvl.s14': 'Glaciar', 'lvl.s15': 'Gran final',
  },
};

function t(key, vars) {
  let s = (I18N[LANG] && I18N[LANG][key]) ?? I18N.en[key] ?? key;
  if (vars) for (const k in vars) s = s.split('{' + k + '}').join(String(vars[k]));
  return s;
}

function nf(n) {
  return Number(n).toLocaleString(LOCALES[LANG] || 'en-US');
}

/** Obsidian keeps its interface language in localStorage ('language'); English when unset. */
function detectLang() {
  let l = 'en';
  try {
    l = (window.localStorage.getItem('language') || 'en').toLowerCase();
  } catch (e) {
    l = 'en';
  }
  if (l.startsWith('uk')) return 'uk';
  const short = l.slice(0, 2);
  return LANGS.some(([code]) => code === short) ? short : 'en';
}

/* ---------- helpers ---------- */

function el(tag, cls, parent, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  if (parent) parent.appendChild(e);
  return e;
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

/** Resolves theme CSS variables to plain rgb() strings usable on a canvas. */
function themeColors(node) {
  const probe = el('span', null, node);
  probe.style.display = 'none';
  const get = (expr) => {
    probe.style.color = '';
    probe.style.color = expr;
    return getComputedStyle(probe).color;
  };
  const c = {
    paper: get('var(--background-primary, #ffffff)'),
    paper2: get('var(--background-secondary, #f2f2f2)'),
    line: get('var(--background-modifier-border, #dddddd)'),
    text: get('var(--text-normal, #222222)'),
    muted: get('var(--text-muted, #777777)'),
    faint: get('var(--text-faint, #aaaaaa)'),
    accent: get('var(--interactive-accent, #7b6cd9)'),
    red: get('var(--color-red, #e5484d)'),
    yellow: get('var(--color-yellow, #e0ac00)'),
    books: [
      get('var(--color-red, #e5484d)'),
      get('var(--color-orange, #e97b2e)'),
      get('var(--color-yellow, #e0ac00)'),
      get('var(--color-green, #08b94e)'),
      get('var(--color-cyan, #00bfbc)'),
      get('var(--color-blue, #086ddd)'),
      get('var(--color-purple, #7852ee)'),
      get('var(--color-pink, #d53984)'),
    ],
  };
  c.font = getComputedStyle(node).fontFamily || 'sans-serif';
  probe.remove();
  return c;
}

function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  if (g.roundRect) g.roundRect(x, y, w, h, r);
  else g.rect(x, y, w, h);
}

/* ---------- game: Птичка (pixel bird) ---------- */

// The world is drawn as pixel art on a 144×256 buffer and scaled up without smoothing.
const BW = 144;
const BH = 256;
const B_GROUND = 216;
const B_STEP = 1 / 120;
const B_GRAVITY = 560;
const B_FLAP = -158;
const B_MAX_FALL = 270;
const B_X = 40;
const B_R = 5.5;
const T_W = 24;
const T_GAP = 54;
const T_SPACING = 86;
const B_SPEED = 62;

const BIRD_BODY = [
  '......KKKKKK.....',
  '....KKDDBBWWKK...',
  '...KDDBBBWWWWWK..',
  '..KDBBBBBWWWKKWK.',
  '.KBBBBBBBWWWKKWK.',
  '.KBBBBBBBBWWWWWK.',
  'KBBBBBBBBBKKKKKKK',
  'KBBBBBBBBKOOOOOOK',
  'KLBBBBBBBBKRRRRK.',
  '.KLLBBBBBBBKKKK..',
  '..KKLLLLLLLK.....',
  '....KKKKKKK......',
];
const BIRD_WINGS = [
  ['KKKKK.', 'KWWWWK', 'KWWWWK', '.KKKK.'],
  ['.KKK..', 'KWWWK.', 'KWWWWK', '.KKKKK'],
  ['KKKKK.', 'KWWWWK', '.KWWWK', '..KKK.'],
];
const BIRD_PAL = { K: '#1b1f3b', B: '#4dabf7', L: '#1c7ed6', D: '#a5d8ff', W: '#ffffff', O: '#ff922b', R: '#e8590c' };

const PIXEL_DIGITS = [
  ['.##.', '#..#', '#..#', '#..#', '#..#', '.##.'],
  ['.#..', '##..', '.#..', '.#..', '.#..', '###.'],
  ['.##.', '#..#', '..#.', '.#..', '#...', '####'],
  ['###.', '...#', '.##.', '...#', '...#', '###.'],
  ['#..#', '#..#', '####', '...#', '...#', '...#'],
  ['####', '#...', '###.', '...#', '...#', '###.'],
  ['.##.', '#...', '###.', '#..#', '#..#', '.##.'],
  ['####', '...#', '..#.', '.#..', '.#..', '.#..'],
  ['.##.', '#..#', '.##.', '#..#', '#..#', '.##.'],
  ['.##.', '#..#', '#..#', '.###', '...#', '.##.'],
];

const BIRD_THEMES = {
  day: {
    sky: ['#4ec0e9', '#5ac6ec', '#66ccef', '#73d2f1', '#80d8f3', '#8ddef5', '#9ae4f7', '#a7eaf9'],
    far: '#b8e3d0', hill: '#86c97a', hillTop: '#6fb565', tree: '#3f8f45', trunk: '#7a4b2a', cloud: '#ffffff', sun: '#fff3b0', stars: false,
  },
  dusk: {
    sky: ['#2b2d6e', '#3d3a85', '#5a4699', '#7d519f', '#a75b9b', '#d0698f', '#f08a7e', '#f8a978'],
    far: '#8a6f9e', hill: '#5b6f8f', hillTop: '#4a5c7a', tree: '#2f3f5c', trunk: '#3b2b3f', cloud: '#f6c1c8', sun: '#ffe8a3', stars: true,
  },
};

function pixelCanvas(w, h) {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  return cv;
}

function pixelSprite(rows, pal) {
  const cv = pixelCanvas(rows[0].length, rows.length);
  const g = cv.getContext('2d');
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const col = pal[row[x]];
      if (col) {
        g.fillStyle = col;
        g.fillRect(x, y, 1, 1);
      }
    }
  });
  return cv;
}

function circleHitsRect(cx, cy, r, x, y, w, h) {
  const nx = clamp(cx, x, x + w);
  const ny = clamp(cy, y, y + h);
  const dx = cx - nx;
  const dy = cy - ny;
  return dx * dx + dy * dy < r * r;
}

class BirdGame {
  constructor(host, ctx) {
    this.ctx = ctx;
    this.best = ctx.best || 0;
    this.wrap = el('div', 'mg-stage', host);
    this.wrap.tabIndex = 0;
    this.canvas = el('canvas', 'mg-canvas mg1-canvas', this.wrap);
    this.g = this.canvas.getContext('2d');
    this.buf = pixelCanvas(BW, BH);
    this.b = this.buf.getContext('2d');
    this.frames = BIRD_WINGS.map((wing, i) => {
      const cv = pixelSprite(BIRD_BODY, BIRD_PAL);
      cv.getContext('2d').drawImage(pixelSprite(wing, BIRD_PAL), 1, [5, 3, 6][i]);
      return cv;
    });
    this.scale = 1;
    this.acc = 0;
    this.reset();

    this.onPointer = (e) => {
      e.preventDefault();
      this.wrap.focus({ preventScroll: true });
      this.press();
    };
    this.onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        this.ctx.onExit();
        return;
      }
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Enter') {
        e.preventDefault();
        if (!e.repeat) this.press();
      }
    };
    this.onBlur = () => {
      if (this.state === 'playing') this.state = 'paused';
    };
    this.canvas.addEventListener('pointerdown', this.onPointer);
    this.wrap.addEventListener('keydown', this.onKey);
    this.wrap.addEventListener('blur', this.onBlur);

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(this.wrap);
    this.resize();

    this.last = performance.now();
    this.loop = (now) => {
      const dt = Math.min((now - this.last) / 1000, 0.1);
      this.last = now;
      this.acc += dt;
      while (this.acc >= B_STEP) {
        this.update(B_STEP);
        this.acc -= B_STEP;
      }
      this.draw();
      this.raf = requestAnimationFrame(this.loop);
    };
    this.raf = requestAnimationFrame(this.loop);
    setTimeout(() => this.wrap.focus({ preventScroll: true }), 0);
  }

  destroy() {
    cancelAnimationFrame(this.raf);
    this.ro.disconnect();
    this.canvas.removeEventListener('pointerdown', this.onPointer);
    this.wrap.removeEventListener('keydown', this.onKey);
    this.wrap.removeEventListener('blur', this.onBlur);
    this.wrap.remove();
  }

  resize() {
    const cw = this.wrap.clientWidth;
    const ch = this.wrap.clientHeight;
    if (!cw || !ch) return;
    const s = Math.min(cw / BW, ch / BH);
    const dpr = window.devicePixelRatio || 1;
    this.canvas.style.width = Math.floor(BW * s) + 'px';
    this.canvas.style.height = Math.floor(BH * s) + 'px';
    this.canvas.width = Math.round(BW * s * dpr);
    this.canvas.height = Math.round(BH * s * dpr);
    this.scale = this.canvas.width / BW;
  }

  reset() {
    const theme = Math.random() < 0.7 ? 'day' : 'dusk';
    if (theme !== this.themeName) {
      this.themeName = theme;
      this.buildArt(BIRD_THEMES[theme]);
    }
    this.state = 'ready';
    this.y = BH * 0.42;
    this.vy = 0;
    this.rot = 0;
    this.flapT = 1;
    this.t = 0;
    this.scroll = 0;
    this.score = 0;
    this.towers = [];
    this.newBest = false;
    this.flash = 0;
    this.shake = 0;
    this.overT = 0;
  }

  /* ----- art, built once per theme ----- */

  buildArt(th) {
    // sky with sun or moon and stars
    this.sky = pixelCanvas(BW, B_GROUND);
    let g = this.sky.getContext('2d');
    const band = Math.ceil(B_GROUND / th.sky.length);
    th.sky.forEach((col, i) => {
      g.fillStyle = col;
      g.fillRect(0, i * band, BW, band);
    });
    if (th.stars) {
      g.fillStyle = '#ffffff';
      for (let i = 0; i < 40; i++) g.fillRect((i * 53) % BW, (i * 29) % 90, 1, 1);
    }
    g.fillStyle = th.sun;
    for (let y = -8; y <= 8; y++) {
      const half = Math.round(Math.sqrt(64 - y * y));
      g.fillRect(112 - half, 34 + y, half * 2, 1);
    }

    // far hills, near hills with trees (both loop every 2 × BW)
    const loop = BW * 2;
    this.far = pixelCanvas(loop, 70);
    g = this.far.getContext('2d');
    g.fillStyle = th.far;
    for (let x = 0; x < loop; x++) {
      const h = Math.round(34 + 12 * Math.sin((x / loop) * Math.PI * 6) + 6 * Math.sin((x / loop) * Math.PI * 14));
      g.fillRect(x, 70 - h, 1, h);
    }
    this.hills = pixelCanvas(loop, 50);
    g = this.hills.getContext('2d');
    for (let x = 0; x < loop; x++) {
      const h = Math.round(18 + 7 * Math.sin((x / loop) * Math.PI * 4) + 4 * Math.sin((x / loop) * Math.PI * 10));
      g.fillStyle = th.hill;
      g.fillRect(x, 50 - h, 1, h);
      g.fillStyle = th.hillTop;
      g.fillRect(x, 50 - h, 1, 1);
      if (x % 23 === 7) {
        const ty = 50 - h - 8;
        g.fillStyle = th.tree;
        g.fillRect(x - 1, ty, 3, 2);
        g.fillRect(x - 2, ty + 2, 5, 2);
        g.fillRect(x - 3, ty + 4, 7, 2);
        g.fillStyle = th.trunk;
        g.fillRect(x, ty + 6, 1, 3);
      }
    }
    this.clouds = pixelCanvas(loop, 40);
    g = this.clouds.getContext('2d');
    g.fillStyle = th.cloud;
    for (const [cx, cy, w] of [[20, 10, 22], [110, 22, 30], [190, 6, 18], [250, 26, 26]]) {
      g.fillRect(cx, cy + 4, w, 4);
      g.fillRect(cx + 3, cy + 1, w - 8, 3);
      g.fillRect(cx + 7, cy - 1, w / 3, 2);
    }

    // brick tower texture and stone cap
    this.brick = pixelCanvas(T_W, 260);
    g = this.brick.getContext('2d');
    for (let y = 0; y < 260; y++) {
      const off = Math.floor(y / 4) % 2 ? 5 : 0;
      for (let x = 0; x < T_W; x++) {
        const mortar = y % 4 === 3 || (x + off) % 10 === 9;
        g.fillStyle = mortar ? '#8f3a24' : x < 3 ? '#e3825a' : x > T_W - 4 ? '#a9472c' : '#c85f3d';
        g.fillRect(x, y, 1, 1);
      }
    }
    g.fillStyle = '#5c2414';
    g.fillRect(0, 0, 1, 260);
    g.fillRect(T_W - 1, 0, 1, 260);
    this.cap = pixelCanvas(T_W + 6, 8);
    g = this.cap.getContext('2d');
    g.fillStyle = '#3d4652';
    g.fillRect(0, 0, T_W + 6, 8);
    g.fillStyle = '#a3b0bf';
    g.fillRect(1, 1, T_W + 4, 6);
    g.fillStyle = '#cfd8e3';
    g.fillRect(1, 1, T_W + 4, 2);
    g.fillStyle = '#7d8a99';
    g.fillRect(1, 6, T_W + 4, 1);
    for (let x = 5; x < T_W + 4; x += 8) g.fillRect(x, 3, 1, 3);

    // ground tile (repeats every 12 px)
    this.ground = pixelCanvas(BW + 12, BH - B_GROUND);
    g = this.ground.getContext('2d');
    g.fillStyle = '#ded08a';
    g.fillRect(0, 0, BW + 12, BH - B_GROUND);
    g.fillStyle = '#c9b46a';
    for (let x = 0; x < BW + 12; x += 6) {
      g.fillRect(x + 2, 12, 2, 1);
      g.fillRect(x + 4, 20, 1, 1);
      g.fillRect(x, 28, 2, 1);
    }
    g.fillStyle = '#6cc644';
    g.fillRect(0, 0, BW + 12, 6);
    g.fillStyle = '#9be36b';
    g.fillRect(0, 0, BW + 12, 1);
    g.fillStyle = '#4fa832';
    for (let x = 0; x < BW + 12; x += 6) {
      g.fillRect(x, 2, 3, 1);
      g.fillRect(x + 1, 3, 3, 1);
      g.fillRect(x + 2, 4, 3, 1);
    }
    g.fillStyle = '#3a7d25';
    g.fillRect(0, 6, BW + 12, 1);
    g.fillStyle = '#b89a50';
    g.fillRect(0, 7, BW + 12, 1);
  }

  /* ----- play ----- */

  press() {
    if (this.state === 'ready' || this.state === 'paused') this.state = 'playing';
    if (this.state === 'playing') {
      this.vy = B_FLAP;
      this.flapT = 0;
      this.rot = -0.42;
    } else if (this.state === 'over' && this.overT > 0.6) {
      this.reset();
    }
  }

  spawn(x) {
    const min = 34 + T_GAP / 2;
    const max = B_GROUND - 34 - T_GAP / 2;
    this.towers.push({ x, gapY: Math.round(min + Math.random() * (max - min)), passed: false });
  }

  hit() {
    if (this.state !== 'playing') return;
    this.state = 'dying';
    this.flash = 1;
    this.shake = 0.3;
    if (this.score > this.best) {
      this.best = this.score;
      this.newBest = true;
      this.ctx.saveBest(this.score);
    }
  }

  update(dt) {
    this.t += dt;
    this.flash = Math.max(0, this.flash - dt * 4);
    this.shake = Math.max(0, this.shake - dt);
    const floor = B_GROUND - B_R;

    if (this.state === 'ready') {
      this.y = BH * 0.42 + Math.sin(this.t * 5) * 3;
      this.scroll += B_SPEED * dt;
      return;
    }
    if (this.state === 'paused') return;
    if (this.state === 'dying' || this.state === 'over') {
      if (this.y < floor) {
        this.vy = Math.min(this.vy + B_GRAVITY * dt, B_MAX_FALL);
        this.y = Math.min(this.y + this.vy * dt, floor);
        this.rot = Math.min(Math.PI / 2, this.rot + dt * 8);
      } else if (this.state === 'dying') {
        this.state = 'over';
        this.overT = 0;
      }
      if (this.state === 'over') this.overT += dt;
      return;
    }

    // playing
    this.flapT += dt;
    this.vy = Math.min(this.vy + B_GRAVITY * dt, B_MAX_FALL);
    this.y += this.vy * dt;
    if (this.flapT > 0.38) this.rot = Math.min(Math.PI / 2, this.rot + dt * 5.5);
    this.scroll += B_SPEED * dt;
    for (const tw of this.towers) tw.x -= B_SPEED * dt;
    if (!this.towers.length) this.spawn(BW + 40);
    const lastT = this.towers[this.towers.length - 1];
    if (lastT.x <= BW + 20 - T_SPACING) this.spawn(lastT.x + T_SPACING);
    while (this.towers.length && this.towers[0].x + T_W + 4 < 0) this.towers.shift();

    for (const tw of this.towers) {
      if (!tw.passed && tw.x + T_W / 2 < B_X) {
        tw.passed = true;
        this.score++;
      }
    }

    if (this.y - B_R < -20) {
      this.y = B_R - 20;
      this.vy = Math.max(this.vy, 0);
    }
    if (this.y >= floor) {
      this.y = floor;
      this.hit();
      this.state = 'over';
      this.overT = 0;
      return;
    }
    for (const tw of this.towers) {
      const top = tw.gapY - T_GAP / 2;
      const bottom = tw.gapY + T_GAP / 2;
      const hitBody =
        circleHitsRect(B_X, this.y, B_R, tw.x, -40, T_W, top + 40) ||
        circleHitsRect(B_X, this.y, B_R, tw.x, bottom, T_W, B_GROUND - bottom) ||
        circleHitsRect(B_X, this.y, B_R, tw.x - 3, top - 8, T_W + 6, 8) ||
        circleHitsRect(B_X, this.y, B_R, tw.x - 3, bottom, T_W + 6, 8);
      if (hitBody) {
        this.hit();
        return;
      }
    }
  }

  /* ----- drawing ----- */

  draw() {
    const b = this.b;
    b.imageSmoothingEnabled = false;
    b.drawImage(this.sky, 0, 0);
    const loop = BW * 2;
    const layer = (img, speed, y) => {
      const off = Math.floor((this.scroll * speed) % loop);
      b.drawImage(img, -off, y);
      b.drawImage(img, loop - off, y);
    };
    layer(this.clouds, 0.08, 40);
    layer(this.far, 0.15, B_GROUND - 70);
    layer(this.hills, 0.35, B_GROUND - 50);

    for (const tw of this.towers) {
      const x = Math.round(tw.x);
      const top = tw.gapY - T_GAP / 2;
      const bottom = tw.gapY + T_GAP / 2;
      b.drawImage(this.brick, 0, 260 - top, T_W, top, x, 0, T_W, top);
      b.drawImage(this.brick, 0, 0, T_W, B_GROUND - bottom, x, bottom, T_W, B_GROUND - bottom);
      b.drawImage(this.cap, x - 3, top - 8);
      b.drawImage(this.cap, x - 3, bottom);
    }

    b.drawImage(this.ground, -Math.floor(this.scroll % 12), B_GROUND);
    this.drawBird(b);

    if (this.state === 'playing' || this.state === 'paused' || this.state === 'dying') this.digits(b, this.score, BW / 2, 22, 2, true);
    if (this.state === 'over') this.drawBoard(b);
    if (this.flash > 0) {
      b.fillStyle = 'rgba(255,255,255,' + this.flash.toFixed(2) + ')';
      b.fillRect(0, 0, BW, BH);
    }

    const g = this.g;
    g.setTransform(this.scale, 0, 0, this.scale, 0, 0);
    g.imageSmoothingEnabled = false;
    let sx = 0;
    let sy = 0;
    if (this.shake > 0) {
      sx = Math.round((Math.random() - 0.5) * 6 * this.shake * 3);
      sy = Math.round((Math.random() - 0.5) * 6 * this.shake * 3);
    }
    g.drawImage(this.buf, sx, sy, BW, BH);
    this.drawTexts();
  }

  drawBird(b) {
    let frame = 0;
    if (this.state === 'ready' || this.state === 'playing') frame = [0, 1, 0, 2][Math.floor(this.t * 12) % 4];
    if (this.state === 'playing' && this.rot > 1.2) frame = 0;
    const img = this.frames[frame];
    const rot = this.state === 'ready' ? 0 : this.rot;
    b.save();
    b.translate(B_X, Math.round(this.y));
    b.rotate(rot);
    b.drawImage(img, -9, -6);
    b.restore();
  }

  digits(b, n, cx, y, s, outline) {
    const str = String(n);
    const w = str.length * 5 * s - s;
    let x = Math.round(cx - w / 2);
    for (const ch of str) {
      const d = PIXEL_DIGITS[ch.charCodeAt(0) - 48];
      const paint = (ox, oy, col) => {
        b.fillStyle = col;
        d.forEach((row, ry) => {
          for (let rx = 0; rx < 4; rx++) if (row[rx] === '#') b.fillRect(x + rx * s + ox, y + ry * s + oy, s, s);
        });
      };
      if (outline) for (const [ox, oy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1]]) paint(ox, oy, '#3b2b20');
      paint(0, 0, '#ffffff');
      x += 5 * s;
    }
  }

  medal() {
    const s = this.score;
    if (s >= 40) return ['#e8f4ff', '#9ec9f0'];
    if (s >= 30) return ['#ffe066', '#d9a400'];
    if (s >= 20) return ['#e9ecef', '#adb5bd'];
    if (s >= 10) return ['#f0a868', '#b86b2c'];
    return null;
  }

  boardY() {
    const k = Math.min(1, this.overT / 0.35);
    return Math.round(BH * 0.36 + (1 - k) * 60);
  }

  drawBoard(b) {
    const y = this.boardY();
    const x = 16;
    const w = BW - 32;
    const h = 62;
    b.fillStyle = '#543847';
    b.fillRect(x, y, w, h);
    b.fillStyle = '#ded895';
    b.fillRect(x + 2, y + 2, w - 4, h - 4);
    b.fillStyle = '#f5efc4';
    b.fillRect(x + 2, y + 2, w - 4, 2);
    b.fillStyle = '#c9be72';
    b.fillRect(x + 2, y + h - 4, w - 4, 2);
    // medal slot
    const mx = x + 26;
    const my = y + 34;
    const m = this.medal();
    for (let dy = -11; dy <= 11; dy++) {
      const half = Math.round(Math.sqrt(121 - dy * dy));
      b.fillStyle = m ? m[1] : '#c9be72';
      b.fillRect(mx - half, my + dy, half * 2, 1);
    }
    if (m) {
      for (let dy = -8; dy <= 8; dy++) {
        const half = Math.round(Math.sqrt(64 - dy * dy));
        b.fillStyle = m[0];
        b.fillRect(mx - half, my + dy, half * 2, 1);
      }
      b.fillStyle = '#ffffff';
      b.fillRect(mx - 4, my - 5, 3, 2);
      b.fillRect(mx - 5, my - 3, 2, 2);
    }
    this.digits(b, this.score, x + w - 22, y + 15, 2, true);
    this.digits(b, this.best, x + w - 22, y + 42, 2, true);
  }

  label(str, x, y, size, fill, stroke) {
    const g = this.g;
    g.font = `800 ${size}px system-ui, -apple-system, "Segoe UI", sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.lineJoin = 'round';
    g.lineWidth = Math.max(2, size / 3.5);
    g.strokeStyle = stroke || '#3b2b20';
    g.strokeText(str, x, y);
    g.fillStyle = fill || '#ffffff';
    g.fillText(str, x, y);
  }

  drawTexts() {
    const cx = BW / 2;
    if (this.state === 'ready') {
      this.label(t('plane.ready'), cx, BH * 0.25, 17, '#ffd43b');
      this.label(t('plane.start'), cx, BH * 0.56, 8.5, '#ffffff');
      if (this.best) this.label(t('app.best', { n: this.best }), cx, BH * 0.63, 7.5, '#ffffff');
    } else if (this.state === 'paused') {
      this.label(t('common.pause'), cx, BH * 0.3, 16, '#ffd43b');
      this.label(t('plane.resume'), cx, BH * 0.38, 8, '#ffffff');
    } else if (this.state === 'over') {
      const y = this.boardY();
      this.label(t('plane.over'), cx, y - 16, 17, '#ff922b');
      const x = 16;
      const w = BW - 32;
      this.label(t('plane.medal'), x + 26, y + 10, 5.5, '#e8590c', '#f5efc4');
      this.label(t('plane.score'), x + w - 22, y + 8, 5.5, '#e8590c', '#f5efc4');
      this.label(t('plane.bestShort'), x + w - 22, y + 35, 5.5, '#e8590c', '#f5efc4');
      if (this.newBest) this.label(t('plane.new'), x + w - 50, y + 48, 4.5, '#ffffff', '#e03131');
      if (this.overT > 0.6) this.label(t('plane.retry'), cx, y + 82, 8, '#ffffff');
    }
  }
}

/* ---------- game: Удвоение (sliding tiles) ---------- */

const N = 4;
const DIRS = {
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
};
const KEY_DIRS = {
  ArrowLeft: 'left', KeyA: 'left',
  ArrowRight: 'right', KeyD: 'right',
  ArrowUp: 'up', KeyW: 'up',
  ArrowDown: 'down', KeyS: 'down',
};
const GOAL = 2048;
const SLIDE_MS = 110;

class MergeGame {
  constructor(host, ctx) {
    this.ctx = ctx;
    this.best = ctx.best || 0;
    this.nextId = 1;
    this.timer = null;
    this.overlayKind = null;

    this.wrap = el('div', 'mg-stage mg2-stage', host);
    this.wrap.tabIndex = 0;
    this.top = el('div', 'mg2-top', this.wrap);
    const box = el('div', 'mg2-score', this.top);
    el('div', 'mg2-score-label', box, t('merge.score'));
    this.scoreEl = el('div', 'mg2-score-value', box, '0');
    const restart = el('button', 'mg2-restart mod-cta', this.top, t('common.newGame'));
    restart.addEventListener('click', () => {
      this.newGame();
      this.wrap.focus({ preventScroll: true });
    });

    this.board = el('div', 'mg2-board', this.wrap);
    for (let i = 0; i < N * N; i++) el('div', 'mg2-cell', this.board);
    this.layer = el('div', 'mg2-layer', this.board);
    this.overlay = el('div', 'mg2-overlay', this.board);

    this.onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        this.ctx.onExit();
        return;
      }
      if (this.overlayKind && (e.key === 'Enter' || e.code === 'Space')) {
        e.preventDefault();
        const btn = this.overlay.querySelector('button');
        if (btn) btn.click();
        return;
      }
      const dir = KEY_DIRS[e.code];
      if (dir) {
        e.preventDefault();
        this.move(dir);
      }
    };
    this.onDown = (e) => {
      if (e.target.closest('button')) return;
      this.start = { x: e.clientX, y: e.clientY };
      this.board.setPointerCapture(e.pointerId);
      this.wrap.focus({ preventScroll: true });
    };
    this.onUp = (e) => {
      if (!this.start) return;
      const dx = e.clientX - this.start.x;
      const dy = e.clientY - this.start.y;
      this.start = null;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
      if (Math.abs(dx) > Math.abs(dy)) this.move(dx > 0 ? 'right' : 'left');
      else this.move(dy > 0 ? 'down' : 'up');
    };
    // keep Obsidian mobile from opening sidebars on horizontal swipes
    this.onTouch = (e) => {
      e.stopPropagation();
      if (e.type === 'touchmove' && e.cancelable) e.preventDefault();
    };
    this.wrap.addEventListener('keydown', this.onKey);
    this.board.addEventListener('pointerdown', this.onDown);
    this.board.addEventListener('pointerup', this.onUp);
    this.board.addEventListener('touchstart', this.onTouch, { passive: true });
    this.board.addEventListener('touchmove', this.onTouch, { passive: false });

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(this.wrap);

    if (!this.restore(ctx.loadState())) this.newGame();
    this.resize();
    setTimeout(() => this.wrap.focus({ preventScroll: true }), 0);
  }

  destroy() {
    this.finish();
    this.ro.disconnect();
    this.wrap.removeEventListener('keydown', this.onKey);
    this.wrap.remove();
  }

  resize() {
    const cw = this.wrap.clientWidth;
    const ch = this.wrap.clientHeight - this.top.offsetHeight - 12;
    const size = Math.floor(Math.min(cw, ch, 460));
    if (size <= 0) return;
    this.board.style.width = size + 'px';
    this.board.style.height = size + 'px';
    this.board.style.setProperty('--size', size + 'px');
    this.top.style.width = size + 'px';
  }

  inside(x, y) {
    return x >= 0 && x < N && y >= 0 && y < N;
  }

  emptyCells() {
    const out = [];
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!this.cells[y][x]) out.push({ x, y });
    return out;
  }

  clear() {
    clearTimeout(this.timer);
    this.timer = null;
    this.pending = null;
    this.cells = Array.from({ length: N }, () => Array(N).fill(null));
    this.layer.replaceChildren();
    this.hideOverlay();
  }

  newGame() {
    this.clear();
    this.score = 0;
    this.won = false;
    this.spawn();
    this.spawn();
    this.showScore();
    this.save();
  }

  restore(s) {
    if (!s || !Array.isArray(s.cells) || s.cells.length !== N * N) return false;
    const ok = s.cells.every((v) => v === 0 || (Number.isInteger(v) && v >= 2 && (v & (v - 1)) === 0));
    if (!ok || !s.cells.some((v) => v)) return false;
    this.clear();
    s.cells.forEach((v, i) => {
      if (v) this.addTile(i % N, Math.floor(i / N), v, false);
    });
    this.score = Number(s.score) || 0;
    this.won = !!s.won;
    this.showScore();
    if (!this.canMove()) this.showOverlay('over');
    return true;
  }

  save() {
    if (this.overlayKind === 'over') {
      this.ctx.saveState(null);
      return;
    }
    const cells = [];
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) cells.push(this.cells[y][x] ? this.cells[y][x].v : 0);
    this.ctx.saveState({ cells, score: this.score, won: this.won });
  }

  addTile(x, y, v, appear) {
    const t = { id: this.nextId++, x, y, v };
    t.el = el('div', null, this.layer);
    t.inner = el('div', 'mg2-tile-in', t.el);
    this.look(t);
    if (appear) t.el.classList.add('mg2-appear');
    this.place(t);
    this.cells[y][x] = t;
    return t;
  }

  spawn() {
    const free = this.emptyCells();
    if (!free.length) return;
    const c = free[Math.floor(Math.random() * free.length)];
    this.addTile(c.x, c.y, Math.random() < 0.9 ? 2 : 4, true);
  }

  look(t) {
    const cls = t.v <= GOAL ? 'mg2-v' + t.v : 'mg2-vbig';
    t.el.className = 'mg2-tile ' + cls + ' mg2-d' + String(t.v).length;
    t.inner.textContent = String(t.v);
  }

  place(t) {
    t.el.style.setProperty('--x', t.x);
    t.el.style.setProperty('--y', t.y);
  }

  move(dir) {
    if (this.overlayKind) return;
    this.finish();
    const v = DIRS[dir];
    const xs = [0, 1, 2, 3];
    const ys = [0, 1, 2, 3];
    if (v.x === 1) xs.reverse();
    if (v.y === 1) ys.reverse();
    const merged = new Set();
    const gone = [];
    let moved = false;
    let gained = 0;

    for (const y of ys) {
      for (const x of xs) {
        const t = this.cells[y][x];
        if (!t) continue;
        let nx = x;
        let ny = y;
        while (this.inside(nx + v.x, ny + v.y) && !this.cells[ny + v.y][nx + v.x]) {
          nx += v.x;
          ny += v.y;
        }
        const tx = nx + v.x;
        const ty = ny + v.y;
        const next = this.inside(tx, ty) ? this.cells[ty][tx] : null;
        this.cells[y][x] = null;
        if (next && next.v === t.v && !merged.has(next)) {
          merged.add(next);
          next.v *= 2;
          gained += next.v;
          t.x = tx;
          t.y = ty;
          gone.push(t);
          moved = true;
        } else {
          this.cells[ny][nx] = t;
          if (nx !== x || ny !== y) {
            t.x = nx;
            t.y = ny;
            moved = true;
          }
        }
        this.place(t);
      }
    }
    if (!moved) return;

    this.score += gained;
    this.showScore();
    this.pending = { merged: [...merged], gone };
    this.timer = setTimeout(() => this.finish(), SLIDE_MS);
  }

  /** Ends the slide: removes merged-away tiles, bumps merged ones, adds a new tile. */
  finish() {
    if (!this.pending) return;
    clearTimeout(this.timer);
    this.timer = null;
    const { merged, gone } = this.pending;
    this.pending = null;
    for (const t of gone) t.el.remove();
    for (const t of merged) {
      this.look(t);
      void t.el.offsetWidth;
      t.el.classList.add('mg2-pop');
    }
    this.spawn();

    if (!this.won && merged.some((t) => t.v >= GOAL)) {
      this.won = true;
      this.showOverlay('win');
    } else if (!this.canMove()) {
      this.showOverlay('over');
    }
    this.save();
  }

  canMove() {
    for (let y = 0; y < N; y++) {
      for (let x = 0; x < N; x++) {
        const t = this.cells[y][x];
        if (!t) return true;
        if (x + 1 < N && this.cells[y][x + 1] && this.cells[y][x + 1].v === t.v) return true;
        if (y + 1 < N && this.cells[y + 1][x] && this.cells[y + 1][x].v === t.v) return true;
      }
    }
    return false;
  }

  showScore() {
    this.scoreEl.textContent = String(this.score);
    if (this.score > this.best) {
      this.best = this.score;
      this.ctx.saveBest(this.best);
    }
  }

  showOverlay(kind) {
    this.overlayKind = kind;
    const o = this.overlay;
    o.replaceChildren();
    o.classList.add('is-shown');
    const btns = () => el('div', 'mg2-overlay-buttons', o);
    if (kind === 'win') {
      el('div', 'mg2-overlay-title', o, t('merge.won', { n: GOAL }));
      el('div', 'mg2-overlay-text', o, t('merge.wonText'));
      const b = btns();
      const go = el('button', 'mod-cta', b, t('merge.keep'));
      go.addEventListener('click', () => {
        this.hideOverlay();
        this.wrap.focus({ preventScroll: true });
      });
      el('button', null, b, t('common.newGame')).addEventListener('click', () => this.newGame());
    } else {
      el('div', 'mg2-overlay-title', o, t('merge.noMoves'));
      el('div', 'mg2-overlay-text', o, t('merge.final', { n: nf(this.score) }) + (this.score >= this.best && this.score > 0 ? t('merge.record') : ''));
      const b = btns();
      el('button', 'mod-cta', b, t('common.newGame')).addEventListener('click', () => {
        this.newGame();
        this.wrap.focus({ preventScroll: true });
      });
    }
  }

  hideOverlay() {
    this.overlayKind = null;
    this.overlay.classList.remove('is-shown');
    this.overlay.replaceChildren();
  }
}

/* ---------- game: Мотокросс ---------- */

const M = {
  STEP: 1 / 240,
  G: 1300,
  R: 15, // wheel radius
  HEAD_R: 9,
  FRAME_R: 5,
  ITER: 6,
  ENGINE: 1100, // rear wheel spin-up, rad/s² (only a third reaches the road, the rest spins the wheel)
  MAX_SPIN: 44, // rad/s → ~660 units/s
  LEAN: 2600,
  MU: 1.6, // arcade grip: lets the bike climb ~55° slopes
  VIEW_H: 460,
};

// x, y offsets from the rear wheel centre; inverse mass is taken from the third value
const BIKE_SHAPE = [
  [0, 0, 1], // 0 rear wheel
  [68, 0, 1], // 1 front wheel
  [10, -28, 1.6], // 2 frame, seat
  [54, -30, 1.6], // 3 frame, steering head
  [22, -64, 1.3], // 4 rider's head
];
// [a, b, stiffness]: 0 = rigid, otherwise a spring
const BIKE_LINKS = [
  [2, 3, 0],
  [2, 4, 0],
  [3, 4, 0],
  [0, 2, 650], // rear suspension
  [1, 3, 650], // front suspension
  [0, 3, 1400],
  [1, 2, 1400],
  [0, 1, 2200],
  [0, 4, 900], // wheel–rider braces: without them the wheels can flip
  [1, 4, 900], //   to the mirror side of the frame and keep every length
];
const SPRING_DAMP = 26;

function buildTrack(pieces) {
  const lines = [];
  let x = 0;
  let y = 0;
  let cur = [[-400, 0], [0, 0]];
  const add = (px, py) => cur.push([px, py]);
  const wave = (len, n, f) => {
    const x0 = x;
    const y0 = y;
    for (let i = 1; i <= n; i++) {
      const t = i / n;
      add(x0 + len * t, y0 - f(t));
    }
    x = x0 + len;
    y = y0 - f(1);
  };
  for (const [kind, a, b = 0, c = 0] of pieces) {
    if (kind === 'flat') {
      x += a;
      add(x, y);
    } else if (kind === 'slope') {
      x += a;
      y -= b;
      add(x, y);
    } else if (kind === 'hill') {
      wave(a, Math.max(10, Math.round(a / 14)), (t) => (b * (1 - Math.cos(2 * Math.PI * t))) / 2);
    } else if (kind === 'curve') {
      wave(a, Math.max(10, Math.round(a / 14)), (t) => (b * (1 - Math.cos(Math.PI * t))) / 2);
    } else if (kind === 'bumps') {
      wave(a, Math.max(10, Math.round((a * c) / 6)), (t) => (b * (1 - Math.cos(2 * Math.PI * c * t))) / 2);
    } else if (kind === 'step') {
      y -= a;
      add(x, y);
    } else if (kind === 'stairs') {
      for (let i = 0; i < a; i++) {
        y -= c;
        add(x, y);
        x += b;
        add(x, y);
      }
    } else if (kind === 'gap') {
      lines.push(cur);
      x += a;
      y -= b;
      cur = [[x, y]];
    }
  }
  const finishX = x + 150;
  x += 600;
  add(x, y);
  lines.push(cur);

  const segs = [];
  let maxY = -Infinity;
  for (const line of lines) {
    for (let i = 0; i + 1 < line.length; i++) {
      const [ax, ay] = line[i];
      const [bx, by] = line[i + 1];
      if (ax === bx && ay === by) continue;
      segs.push({ ax, ay, bx, by });
      maxY = Math.max(maxY, ay, by);
    }
  }
  const BIN = 64;
  const bins = new Map();
  for (const s of segs) {
    const lo = Math.floor((Math.min(s.ax, s.bx) - 32) / BIN);
    const hi = Math.floor((Math.max(s.ax, s.bx) + 32) / BIN);
    for (let k = lo; k <= hi; k++) {
      if (!bins.has(k)) bins.set(k, []);
      bins.get(k).push(s);
    }
  }
  return { lines, segs, bins, BIN, finishX, maxY };
}

/** Top surface height at x (smallest y), or null over a gap. */
function groundAt(track, x) {
  const list = track.bins.get(Math.floor(x / track.BIN));
  let best = null;
  if (!list) return null;
  for (const s of list) {
    const x0 = Math.min(s.ax, s.bx);
    const x1 = Math.max(s.ax, s.bx);
    if (x < x0 || x > x1 || x0 === x1) continue;
    const y = s.ay + ((s.by - s.ay) * (x - s.ax)) / (s.bx - s.ax);
    if (best === null || y < best) best = y;
  }
  return best;
}

/** Pushes a circle out of the track; returns the deepest contact. */
function collide(p, r, track) {
  const list = track.bins.get(Math.floor(p.x / track.BIN));
  if (!list) return null;
  let best = null;
  for (const s of list) {
    const ex = s.bx - s.ax;
    const ey = s.by - s.ay;
    let t = ((p.x - s.ax) * ex + (p.y - s.ay) * ey) / (ex * ex + ey * ey);
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    let dx = p.x - (s.ax + ex * t);
    let dy = p.y - (s.ay + ey * t);
    const d = Math.hypot(dx, dy);
    if (d >= r || d < 1e-9) continue;
    const pen = r - d;
    dx /= d;
    dy /= d;
    p.x += dx * pen;
    p.y += dy * pen;
    if (!best || pen > best.d) best = { nx: dx, ny: dy, d: pen };
  }
  return best;
}

class Bike {
  constructor(x, groundY) {
    this.p = BIKE_SHAPE.map(([dx, dy, m]) => ({
      x: x + dx, y: groundY - M.R + dy, px: 0, py: 0, vx: 0, vy: 0, w: 1 / m,
    }));
    this.links = BIKE_LINKS.map(([a, b, k]) => ({
      a, b, k, len: Math.hypot(this.p[a].x - this.p[b].x, this.p[a].y - this.p[b].y),
    }));
    this.spin = [0, 0];
    this.turn = [0, 0];
    this.onGround = [false, false];
    this.headHit = false;
  }

  center() {
    const [w0, w1, , , h] = this.p;
    return { x: (w0.x + w1.x + h.x) / 3, y: (w0.y + w1.y + h.y) / 3 };
  }

  step(dt, input, track) {
    const P = this.p;
    const [, , b0, b1] = P;

    // springs (suspension and braces)
    for (const c of this.links) {
      if (!c.k) continue;
      const a = P[c.a];
      const b = P[c.b];
      let dx = b.x - a.x;
      let dy = b.y - a.y;
      const d = Math.hypot(dx, dy) || 1e-6;
      dx /= d;
      dy /= d;
      const rel = (b.vx - a.vx) * dx + (b.vy - a.vy) * dy;
      const f = (c.k * (d - c.len) + SPRING_DAMP * rel) * dt;
      a.vx += dx * f * a.w;
      a.vy += dy * f * a.w;
      b.vx -= dx * f * b.w;
      b.vy -= dy * f * b.w;
    }

    // rider leans: a torque on the frame (+1 back, −1 forward)
    if (input.lean) {
      let ux = b1.x - b0.x;
      let uy = b1.y - b0.y;
      const l = Math.hypot(ux, uy) || 1;
      ux /= l;
      uy /= l;
      const f = M.LEAN * input.lean * dt;
      b1.vx += uy * f;
      b1.vy -= ux * f;
      b0.vx -= uy * f;
      b0.vy += ux * f;
    }

    for (const p of P) {
      p.vy += M.G * dt;
      p.px = p.x;
      p.py = p.y;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }

    if (input.gas) this.spin[0] = Math.min(M.MAX_SPIN, this.spin[0] + M.ENGINE * dt);
    if (input.brake) {
      this.spin[0] = 0;
      this.spin[1] = 0;
    }

    const depth = [0, 0];
    const normal = [null, null];
    for (let it = 0; it < M.ITER; it++) {
      for (const c of this.links) {
        if (c.k) continue;
        const a = P[c.a];
        const b = P[c.b];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.hypot(dx, dy) || 1e-6;
        const diff = (d - c.len) / d / (a.w + b.w);
        a.x += dx * diff * a.w;
        a.y += dy * diff * a.w;
        b.x -= dx * diff * b.w;
        b.y -= dy * diff * b.w;
      }
      for (let i = 0; i < 2; i++) {
        const hit = collide(P[i], M.R, track);
        if (hit) {
          depth[i] += hit.d;
          normal[i] = hit;
        }
      }
      collide(P[2], M.FRAME_R, track);
      collide(P[3], M.FRAME_R, track);
      if (collide(P[4], M.HEAD_R, track)) this.headHit = true;
    }

    // a hard knock can still push a wheel above the frame line: put it back below
    {
      const fx = b1.x - b0.x;
      const fy = b1.y - b0.y;
      const fl = Math.hypot(fx, fy) || 1;
      for (let i = 0; i < 2; i++) {
        const p = P[i];
        const side = (fx * (p.y - b0.y) - fy * (p.x - b0.x)) / fl;
        if (side < 6) {
          const push = 6 - side;
          p.x -= (fy / fl) * push;
          p.y += (fx / fl) * push;
        }
      }
    }

    for (const p of P) {
      p.vx = (p.x - p.px) / dt;
      p.vy = (p.y - p.py) / dt;
    }

    // tyre grip: rolling wheels drive or brake the bike, limited by how hard they press on the ground
    for (let i = 0; i < 2; i++) {
      const c = normal[i];
      this.onGround[i] = !!c;
      if (c) {
        const p = P[i];
        const tx = -c.ny;
        const ty = c.nx;
        const slip = p.vx * tx + p.vy * ty - this.spin[i] * M.R;
        const grip = M.MU * (depth[i] / dt);
        if (input.brake) {
          // a braked wheel is held still: its grip slows the bike down;
          // the front brake is soft, or the rider goes over the bars
          const g2 = i === 0 ? grip : grip * 0.3;
          const s = Math.max(-g2, Math.min(g2, slip));
          p.vx -= tx * s;
          p.vy -= ty * s;
        } else {
          const s = Math.max(-3 * grip, Math.min(3 * grip, slip));
          p.vx -= (tx * s) / 3;
          p.vy -= (ty * s) / 3;
          this.spin[i] += (2 * s) / 3 / M.R;
        }
      }
      this.turn[i] += this.spin[i] * dt;
    }
  }
}

/** Fell into a gap, or a wheel got pushed under the track (hit a ledge from below). */
function bikeLost(bike, track) {
  for (const p of bike.p) if (p.y > track.maxY + 700) return true;
  for (let i = 0; i < 2; i++) {
    const w = bike.p[i];
    const gy = groundAt(track, w.x);
    if (gy != null && w.y > gy + M.R + 6) return true;
  }
  return false;
}

function fmtTime(sec) {
  const cs = Math.floor(sec * 100);
  const m = Math.floor(cs / 6000);
  const s = Math.floor((cs % 6000) / 100);
  return m + ':' + String(s).padStart(2, '0') + '.' + String(cs % 100).padStart(2, '0');
}

// Levels. Pieces: flat len · slope len rise · hill len height · curve len rise ·
// bumps len height count · step rise · stairs count width rise · gap len rise.
// Rise is upwards; negative goes down.
const MOTO_TIERS = [
  {
    key: 'easy',
    levels: [
      { id: 'e1', track: [['flat', 300], ['hill', 400, 40], ['flat', 200], ['hill', 500, 60], ['flat', 200], ['curve', 300, -40], ['flat', 200]] },
      { id: 'e2', track: [['flat', 200], ['hill', 300, 50], ['hill', 320, 70], ['hill', 400, 90], ['flat', 150], ['hill', 320, -60], ['flat', 150], ['hill', 360, 80], ['flat', 200]] },
      { id: 'e3', track: [['flat', 200], ['bumps', 600, 12, 8], ['flat', 150], ['bumps', 500, 20, 6], ['flat', 200], ['hill', 400, 50], ['flat', 100], ['bumps', 400, 26, 4], ['flat', 150]] },
      { id: 'e4', track: [['flat', 200], ['curve', 500, 150], ['flat', 100], ['curve', 400, 120], ['flat', 150], ['curve', 600, -270], ['flat', 200]] },
    ],
  },
  {
    key: 'medium',
    levels: [
      { id: 'm1', track: [['flat', 350], ['slope', 200, 50], ['gap', 140, -30], ['slope', 200, -20], ['flat', 200], ['hill', 400, 70], ['flat', 150], ['slope', 180, 55], ['gap', 170, -35], ['slope', 200, -20], ['flat', 200]] },
      { id: 'm2', track: [['flat', 250], ['stairs', 5, 90, 12], ['flat', 120], ['stairs', 5, 80, -24], ['flat', 200], ['stairs', 6, 70, 13], ['flat', 150], ['curve', 400, -100], ['flat', 150], ['stairs', 4, 110, -30], ['flat', 200]] },
      { id: 'm3', track: [['flat', 200], ['curve', 300, -150], ['flat', 80], ['curve', 320, 150], ['flat', 150], ['curve', 260, -180], ['curve', 280, 180], ['flat', 150], ['curve', 300, -200], ['flat', 60], ['curve', 300, 160], ['flat', 200]] },
      { id: 'm4', track: [['flat', 300], ['slope', 160, 45], ['gap', 170, -40], ['slope', 160, -25], ['flat', 250], ['slope', 160, 55], ['gap', 210, -50], ['slope', 160, -25], ['flat', 200], ['hill', 300, 60], ['flat', 200]] },
    ],
  },
  {
    key: 'hard',
    levels: [
      { id: 'h1', track: [['flat', 200], ['hill', 460, 110], ['flat', 60], ['hill', 440, 130], ['flat', 60], ['hill', 380, -100], ['flat', 60], ['hill', 500, 160], ['flat', 150], ['curve', 320, -100], ['flat', 60], ['hill', 440, 150], ['flat', 200]] },
      { id: 'h2', track: [['flat', 250], ['step', -80], ['flat', 220], ['step', -120], ['flat', 250], ['curve', 400, 170], ['flat', 120], ['step', -110], ['flat', 220], ['curve', 320, 130], ['step', -150], ['flat', 300]] },
      { id: 'h3', track: [['flat', 250], ['slope', 140, 60], ['slope', 50, -60], ['slope', 140, 60], ['slope', 50, -60], ['flat', 80], ['slope', 140, 70], ['slope', 50, -70], ['slope', 140, 70], ['slope', 50, -70], ['flat', 120], ['slope', 130, 75], ['slope', 45, -75], ['flat', 250]] },
      { id: 'h4', track: [['flat', 250], ['bumps', 400, 22, 5], ['slope', 180, 55], ['gap', 200, -75], ['slope', 160, -10], ['flat', 160], ['stairs', 5, 85, 12], ['flat', 120], ['curve', 300, -180], ['curve', 280, 200], ['flat', 120], ['step', -140], ['flat', 320], ['hill', 460, 130], ['slope', 170, 60], ['gap', 220, -90], ['slope', 200, -10], ['flat', 200]] },
    ],
  },
];
const MOTO_LEVELS = MOTO_TIERS.flatMap((t) => t.levels);

class MotoGame {
  constructor(host, ctx) {
    this.ctx = ctx;
    const s = ctx.loadState();
    this.times = (s && s.times) || {};
    this.keys = new Set();
    this.pad = {};
    this.raf = 0;

    this.wrap = el('div', 'mg-stage mg3-stage', host);
    this.wrap.tabIndex = 0;

    this.onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        if (this.level) this.showLevels();
        else this.ctx.onExit();
        return;
      }
      if (!this.level) return;
      if (e.code === 'KeyR') {
        e.preventDefault();
        this.ride(this.levelIndex);
        return;
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        const btn = this.overlay.querySelector('button');
        if (btn) btn.click();
        return;
      }
      if (/^(Arrow|Key[WASD]$|Space$)/.test(e.code)) {
        e.preventDefault();
        this.keys.add(e.code);
      }
    };
    this.onKeyUp = (e) => this.keys.delete(e.code);
    this.onBlur = () => {
      this.keys.clear();
      this.pad = {};
      if (this.state === 'riding') this.pause();
    };
    this.wrap.addEventListener('keydown', this.onKeyDown);
    this.wrap.addEventListener('keyup', this.onKeyUp);
    this.wrap.addEventListener('blur', this.onBlur);

    this.showLevels();
    setTimeout(() => this.wrap.focus({ preventScroll: true }), 0);
  }

  destroy() {
    this.stopRide();
    this.wrap.remove();
  }

  doneCount() {
    return MOTO_LEVELS.filter((l) => this.times[l.id] != null).length;
  }

  /* ----- level select ----- */

  showLevels() {
    this.stopRide();
    this.level = null;
    this.wrap.classList.remove('is-riding');
    this.wrap.replaceChildren();
    const box = el('div', 'mg3-levels', this.wrap);
    let idx = 0;
    for (const tier of MOTO_TIERS) {
      el('div', 'mg3-tier', box, t('tier.' + tier.key));
      const grid = el('div', 'mg3-grid', box);
      for (const level of tier.levels) {
        const i = idx++;
        const unlocked = i === 0 || this.times[MOTO_LEVELS[i - 1].id] != null;
        const time = this.times[level.id];
        const b = el('button', 'mg3-level', grid);
        if (time != null) b.classList.add('is-done');
        el('div', 'mg3-level-num', b, String(i + 1));
        el('div', 'mg3-level-name', b, t('lvl.' + level.id));
        el('div', 'mg3-level-time', b, time != null ? t('moto.bestTime', { t: fmtTime(time) }) : unlocked ? t('moto.notDone') : t('moto.locked'));
        if (unlocked) {
          b.addEventListener('click', () => this.ride(i));
        } else {
          b.disabled = true;
          b.classList.add('is-locked');
          setIcon(el('span', 'mg3-lock', b), 'lock');
        }
      }
    }
  }

  /* ----- riding ----- */

  stopRide() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    if (this.ro) this.ro.disconnect();
    this.ro = null;
  }

  ride(index) {
    this.stopRide();
    this.levelIndex = index;
    this.level = MOTO_LEVELS[index];
    this.track = buildTrack(this.level.track);
    this.bike = new Bike(40, 0);
    this.state = 'ready';
    this.time = 0;
    this.keys.clear();
    this.pad = {};
    this.colors = this.ctx.colors();
    const c = this.bike.center();
    this.cam = { x: c.x + 140, y: c.y - 40 };

    this.wrap.classList.add('is-riding');
    this.wrap.replaceChildren();
    const bar = el('div', 'mg3-bar', this.wrap);
    const back = el('button', 'mg3-btn', bar);
    setIcon(el('span', 'mg-back-icon', back), 'chevron-left');
    el('span', null, back, t('moto.tracks'));
    back.addEventListener('click', () => this.showLevels());
    el('div', 'mg3-bar-title', bar, index + 1 + '. ' + t('lvl.' + this.level.id));
    const again = el('button', 'mg3-btn', bar);
    setIcon(again, 'rotate-ccw');
    again.setAttribute('aria-label', t('moto.restart'));
    again.addEventListener('click', () => {
      this.ride(this.levelIndex);
      this.wrap.focus({ preventScroll: true });
    });

    this.view = el('div', 'mg3-view', this.wrap);
    this.canvas = el('canvas', 'mg3-canvas', this.view);
    this.g = this.canvas.getContext('2d');
    this.overlay = el('div', 'mg3-overlay', this.view);
    this.view.addEventListener('pointerdown', () => this.wrap.focus({ preventScroll: true }));
    this.buildPad();

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(this.view);
    this.resize();

    this.acc = 0;
    this.last = performance.now();
    const loop = (now) => {
      const dt = Math.min((now - this.last) / 1000, 0.1);
      this.last = now;
      this.acc += dt;
      while (this.acc >= M.STEP) {
        this.update(M.STEP);
        this.acc -= M.STEP;
      }
      this.draw();
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  buildPad() {
    const coarse = (Platform && Platform.isMobile) || window.matchMedia('(pointer: coarse)').matches;
    if (!coarse) return;
    const side = (cls, buttons) => {
      const box = el('div', 'mg3-pad ' + cls, this.view);
      for (const [name, icon, label] of buttons) {
        const b = el('button', 'mg3-pad-btn', box);
        setIcon(b, icon);
        b.setAttribute('aria-label', label);
        const on = (e) => {
          e.preventDefault();
          b.setPointerCapture(e.pointerId);
          this.pad[name] = true;
          b.classList.add('is-on');
        };
        const off = () => {
          this.pad[name] = false;
          b.classList.remove('is-on');
        };
        b.addEventListener('pointerdown', on);
        b.addEventListener('pointerup', off);
        b.addEventListener('pointercancel', off);
        b.addEventListener('lostpointercapture', off);
        b.addEventListener('contextmenu', (e) => e.preventDefault());
      }
    };
    side('is-left', [['back', 'rotate-ccw', t('moto.leanBack')], ['fwd', 'rotate-cw', t('moto.leanFwd')]]);
    side('is-right', [['brake', 'chevrons-left', t('moto.brake')], ['gas', 'chevrons-right', t('moto.gas')]]);
    // keep Obsidian mobile from treating presses as sidebar swipes
    const stop = (e) => e.stopPropagation();
    this.view.addEventListener('touchstart', stop, { passive: true });
    this.view.addEventListener('touchmove', (e) => {
      e.stopPropagation();
      if (e.cancelable) e.preventDefault();
    }, { passive: false });
  }

  resize() {
    const w = this.view.clientWidth;
    const h = this.view.clientHeight;
    if (!w || !h) return;
    const dpr = window.devicePixelRatio || 1;
    this.cw = w;
    this.ch = h;
    this.dpr = dpr;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
  }

  input() {
    const k = this.keys;
    const p = this.pad;
    const back = k.has('ArrowLeft') || k.has('KeyA') || p.back;
    const fwd = k.has('ArrowRight') || k.has('KeyD') || p.fwd;
    return {
      gas: k.has('ArrowUp') || k.has('KeyW') || k.has('Space') || !!p.gas,
      brake: k.has('ArrowDown') || k.has('KeyS') || !!p.brake,
      lean: (back ? 1 : 0) - (fwd ? 1 : 0),
    };
  }

  update(dt) {
    if (this.state === 'paused' || this.state === 'finished') return;
    const live = this.state === 'ready' || this.state === 'riding';
    const input = live ? this.input() : {};
    if (this.state === 'ready' && (input.gas || input.brake || input.lean)) this.state = 'riding';
    if (this.state === 'riding') this.time += dt;
    this.bike.step(dt, input, this.track);
    if (!live) return;

    const P = this.bike.p;
    if (this.bike.headHit || bikeLost(this.bike, this.track)) {
      this.crash();
    } else if (P[0].x >= this.track.finishX && P[1].x >= this.track.finishX) {
      this.finish();
    }
  }

  pause() {
    this.state = 'paused';
    this.showOverlay(t('common.pause'), t('moto.pauseText'), [[t('common.continue'), () => {
      this.hideOverlay();
      this.state = this.time > 0 ? 'riding' : 'ready';
      this.last = performance.now();
      this.wrap.focus({ preventScroll: true });
    }]]);
  }

  crash() {
    this.state = 'crashed';
    this.showOverlay(t('moto.crash'), t('moto.crashText'), [
      [t('moto.restartShort'), () => this.ride(this.levelIndex)],
      [t('moto.toTracks'), () => this.showLevels()],
    ]);
  }

  finish() {
    this.state = 'finished';
    const id = this.level.id;
    const prev = this.times[id];
    const record = prev == null || this.time < prev;
    if (record) {
      this.times[id] = this.time;
      this.ctx.saveState({ times: this.times });
      this.ctx.saveBest(this.doneCount());
    }
    const text = fmtTime(this.time) + (record ? (prev == null ? '' : t('moto.newRecord')) : t('moto.prevBest', { t: fmtTime(prev) }));
    const buttons = [];
    if (this.levelIndex + 1 < MOTO_LEVELS.length) {
      buttons.push([t('moto.next'), () => this.ride(this.levelIndex + 1)]);
    } else {
      buttons.push([t('moto.toTracks'), () => this.showLevels()]);
    }
    buttons.push([t('moto.restartShort'), () => this.ride(this.levelIndex)]);
    this.showOverlay(this.levelIndex + 1 === MOTO_LEVELS.length ? t('moto.allDone') : t('moto.finish'), text, buttons);
  }

  showOverlay(title, text, buttons) {
    const o = this.overlay;
    o.replaceChildren();
    o.classList.add('is-shown');
    const panel = el('div', 'mg3-panel', o);
    el('div', 'mg3-panel-title', panel, title);
    el('div', 'mg3-panel-text', panel, text);
    const row = el('div', 'mg3-panel-buttons', panel);
    buttons.forEach(([label, fn], i) => {
      const b = el('button', i === 0 ? 'mod-cta' : null, row, label);
      b.addEventListener('click', () => {
        fn();
        this.wrap.focus({ preventScroll: true });
      });
    });
  }

  hideOverlay() {
    this.overlay.classList.remove('is-shown');
    this.overlay.replaceChildren();
  }

  /* ----- drawing ----- */

  draw() {
    if (!this.cw) return;
    const g = this.g;
    const c = this.colors;
    const scale = Math.min(this.ch / M.VIEW_H, this.cw / 520);
    const bc = this.bike.center();
    const k = this.state === 'crashed' ? 0.04 : 0.12;
    this.cam.x += (bc.x + 140 - this.cam.x) * k;
    this.cam.y += (bc.y - 40 - this.cam.y) * k;
    const halfW = this.cw / 2 / scale;
    const halfH = this.ch / 2 / scale;
    const left = this.cam.x - halfW;
    const right = this.cam.x + halfW;
    const top = this.cam.y - halfH;
    const bottom = this.cam.y + halfH;

    g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    g.fillStyle = c.paper;
    g.fillRect(0, 0, this.cw, this.ch);
    const s = this.dpr * scale;
    g.setTransform(s, 0, 0, s, this.dpr * (this.cw / 2 - this.cam.x * scale), this.dpr * (this.ch / 2 - this.cam.y * scale));

    // track: a wireframe ribbon — the riding edge in front, a second edge
    // set back in depth, and cross bars between them
    const DX = 16;
    const DY = -48;
    g.strokeStyle = c.accent;
    g.lineJoin = 'round';
    g.lineCap = 'round';
    for (const line of this.track.lines) {
      const x0 = line[0][0];
      const x1 = line[line.length - 1][0];
      if (x1 < left - 80 || x0 > right + 80) continue;
      g.lineWidth = 1.4 / scale;
      g.beginPath();
      g.moveTo(x0 + DX, line[0][1] + DY);
      for (const [x, y] of line) g.lineTo(x + DX, y + DY);
      let run = 0;
      for (let i = 0; i < line.length; i++) {
        const [x, y] = line[i];
        if (i > 0) run += Math.hypot(x - line[i - 1][0], y - line[i - 1][1]);
        const corner = i > 0 && i + 1 < line.length && x === line[i - 1][0];
        if (i === 0 || i === line.length - 1 || corner || run >= 70) {
          run = 0;
          g.moveTo(x, y);
          g.lineTo(x + DX, y + DY);
        }
      }
      g.stroke();
      g.lineWidth = 2.2 / scale;
      g.beginPath();
      g.moveTo(x0, line[0][1]);
      for (const [x, y] of line) g.lineTo(x, y);
      g.stroke();
    }

    this.drawFinish();
    this.drawBike();
    this.drawHud();
  }

  drawHud() {
    const g = this.g;
    const c = this.colors;
    g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    // progress along the track
    const p = clamp((this.bike.p[0].x - 40) / (this.track.finishX - 40), 0, 1);
    g.fillStyle = c.line;
    g.fillRect(0, this.ch - 4, this.cw, 4);
    g.fillStyle = c.text;
    g.fillRect(0, this.ch - 4, this.cw * p, 4);
    // timer
    g.font = '500 24px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
    g.textAlign = 'right';
    g.textBaseline = 'alphabetic';
    g.fillStyle = c.text;
    g.fillText(fmtTime(this.time), this.cw - 14, this.ch - 16);
  }

  drawFinish() {
    const g = this.g;
    const c = this.colors;
    const x = this.track.finishX;
    const y = groundAt(this.track, x) || 0;
    g.strokeStyle = c.text;
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x, y - 110);
    g.stroke();
    const sq = 8;
    for (let i = 0; i < 5; i++) {
      for (let j = 0; j < 3; j++) {
        g.fillStyle = (i + j) % 2 ? c.paper : c.text;
        g.fillRect(x + i * sq, y - 110 + j * sq, sq, sq);
      }
    }
    g.strokeRect(x, y - 110, sq * 5, sq * 3);
  }

  drawBike() {
    const g = this.g;
    const c = this.colors;
    const b = this.bike;
    const [w0, w1, b0, b1, h] = b.p;
    let ux = b1.x - b0.x;
    let uy = b1.y - b0.y;
    const l = Math.hypot(ux, uy) || 1;
    ux /= l;
    uy /= l;
    const upx = uy;
    const upy = -ux;
    const at = (p, du, dup) => ({ x: p.x + ux * du + upx * dup, y: p.y + uy * du + upy * dup });
    const mid = (p, q, t) => ({ x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t });
    const line = (pts, color, width) => {
      g.strokeStyle = color;
      g.lineWidth = width;
      g.lineCap = 'round';
      g.lineJoin = 'round';
      g.beginPath();
      g.moveTo(pts[0].x, pts[0].y);
      for (const p of pts.slice(1)) g.lineTo(p.x, p.y);
      g.stroke();
    };

    // wheels
    [w0, w1].forEach((w, i) => {
      g.strokeStyle = c.text;
      g.lineWidth = 4;
      g.beginPath();
      g.arc(w.x, w.y, M.R - 2, 0, Math.PI * 2);
      g.stroke();
      g.lineWidth = 1.5;
      g.beginPath();
      for (let k = 0; k < 3; k++) {
        const a = b.turn[i] + (k * Math.PI) / 3;
        g.moveTo(w.x - Math.cos(a) * (M.R - 3), w.y - Math.sin(a) * (M.R - 3));
        g.lineTo(w.x + Math.cos(a) * (M.R - 3), w.y + Math.sin(a) * (M.R - 3));
      }
      g.stroke();
    });

    // frame
    const engine = at(mid(b0, b1, 0.45), 0, -10);
    g.fillStyle = c.red;
    g.globalAlpha = 0.35;
    g.beginPath();
    g.moveTo(b0.x, b0.y);
    g.lineTo(b1.x, b1.y);
    g.lineTo(engine.x, engine.y);
    g.closePath();
    g.fill();
    g.globalAlpha = 1;
    line([w0, b0, b1], c.red, 4);
    line([b0, engine, b1], c.red, 3);
    line([w1, at(b1, 0, 6)], c.muted, 3.5); // fork
    line([at(b0, -6, 2), at(b0, 14, 4)], c.text, 5); // seat

    // rider
    const hip = at(b0, 8, 8);
    const shoulder = mid(hip, h, 0.72);
    const hands = at(b1, -2, 12);
    const foot = at(mid(b0, b1, 0.5), 0, -6);
    const knee = at(mid(hip, foot, 0.5), 12, 6);
    line([hip, knee, foot], c.text, 4);
    line([hip, shoulder], c.text, 5);
    line([shoulder, at(mid(shoulder, hands, 0.5), 0, -3), hands], c.text, 3);
    g.fillStyle = c.paper;
    g.strokeStyle = c.text;
    g.lineWidth = 2.5;
    g.beginPath();
    g.arc(h.x, h.y, M.HEAD_R - 1, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.fillStyle = c.accent;
    g.beginPath();
    g.arc(h.x, h.y, M.HEAD_R - 1, Math.atan2(upy, upx) - 1.4, Math.atan2(upy, upx) + 1.4);
    g.closePath();
    g.fill();
  }
}

/* ---------- game: Сладкий ряд (match three) ---------- */

const SW = 8;
const SH = 8;
const SPECIALS = new Set(['row', 'col', 'bomb', 'rainbow']);

/** Pure game rules: no DOM. trySwap() returns the steps the view animates. */
class Match3 {
  constructor(level, rng) {
    this.level = level;
    this.rng = rng || Math.random;
    this.n = level.colors;
    this.nextId = 1;
    this.moves = level.moves;
    this.score = 0;
    this.bonus = 0;
    this.combo = 1;
    this.phaseId = 0;
    this.result = null;
    this.collected = [0, 0, 0, 0, 0, 0];
    this.stonesLeft = 0;
    this.grid = [];
    this.ice = [];
    for (let y = 0; y < SH; y++) {
      const row = (level.map && level.map[y]) || '';
      this.grid.push([]);
      this.ice.push([]);
      for (let x = 0; x < SW; x++) {
        const ch = row[x] || '.';
        this.ice[y].push(ch === 'i' ? 1 : ch === 'I' ? 2 : 0);
        if (ch === 's' || ch === 'S') {
          const hp = ch === 'S' ? 2 : 1;
          this.grid[y].push({ id: this.nextId++, color: -1, kind: 'stone', hp, maxHp: hp });
          this.stonesLeft++;
        } else {
          this.grid[y].push(null);
        }
      }
    }
    this.fillInitial();
  }

  clone() {
    const c = Object.create(Match3.prototype);
    Object.assign(c, this);
    c.grid = this.grid.map((r) => r.map((p) => p && { ...p }));
    c.ice = this.ice.map((r) => r.slice());
    c.collected = this.collected.slice();
    return c;
  }

  randColor() {
    return Math.floor(this.rng() * this.n);
  }

  colorAt(x, y) {
    const p = this.grid[y][x];
    return p && p.color >= 0 && p.kind !== 'stone' && p.kind !== 'rainbow' && p.kind !== 'used' ? p.color : -1;
  }

  swapCells(ax, ay, bx, by) {
    const t = this.grid[ay][ax];
    this.grid[ay][ax] = this.grid[by][bx];
    this.grid[by][bx] = t;
  }

  fillInitial() {
    for (let tries = 0; tries < 200; tries++) {
      for (let y = 0; y < SH; y++) {
        for (let x = 0; x < SW; x++) {
          const p = this.grid[y][x];
          if (p && p.kind === 'stone') continue;
          let c;
          let guard = 0;
          do {
            c = this.randColor();
          } while (
            guard++ < 30 &&
            ((x >= 2 && this.colorAt(x - 1, y) === c && this.colorAt(x - 2, y) === c) ||
              (y >= 2 && this.colorAt(x, y - 1) === c && this.colorAt(x, y - 2) === c))
          );
          this.grid[y][x] = { id: this.nextId++, color: c, kind: 'normal' };
        }
      }
      if (this.findMove()) return;
    }
  }

  findRuns() {
    const runs = [];
    for (let y = 0; y < SH; y++) {
      let x = 0;
      while (x < SW) {
        const c = this.colorAt(x, y);
        let e = x + 1;
        if (c >= 0) while (e < SW && this.colorAt(e, y) === c) e++;
        if (c >= 0 && e - x >= 3) {
          const cells = [];
          for (let i = x; i < e; i++) cells.push([i, y]);
          runs.push({ dir: 'h', cells });
        }
        x = e;
      }
    }
    for (let x = 0; x < SW; x++) {
      let y = 0;
      while (y < SH) {
        const c = this.colorAt(x, y);
        let e = y + 1;
        if (c >= 0) while (e < SH && this.colorAt(x, e) === c) e++;
        if (c >= 0 && e - y >= 3) {
          const cells = [];
          for (let i = y; i < e; i++) cells.push([x, i]);
          runs.push({ dir: 'v', cells });
        }
        y = e;
      }
    }
    return runs;
  }

  hasMatchAt(x, y) {
    const c = this.colorAt(x, y);
    if (c < 0) return false;
    let h = 1;
    for (let i = x - 1; i >= 0 && this.colorAt(i, y) === c; i--) h++;
    for (let i = x + 1; i < SW && this.colorAt(i, y) === c; i++) h++;
    if (h >= 3) return true;
    let v = 1;
    for (let i = y - 1; i >= 0 && this.colorAt(x, i) === c; i--) v++;
    for (let i = y + 1; i < SH && this.colorAt(x, i) === c; i++) v++;
    return v >= 3;
  }

  movable(p) {
    return p && p.kind !== 'stone';
  }

  isMove(x, y, nx, ny) {
    const a = this.grid[y][x];
    const b = this.grid[ny][nx];
    if (!this.movable(a) || !this.movable(b)) return false;
    if (a.kind === 'rainbow' || b.kind === 'rainbow') return true;
    if (SPECIALS.has(a.kind) && SPECIALS.has(b.kind)) return true;
    this.swapCells(x, y, nx, ny);
    const ok = this.hasMatchAt(x, y) || this.hasMatchAt(nx, ny);
    this.swapCells(x, y, nx, ny);
    return ok;
  }

  allMoves(first) {
    const out = [];
    for (let y = 0; y < SH; y++) {
      for (let x = 0; x < SW; x++) {
        if (x + 1 < SW && this.isMove(x, y, x + 1, y)) {
          out.push({ a: { x, y }, b: { x: x + 1, y } });
          if (first) return out;
        }
        if (y + 1 < SH && this.isMove(x, y, x, y + 1)) {
          out.push({ a: { x, y }, b: { x, y: y + 1 } });
          if (first) return out;
        }
      }
    }
    return out;
  }

  findMove() {
    return this.allMoves(true)[0] || null;
  }

  commonColor() {
    const count = new Array(this.n).fill(0);
    for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++) {
      const c = this.colorAt(x, y);
      if (c >= 0) count[c]++;
    }
    return count.indexOf(Math.max(...count));
  }

  blastArea(p, x, y) {
    const out = [];
    if (p.kind === 'row') for (let i = 0; i < SW; i++) out.push(y * SW + i);
    else if (p.kind === 'col') for (let i = 0; i < SH; i++) out.push(i * SW + x);
    else if (p.kind === 'bomb') {
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx >= 0 && nx < SW && ny >= 0 && ny < SH) out.push(ny * SW + nx);
      }
    } else if (p.kind === 'rainbow') {
      const c = this.commonColor();
      for (let yy = 0; yy < SH; yy++) for (let xx = 0; xx < SW; xx++) if (this.colorAt(xx, yy) === c) out.push(yy * SW + xx);
      out.push(y * SW + x);
    }
    return out;
  }

  /** One round of clearing: matches, the specials they set off, ice and stones. */
  clearPhase(swap, extra) {
    const runs = this.findRuns();
    if (!runs.length && !(extra && extra.size)) return null;
    this.phaseId++;
    const key = (x, y) => y * SW + x;

    // runs that share a cell form one group (L and T shapes)
    const parent = runs.map((_, i) => i);
    const find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
    const owner = new Map();
    runs.forEach((r, i) => r.cells.forEach(([x, y]) => {
      const k = key(x, y);
      if (owner.has(k)) parent[find(i)] = find(owner.get(k));
      else owner.set(k, i);
    }));
    const groups = new Map();
    runs.forEach((r, i) => {
      const g = find(i);
      if (!groups.has(g)) groups.set(g, []);
      groups.get(g).push(r);
    });

    const toClear = new Map();
    const created = [];
    const pops = [];
    let gained = 0;
    for (const rs of groups.values()) {
      const cells = new Map();
      const hits = new Map();
      let maxLen = 0;
      let hasH = false;
      let hasV = false;
      for (const r of rs) {
        maxLen = Math.max(maxLen, r.cells.length);
        if (r.dir === 'h') hasH = true;
        else hasV = true;
        for (const [x, y] of r.cells) {
          const k = key(x, y);
          cells.set(k, [x, y]);
          hits.set(k, (hits.get(k) || 0) + 1);
        }
      }
      let kind = null;
      if (maxLen >= 5) kind = 'rainbow';
      else if (hasH && hasV) kind = 'bomb';
      else if (maxLen === 4) kind = rs[0].dir === 'h' ? 'row' : 'col';
      let cx = 0;
      let cy = 0;
      for (const [x, y] of cells.values()) {
        cx += x;
        cy += y;
      }
      cx /= cells.size;
      cy /= cells.size;
      if (kind) {
        let spot = null;
        if (swap) for (const s of swap) if (cells.has(key(s.x, s.y))) { spot = s; break; }
        if (!spot) for (const [k, n] of hits) if (n > 1) { spot = { x: k % SW, y: Math.floor(k / SW) }; break; }
        if (!spot) {
          const r = rs.reduce((m, q) => (q.cells.length > m.cells.length ? q : m));
          const [x, y] = r.cells[Math.floor(r.cells.length / 2)];
          spot = { x, y };
        }
        const color = this.colorAt(spot.x, spot.y);
        created.push({ x: spot.x, y: spot.y, piece: { id: this.nextId++, color: kind === 'rainbow' ? -1 : color, kind } });
        gained += kind === 'rainbow' ? 300 : 120;
      }
      for (const k of cells.keys()) toClear.set(k, 'match');
      const pts = cells.size * 30 * this.combo;
      gained += pts;
      pops.push({ x: cx, y: cy, value: pts + (kind ? (kind === 'rainbow' ? 300 : 120) : 0) });
    }
    if (extra) for (const k of extra) if (!toClear.has(k)) toClear.set(k, 'blast');

    // specials caught in the clear go off too, and may set off more
    const effects = [];
    const fired = new Set();
    const queue = [...toClear.keys()];
    while (queue.length) {
      const k = queue.pop();
      if (fired.has(k)) continue;
      const x = k % SW;
      const y = Math.floor(k / SW);
      const p = this.grid[y][x];
      if (!p || !SPECIALS.has(p.kind)) continue;
      fired.add(k);
      const area = this.blastArea(p, x, y);
      effects.push({ kind: p.kind, x, y, color: p.color, cells: p.kind === 'rainbow' ? area : null });
      for (const a of area) {
        if (!toClear.has(a)) {
          toClear.set(a, 'blast');
          queue.push(a);
        }
      }
    }

    const cleared = [];
    const stones = [];
    const ice = [];
    let blasted = 0;
    const hitStone = (x, y) => {
      const p = this.grid[y][x];
      if (!p || p.kind !== 'stone' || p.hitAt === this.phaseId) return;
      p.hitAt = this.phaseId;
      p.hp--;
      if (p.hp <= 0) {
        this.grid[y][x] = null;
        this.stonesLeft--;
        cleared.push({ id: p.id, x, y, color: -1, kind: 'stone' });
        gained += 60;
      } else {
        stones.push({ id: p.id, hp: p.hp });
      }
    };
    for (const [k, why] of toClear) {
      const x = k % SW;
      const y = Math.floor(k / SW);
      const p = this.grid[y][x];
      if (p && p.kind === 'stone') {
        if (why === 'blast') hitStone(x, y);
        continue;
      }
      if (p) {
        cleared.push({ id: p.id, x, y, color: p.color, kind: p.kind });
        if (p.color >= 0 && p.kind !== 'used') this.collected[p.color]++;
        this.grid[y][x] = null;
        if (why === 'blast') blasted++;
      }
      if (this.ice[y][x] > 0) {
        this.ice[y][x]--;
        ice.push({ x, y, level: this.ice[y][x] });
        gained += 20;
      }
    }
    for (const [k, why] of toClear) {
      if (why !== 'match') continue;
      const x = k % SW;
      const y = Math.floor(k / SW);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx >= 0 && nx < SW && ny >= 0 && ny < SH) hitStone(nx, ny);
      }
    }
    for (const c of created) this.grid[c.y][c.x] = c.piece;
    if (blasted) {
      const pts = blasted * 40 * this.combo;
      gained += pts;
      const e = effects[0];
      if (e) pops.push({ x: e.x, y: e.y, value: pts });
    }
    this.score += gained;
    return { type: 'clear', cleared, created, stones, ice, effects, pops, combo: this.combo };
  }

  fall() {
    const moves = [];
    const spawned = [];
    for (let x = 0; x < SW; x++) {
      let write = SH - 1;
      for (let y = SH - 1; y >= 0; y--) {
        const p = this.grid[y][x];
        if (!p) continue;
        if (y !== write) {
          this.grid[write][x] = p;
          this.grid[y][x] = null;
          moves.push({ id: p.id, x, y: write, from: y });
        }
        write--;
      }
      for (let y = write; y >= 0; y--) {
        const p = { id: this.nextId++, color: this.randColor(), kind: 'normal' };
        this.grid[y][x] = p;
        spawned.push({ piece: p, x, y, from: y - (write + 1) });
      }
    }
    return { type: 'fall', moves, spawned };
  }

  shuffle() {
    const cells = [];
    for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++) if (this.movable(this.grid[y][x])) cells.push([x, y]);
    const pieces = cells.map(([x, y]) => this.grid[y][x]);
    for (let t = 0; t < 100; t++) {
      for (let i = pieces.length - 1; i > 0; i--) {
        const j = Math.floor(this.rng() * (i + 1));
        [pieces[i], pieces[j]] = [pieces[j], pieces[i]];
      }
      cells.forEach(([x, y], i) => (this.grid[y][x] = pieces[i]));
      if (!this.findRuns().length && this.findMove()) return { type: 'shuffle' };
    }
    this.fillInitial();
    return { type: 'shuffle' };
  }

  trySwap(a, b) {
    if (this.result || this.moves <= 0) return null;
    if (b.x < 0 || b.x >= SW || b.y < 0 || b.y >= SH) return null;
    if (Math.abs(a.x - b.x) + Math.abs(a.y - b.y) !== 1) return null;
    const pa = this.grid[a.y][a.x];
    const pb = this.grid[b.y][b.x];
    if (!this.movable(pa) || !this.movable(pb)) return null;
    const steps = [];
    this.swapCells(a.x, a.y, b.x, b.y);
    steps.push({ type: 'swap', items: [{ id: pa.id, x: b.x, y: b.y }, { id: pb.id, x: a.x, y: a.y }] });

    let extra = null;
    if (pa.kind === 'rainbow' || pb.kind === 'rainbow') {
      extra = new Set();
      if (pa.kind === 'rainbow' && pb.kind === 'rainbow') {
        pa.kind = 'used';
        pb.kind = 'used';
        for (let k = 0; k < SW * SH; k++) extra.add(k);
        steps.push({ type: 'rainbow', from: a, targets: [...extra] });
      } else {
        const rain = pa.kind === 'rainbow' ? pa : pb;
        const other = rain === pa ? pb : pa;
        const at = rain === pa ? b : a;
        rain.kind = 'used';
        extra.add(at.y * SW + at.x);
        const convert = [];
        for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++) {
          if (this.colorAt(x, y) !== other.color) continue;
          const q = this.grid[y][x];
          if (SPECIALS.has(other.kind) && q.kind === 'normal') {
            q.kind = other.kind === 'bomb' ? 'bomb' : this.rng() < 0.5 ? 'row' : 'col';
            convert.push({ id: q.id, kind: q.kind });
          }
          extra.add(y * SW + x);
        }
        steps.push({ type: 'rainbow', from: at, targets: [...extra], color: other.color });
        if (convert.length) steps.push({ type: 'convert', items: convert });
      }
    } else if (SPECIALS.has(pa.kind) && SPECIALS.has(pb.kind)) {
      extra = new Set([a.y * SW + a.x, b.y * SW + b.x]);
    } else if (!this.hasMatchAt(a.x, a.y) && !this.hasMatchAt(b.x, b.y)) {
      this.swapCells(a.x, a.y, b.x, b.y);
      steps.push({ type: 'swap', items: [{ id: pa.id, x: a.x, y: a.y }, { id: pb.id, x: b.x, y: b.y }] });
      return { valid: false, steps };
    }

    this.moves--;
    this.combo = 1;
    let swap = [a, b];
    for (let guard = 0; guard < 60; guard++) {
      const st = this.clearPhase(swap, extra);
      if (!st) break;
      steps.push(st);
      steps.push(this.fall());
      swap = null;
      extra = null;
      this.combo++;
    }
    if (!this.findMove()) steps.push(this.shuffle());
    if (this.goalDone()) {
      this.bonus = this.moves * 250;
      this.score += this.bonus;
      this.result = 'win';
    } else if (this.moves <= 0) {
      this.result = 'lose';
    }
    return { valid: true, steps };
  }

  iceLeft() {
    let n = 0;
    for (const r of this.ice) for (const v of r) n += v;
    return n;
  }

  goalItems() {
    const g = this.level.goal;
    const items = [];
    if (g.score) items.push({ kind: 'score', left: Math.max(0, g.score - this.score), need: g.score });
    if (g.ice) items.push({ kind: 'ice', left: this.iceLeft() });
    if (g.stones) items.push({ kind: 'stone', left: this.stonesLeft });
    if (g.collect) {
      for (const [c, n] of Object.entries(g.collect)) {
        items.push({ kind: 'collect', color: +c, left: Math.max(0, n - this.collected[c]), need: n });
      }
    }
    return items;
  }

  goalDone() {
    return this.goalItems().every((i) => i.left <= 0);
  }

  stars() {
    if (this.result !== 'win') return 0;
    const [two, three] = this.level.stars;
    return this.score >= three ? 3 : this.score >= two ? 2 : 1;
  }
}

// Map rows: . empty · i ice · I double ice · s stone · S strong stone
const SWEET_TIERS = [
  {
    key: 'easy',
    levels: [
      { id: 's1', colors: 5, moves: 20, goal: { score: 2500 }, stars: [4000, 6000] },
      {
        id: 's2', colors: 5, moves: 20, goal: { ice: true }, stars: [5000, 8000],
        map: ['........', '........', '..iiii..', '..iiii..', '..iiii..', '..iiii..', '........', '........'],
      },
      { id: 's3', colors: 5, moves: 22, goal: { collect: { 0: 20, 4: 20 } }, stars: [5000, 8000] },
      {
        id: 's4', colors: 5, moves: 22, goal: { stones: true }, stars: [5000, 8000],
        map: ['........', '.s....s.', '........', '...ss...', '........', '.s....s.', '........', '........'],
      },
      {
        id: 's5', colors: 5, moves: 27, goal: { ice: true }, stars: [6000, 9000],
        map: ['iiiiiiii', 'i......i', 'i......i', 'i......i', 'i......i', 'i......i', 'i......i', 'iiiiiiii'],
      },
    ],
  },
  {
    key: 'medium',
    levels: [
      {
        id: 's6', colors: 5, moves: 17, goal: { ice: true }, stars: [7000, 10000],
        map: ['........', '.iiiiii.', '.iIIIIi.', '.iIIIIi.', '.iIIIIi.', '.iIIIIi.', '.iiiiii.', '........'],
      },
      { id: 's7', colors: 6, moves: 25, goal: { collect: { 1: 25, 2: 25, 5: 25 } }, stars: [6000, 9000] },
      {
        id: 's8', colors: 5, moves: 16, goal: { stones: true }, stars: [7000, 10000],
        map: ['........', '........', '........', 'SSSSSSSS', '........', '........', '........', '........'],
      },
      { id: 's9', colors: 6, moves: 20, goal: { score: 9000 }, stars: [10500, 13000] },
      {
        id: 's10', colors: 6, moves: 31, goal: { ice: true }, stars: [7000, 10000],
        map: ['...II...', '...II...', '...II...', 'IIIIIIII', 'IIIIIIII', '...II...', '...II...', '...II...'],
      },
    ],
  },
  {
    key: 'hard',
    levels: [
      {
        id: 's11', colors: 6, moves: 35, goal: { ice: true }, stars: [10000, 14000],
        map: ['iiiiiiii', 'iiiiiiii', 'iiIIIIii', 'iiIIIIii', 'iiIIIIii', 'iiIIIIii', 'iiiiiiii', 'iiiiiiii'],
      },
      {
        id: 's12', colors: 6, moves: 18, goal: { stones: true }, stars: [8000, 12000],
        map: ['.s.s.s.s', 's.s.s.s.', '........', '..SSSS..', '........', 's......s', '........', '........'],
      },
      { id: 's13', colors: 6, moves: 28, goal: { collect: { 0: 30, 3: 30, 4: 30, 5: 30 } }, stars: [8000, 12000] },
      {
        id: 's14', colors: 6, moves: 35, goal: { ice: true, stones: true }, stars: [10000, 14000],
        map: ['........', '........', '.S....S.', '........', 'IIIIIIII', 'IIIIIIII', 'IIIIIIII', 'IIIIIIII'],
      },
      {
        id: 's15', colors: 6, moves: 37, goal: { ice: true, stones: true }, stars: [12000, 16000],
        map: ['iSiiiiSi', 'iiiiiiii', 'iiIIIIii', 'SiIIIIiS', 'SiIIIIiS', 'iiIIIIii', 'iiiiiiii', 'iSiiiiSi'],
      },
    ],
  },
];
const SWEET_LEVELS = SWEET_TIERS.flatMap((t) => t.levels);

/* ----- look of the sweets ----- */

const SVG_NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs, parent) {
  const e = document.createElementNS(SVG_NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}

function starPath(cx, cy, ro, ri) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? ri : ro;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    d += (i ? 'L' : 'M') + (cx + Math.cos(a) * r).toFixed(1) + ' ' + (cy + Math.sin(a) * r).toFixed(1) + ' ';
  }
  return d + 'Z';
}

// [light, base, dark]
const SWEET_COLORS = [
  ['#ffc2cc', '#ff3d5e', '#a8123a'],
  ['#ffe0b0', '#ff8a1f', '#b8520a'],
  ['#fff6bf', '#ffd21f', '#b58600'],
  ['#c9f9d6', '#2fd06b', '#137a3b'],
  ['#c4e8ff', '#2f9bff', '#1453a8'],
  ['#ecd4ff', '#a855ff', '#5f1fb8'],
];
// heart, wrapped sweet, star, square jelly, drop, hexagon gem
const SWEET_SHAPES = [
  'M50 88 C22 68 8 52 8 34 C8 19 19 9 32 9 C40 9 46 13 50 20 C54 13 60 9 68 9 C81 9 92 19 92 34 C92 52 78 68 50 88 Z',
  'M22 50 C22 33 34 25 50 25 C66 25 78 33 78 50 C78 67 66 75 50 75 C34 75 22 67 22 50 Z',
  starPath(50, 54, 46, 22),
  'M26 12 H74 Q88 12 88 26 V74 Q88 88 74 88 H26 Q12 88 12 74 V26 Q12 12 26 12 Z',
  'M50 6 C57 18 85 44 85 62 C85 80 70 93 50 93 C30 93 15 80 15 62 C15 44 43 18 50 6 Z',
  'M50 7 L88 28 L88 72 L50 93 L12 72 L12 28 Z',
];
// extra details drawn on top of the body, per shape
const SWEET_DETAILS = [
  null,
  null,
  'M50 54 L50 8 M50 54 L94 40 M50 54 L77 92 M50 54 L23 92 M50 54 L6 40',
  null,
  null,
  'M50 7 L50 30 M88 28 L68 40 M88 72 L68 60 M50 93 L50 70 M12 72 L32 60 M12 28 L32 40',
];
const SWEET_WRAPS = ['M25 50 L7 31 Q1 50 7 69 Z', 'M75 50 L93 31 Q99 50 93 69 Z'];
const SWEET_INNER_GEM = 'M50 30 L68 40 L68 60 L50 70 L32 60 L32 40 Z';
const SPRINKLES = [
  [30, 46, 20, '#ff5c8a'], [62, 40, -35, '#ffe14d'], [44, 66, 60, '#5ce1e6'], [70, 62, 10, '#7cf27c'],
  [36, 76, -20, '#ffa94d'], [56, 80, 45, '#c77dff'], [26, 62, 80, '#ffffff'], [74, 76, -60, '#ff5c8a'],
];
const ROCK = 'M22 28 L42 11 L71 15 L89 38 L84 73 L58 90 L25 85 L10 58 Z';

let sweetsUid = 0;

class SweetsGame {
  constructor(host, ctx) {
    this.ctx = ctx;
    const s = ctx.loadState();
    this.progress = (s && s.levels) || {};
    this.uid = ++sweetsUid;
    this.token = 0;
    this.wrap = el('div', 'mg-stage mg4-stage', host);
    this.wrap.tabIndex = 0;
    this.onKey = (e) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      e.stopPropagation();
      if (this.game) this.showLevels();
      else this.ctx.onExit();
    };
    this.wrap.addEventListener('keydown', this.onKey);
    this.showLevels();
    setTimeout(() => this.wrap.focus({ preventScroll: true }), 0);
  }

  destroy() {
    this.stopPlay();
    this.wrap.remove();
  }

  id(name) {
    return 'mg4-' + this.uid + '-' + name;
  }

  totalStars() {
    return SWEET_LEVELS.reduce((s, l) => s + ((this.progress[l.id] && this.progress[l.id].stars) || 0), 0);
  }

  /* ----- level select ----- */

  showLevels() {
    this.stopPlay();
    this.wrap.classList.remove('is-playing');
    this.wrap.replaceChildren();
    const box = el('div', 'mg4-levels', this.wrap);
    let idx = 0;
    for (const tier of SWEET_TIERS) {
      el('div', 'mg3-tier', box, t('tier.' + tier.key));
      const grid = el('div', 'mg4-level-grid', box);
      for (const level of tier.levels) {
        const i = idx++;
        const prev = i > 0 && this.progress[SWEET_LEVELS[i - 1].id];
        const unlocked = i === 0 || (prev && prev.stars > 0);
        const mine = this.progress[level.id];
        const b = el('button', 'mg4-level', grid);
        el('div', 'mg4-level-num', b, String(i + 1));
        const stars = el('div', 'mg4-level-stars', b);
        for (let k = 0; k < 3; k++) el('span', mine && mine.stars > k ? 'is-on' : null, stars, '★');
        el('div', 'mg4-level-name', b, t('lvl.' + level.id));
        if (unlocked) {
          b.addEventListener('click', () => this.play(i));
        } else {
          b.disabled = true;
          b.classList.add('is-locked');
          setIcon(el('span', 'mg3-lock', b), 'lock');
        }
      }
    }
  }

  /* ----- playing ----- */

  stopPlay() {
    this.token++;
    clearTimeout(this.hintTimer);
    if (this.ro) this.ro.disconnect();
    this.ro = null;
    this.game = null;
  }

  play(index) {
    this.stopPlay();
    this.index = index;
    this.level = SWEET_LEVELS[index];
    this.game = new Match3(this.level);
    this.busy = false;
    this.sel = null;
    this.drag = null;
    this.els = new Map();

    this.wrap.classList.add('is-playing');
    this.wrap.replaceChildren();
    const bar = el('div', 'mg3-bar', this.wrap);
    const back = el('button', 'mg3-btn', bar);
    setIcon(el('span', 'mg-back-icon', back), 'chevron-left');
    el('span', null, back, t('common.levels'));
    back.addEventListener('click', () => this.showLevels());
    el('div', 'mg3-bar-title', bar, index + 1 + '. ' + t('lvl.' + this.level.id));
    const again = el('button', 'mg3-btn', bar);
    setIcon(again, 'rotate-ccw');
    again.setAttribute('aria-label', t('sweets.restart'));
    again.addEventListener('click', () => this.play(this.index));

    const top = el('div', 'mg4-top', this.wrap);
    this.movesBox = el('div', 'mg4-box mg4-moves', top);
    this.movesVal = el('div', 'mg4-big', this.movesBox);
    el('div', 'mg4-label', this.movesBox, t('sweets.moves'));
    this.goalBox = el('div', 'mg4-box mg4-goal', top);
    const scoreBox = el('div', 'mg4-box mg4-score', top);
    this.scoreVal = el('div', 'mg4-big', scoreBox);
    const meter = el('div', 'mg4-meter', scoreBox);
    this.meterFill = el('div', 'mg4-meter-fill', meter);
    const [two, three] = this.level.stars;
    const one = this.level.goal.score || Math.round(two / 2);
    this.marks = [one, two, three].map((v) => {
      const m = el('span', 'mg4-meter-star', meter, '★');
      m.style.left = Math.min(100, (v / three) * 100) + '%';
      return { v, m };
    });

    const area = el('div', 'mg4-area', this.wrap);
    this.board = el('div', 'mg4-board', area);
    this.makeDefs();
    this.cellsEl = el('div', 'mg4-cells', this.board);
    this.cellEls = [];
    for (let y = 0; y < SH; y++) {
      this.cellEls.push([]);
      for (let x = 0; x < SW; x++) {
        const c = el('div', 'mg4-cell' + ((x + y) % 2 ? ' is-alt' : ''), this.cellsEl);
        this.cellEls[y].push(c);
      }
    }
    this.piecesEl = el('div', 'mg4-pieces', this.board);
    this.fx = el('div', 'mg4-fx', this.board);
    this.overlay = el('div', 'mg4-overlay', this.board);
    this.rebuild(false);
    this.updateHud();

    this.board.addEventListener('pointerdown', (e) => this.onDown(e));
    this.board.addEventListener('pointermove', (e) => this.onMove(e));
    this.board.addEventListener('pointerup', (e) => this.onUp(e));
    this.board.addEventListener('pointercancel', () => (this.drag = null));
    this.board.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
    this.board.addEventListener('touchmove', (e) => {
      e.stopPropagation();
      if (e.cancelable) e.preventDefault();
    }, { passive: false });

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(area);
    this.resize();
    this.scheduleHint();
  }

  makeDefs() {
    const svg = svgEl('svg', { class: 'mg4-defs', width: 0, height: 0, 'aria-hidden': 'true' }, this.board);
    const defs = svgEl('defs', {}, svg);
    const gloss = svgEl('linearGradient', { id: this.id('gloss'), x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    svgEl('stop', { offset: '0%', 'stop-color': '#fff', 'stop-opacity': 0.9 }, gloss);
    svgEl('stop', { offset: '100%', 'stop-color': '#fff', 'stop-opacity': 0 }, gloss);
    SWEET_COLORS.forEach(([light, base, dark], c) => {
      const g = svgEl('radialGradient', { id: this.id('g' + c), cx: '38%', cy: '34%', r: '75%' }, defs);
      svgEl('stop', { offset: '0%', 'stop-color': light }, g);
      svgEl('stop', { offset: '45%', 'stop-color': base }, g);
      svgEl('stop', { offset: '100%', 'stop-color': dark }, g);
      const bg = svgEl('radialGradient', { id: this.id('b' + c), cx: '38%', cy: '32%', r: '78%' }, defs);
      svgEl('stop', { offset: '0%', 'stop-color': base }, bg);
      svgEl('stop', { offset: '45%', 'stop-color': dark }, bg);
      svgEl('stop', { offset: '100%', 'stop-color': '#1d1030' }, bg);
      svgEl('path', { id: this.id('p' + c), d: SWEET_SHAPES[c] }, defs);
      const clip = svgEl('clipPath', { id: this.id('c' + c) }, defs);
      svgEl('use', { href: '#' + this.id('p' + c) }, clip);

      const sym = svgEl('symbol', { id: this.id('s' + c), viewBox: '0 0 100 100' }, defs);
      const fill = `url(#${this.id('g' + c)})`;
      const line = { stroke: dark, 'stroke-width': 3.5, 'stroke-linejoin': 'round' };
      if (c === 1) {
        for (const d of SWEET_WRAPS) svgEl('path', { d, fill, ...line }, sym);
        svgEl('path', { d: 'M24 50 L8 40 M24 50 L8 60 M76 50 L92 40 M76 50 L92 60', stroke: light, 'stroke-width': 2, opacity: 0.8, fill: 'none' }, sym);
      }
      svgEl('use', { href: '#' + this.id('p' + c), fill, ...line }, sym);
      const inner = svgEl('g', { 'clip-path': `url(#${this.id('c' + c)})` }, sym);
      if (c === 5) svgEl('path', { d: SWEET_INNER_GEM, fill: light, opacity: 0.45 }, inner);
      if (SWEET_DETAILS[c]) svgEl('path', { d: SWEET_DETAILS[c], stroke: dark, 'stroke-width': 1.6, opacity: 0.45, fill: 'none' }, inner);
      if (c === 1) svgEl('path', { d: 'M38 27 Q32 50 38 73 M62 27 Q68 50 62 73', stroke: light, 'stroke-width': 4, opacity: 0.55, fill: 'none' }, inner);
      svgEl('ellipse', { cx: 50, cy: 24, rx: 36, ry: 20, fill: `url(#${this.id('gloss')})`, opacity: 0.75 }, inner);
      svgEl('ellipse', { cx: 50, cy: 96, rx: 38, ry: 16, fill: light, opacity: 0.35 }, inner);
      svgEl('ellipse', { cx: 34, cy: 30, rx: 9, ry: 5, fill: '#fff', opacity: 0.95, transform: 'rotate(-32 34 30)' }, sym);
      svgEl('circle', { cx: 50, cy: 22, r: 2.8, fill: '#fff', opacity: 0.85 }, sym);
    });
    const rg = svgEl('radialGradient', { id: this.id('rock'), cx: '35%', cy: '30%', r: '80%' }, defs);
    svgEl('stop', { offset: '0%', 'stop-color': '#d9dde2' }, rg);
    svgEl('stop', { offset: '60%', 'stop-color': '#9aa1aa' }, rg);
    svgEl('stop', { offset: '100%', 'stop-color': '#666d77' }, rg);
  }

  paint(inner, p) {
    inner.replaceChildren();
    inner.className = 'mg4-in mg4-k-' + p.kind;
    inner.style.removeProperty('--glow');
    if (p.kind === 'rainbow' || p.kind === 'used') {
      el('div', 'mg4-rainbow', inner);
      return;
    }
    const svg = svgEl('svg', { viewBox: '0 0 100 100' }, inner);
    if (p.kind === 'stone') {
      svgEl('path', { d: ROCK, fill: `url(#${this.id('rock')})`, stroke: '#565c66', 'stroke-width': 3, 'stroke-linejoin': 'round' }, svg);
      if (p.maxHp > 1 && p.hp > 1) {
        svgEl('path', { d: 'M30 34 L70 34 M30 50 L70 50 M30 66 L70 66', stroke: '#565c66', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0.55 }, svg);
      } else if (p.maxHp > 1) {
        svgEl('path', { d: 'M44 14 L50 36 L40 50 L52 68 L48 88 M50 36 L70 44', stroke: '#3d424a', 'stroke-width': 3, fill: 'none', 'stroke-linejoin': 'round' }, svg);
      }
      svgEl('ellipse', { cx: 38, cy: 30, rx: 10, ry: 5, fill: '#fff', opacity: 0.45, transform: 'rotate(-30 38 30)' }, svg);
      return;
    }
    const c = p.color;
    const [light, base, dark] = SWEET_COLORS[c];
    inner.style.setProperty('--glow', base);
    if (p.kind === 'bomb') {
      // a dark sugar bomb tinted with its colour, sprinkles and a sparking fuse
      svgEl('path', { d: 'M50 20 Q54 6 66 8', stroke: '#7a5230', 'stroke-width': 4, fill: 'none', 'stroke-linecap': 'round' }, svg);
      svgEl('rect', { x: 42, y: 15, width: 16, height: 9, rx: 2, fill: '#9aa3ad', stroke: '#3a3f47', 'stroke-width': 2 }, svg);
      svgEl('circle', { cx: 50, cy: 57, r: 38, fill: `url(#${this.id('b' + c)})`, stroke: '#140a22', 'stroke-width': 3.5 }, svg);
      svgEl('circle', { cx: 50, cy: 57, r: 33, fill: 'none', stroke: base, 'stroke-width': 3, opacity: 0.85 }, svg);
      for (const [x, y, a, col] of SPRINKLES) {
        svgEl('rect', { x: x - 5, y: y - 1.8, width: 10, height: 3.6, rx: 1.8, fill: col, transform: `rotate(${a} ${x} ${y})` }, svg);
      }
      svgEl('ellipse', { cx: 36, cy: 38, rx: 11, ry: 6, fill: '#fff', opacity: 0.8, transform: 'rotate(-35 36 38)' }, svg);
      svgEl('path', { class: 'mg4-fuse', d: starPath(67, 8, 9, 3.5), fill: '#fff3a0', stroke: '#ffb020', 'stroke-width': 1.5 }, svg);
      return;
    }
    svgEl('use', { href: '#' + this.id('s' + c) }, svg);
    if (p.kind === 'row' || p.kind === 'col') {
      const g = svgEl('g', { 'clip-path': `url(#${this.id('c' + c)})` }, svg);
      for (const t of [22, 38, 54, 70]) {
        const a = p.kind === 'row' ? { x: 0, y: t, width: 100, height: 9 } : { x: t, y: 0, width: 9, height: 100 };
        svgEl('rect', { ...a, fill: '#fff', opacity: 0.92 }, g);
        const e = p.kind === 'row' ? { x: 0, y: t + 9, width: 100, height: 2 } : { x: t + 9, y: 0, width: 2, height: 100 };
        svgEl('rect', { ...e, fill: dark, opacity: 0.35 }, g);
      }
      svgEl('ellipse', { cx: 34, cy: 30, rx: 9, ry: 5, fill: light, opacity: 0.9, transform: 'rotate(-32 34 30)' }, svg);
    }
  }

  addPiece(p, x, y) {
    const e = el('div', 'mg4-piece', this.piecesEl);
    const inner = el('div', 'mg4-in', e);
    this.paint(inner, p);
    this.els.set(p.id, { el: e, inner, p });
    this.place(p.id, x, y, 0);
    return this.els.get(p.id);
  }

  place(id, x, y, ms) {
    const r = this.els.get(id);
    if (!r) return;
    r.el.style.transitionDuration = (ms || 0) + 'ms';
    r.el.style.setProperty('--x', x);
    r.el.style.setProperty('--y', y);
  }

  /** Rebuilds every piece from the rules' grid (start, shuffle). */
  rebuild(animate) {
    this.piecesEl.replaceChildren();
    this.els.clear();
    const g = this.game;
    for (let y = 0; y < SH; y++) {
      for (let x = 0; x < SW; x++) {
        const p = g.grid[y][x];
        if (!p) continue;
        const r = this.addPiece(p, x, y);
        if (animate) r.el.classList.add('is-born');
      }
    }
    for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++) this.setIce(x, y, g.ice[y][x]);
  }

  setIce(x, y, level) {
    const c = this.cellEls[y][x];
    c.classList.toggle('is-ice1', level === 1);
    c.classList.toggle('is-ice2', level >= 2);
  }

  resize() {
    const area = this.board.parentElement;
    const size = Math.floor(Math.min(area.clientWidth - 20, area.clientHeight - 20, 560) / SW) * SW;
    if (size <= 0) return;
    this.board.style.width = size + 'px';
    this.board.style.height = size + 'px';
    this.board.style.setProperty('--cell', size / SW + 'px');
  }

  /* ----- input ----- */

  cellAt(e) {
    const r = this.board.getBoundingClientRect();
    const x = Math.floor(((e.clientX - r.left) / r.width) * SW);
    const y = Math.floor(((e.clientY - r.top) / r.height) * SH);
    return x >= 0 && x < SW && y >= 0 && y < SH ? { x, y } : null;
  }

  onDown(e) {
    if (this.busy || !this.game || this.game.result) return;
    const c = this.cellAt(e);
    if (!c) return;
    this.wrap.focus({ preventScroll: true });
    this.drag = { c, x: e.clientX, y: e.clientY };
    this.board.setPointerCapture(e.pointerId);
    this.clearHint();
  }

  onMove(e) {
    if (!this.drag) return;
    const dx = e.clientX - this.drag.x;
    const dy = e.clientY - this.drag.y;
    const th = this.board.clientWidth / SW / 3;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < th) return;
    const from = this.drag.c;
    this.drag = null;
    this.select(null);
    const to = Math.abs(dx) > Math.abs(dy)
      ? { x: from.x + Math.sign(dx), y: from.y }
      : { x: from.x, y: from.y + Math.sign(dy) };
    this.attempt(from, to);
  }

  onUp() {
    if (!this.drag) return;
    const c = this.drag.c;
    this.drag = null;
    const s = this.sel;
    if (s && Math.abs(s.x - c.x) + Math.abs(s.y - c.y) === 1) {
      this.select(null);
      this.attempt(s, c);
    } else if (s && s.x === c.x && s.y === c.y) {
      this.select(null);
    } else {
      this.select(c);
    }
  }

  pieceEl(c) {
    const p = this.game.grid[c.y][c.x];
    return p && this.els.get(p.id);
  }

  select(c) {
    if (this.sel) {
      const r = this.pieceEl(this.sel);
      if (r) r.el.classList.remove('is-selected');
    }
    this.sel = c;
    if (c) {
      const r = this.pieceEl(c);
      if (r && r.p.kind !== 'stone') r.el.classList.add('is-selected');
      else this.sel = null;
    }
  }

  async attempt(a, b) {
    if (this.busy || !this.game) return;
    const res = this.game.trySwap(a, b);
    if (!res) return;
    this.busy = true;
    const token = this.token;
    await this.animate(res.steps, token);
    if (token !== this.token) return;
    this.busy = false;
    if (!res.valid) this.wrongMove(a, b);
    this.updateHud();
    if (this.game.result) this.end();
    else this.scheduleHint();
  }

  wrongMove(a, b) {
    for (const c of [a, b]) {
      const r = this.pieceEl(c);
      if (!r) continue;
      r.inner.classList.remove('is-shake');
      void r.inner.offsetWidth;
      r.inner.classList.add('is-shake');
    }
  }

  /* ----- animation ----- */

  async animate(steps, token) {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    for (const st of steps) {
      if (token !== this.token) return;
      if (st.type === 'swap') {
        for (const it of st.items) {
          this.place(it.id, it.x, it.y, 170);
          this.squash(it.id, 'is-swap');
        }
        await wait(180);
      } else if (st.type === 'rainbow') {
        this.rainbowFx(st.from, st.targets);
        await wait(350);
      } else if (st.type === 'convert') {
        for (const it of st.items) {
          const r = this.els.get(it.id);
          if (!r) continue;
          this.paint(r.inner, { ...r.p, kind: it.kind });
          r.el.classList.add('is-born');
        }
        await wait(300);
      } else if (st.type === 'clear') {
        this.showClear(st);
        await wait(st.effects.length ? 300 : 230);
      } else if (st.type === 'fall') {
        await wait(this.showFall(st));
      } else if (st.type === 'shuffle') {
        this.toast(t('sweets.shuffle'));
        await wait(500);
        this.rebuild(true);
        await wait(350);
      }
    }
  }

  showClear(st) {
    const many = st.cleared.length > 24;
    for (const c of st.cleared) {
      const r = this.els.get(c.id);
      if (!r) continue;
      this.els.delete(c.id);
      r.el.classList.add('is-gone');
      setTimeout(() => r.el.remove(), 280);
      this.burst(c.x, c.y, c.color, many ? 2 : 5);
    }
    for (const s of st.stones) {
      const r = this.els.get(s.id);
      if (!r) continue;
      this.paint(r.inner, { ...r.p, hp: s.hp });
      r.inner.classList.add('is-shake');
    }
    for (const i of st.ice) {
      this.setIce(i.x, i.y, i.level);
      this.cellEls[i.y][i.x].classList.remove('is-crack');
      void this.cellEls[i.y][i.x].offsetWidth;
      this.cellEls[i.y][i.x].classList.add('is-crack');
    }
    for (const ef of st.effects) this.effect(ef);
    for (const c of st.created) {
      const r = this.addPiece(c.piece, c.x, c.y);
      r.el.classList.add('is-born');
    }
    for (const p of st.pops) this.popup(p.x, p.y, '+' + p.value);
    if (st.combo >= 3) {
      this.toast(t(st.combo >= 5 ? 'sweets.combo5' : st.combo >= 4 ? 'sweets.combo4' : 'sweets.combo3'));
      this.confetti(st.combo >= 5 ? 40 : st.combo >= 4 ? 26 : 14);
    }
    this.updateHud();
  }

  showFall(st) {
    let longest = 0;
    const ms = (d) => 110 + 55 * d;
    const land = (id, d) => setTimeout(() => this.squash(id, 'is-land'), ms(d) - 10);
    for (const m of st.moves) {
      const d = m.y - m.from;
      this.place(m.id, m.x, m.y, ms(d));
      land(m.id, d);
      longest = Math.max(longest, d);
    }
    for (const s of st.spawned) this.addPiece(s.piece, s.x, s.from);
    void this.piecesEl.offsetWidth;
    for (const s of st.spawned) {
      const d = s.y - s.from;
      this.place(s.piece.id, s.x, s.y, ms(d));
      land(s.piece.id, d);
      longest = Math.max(longest, d);
    }
    return longest ? ms(longest) + 20 : 0;
  }

  fxAt(cls, x, y, life) {
    const e = el('div', cls, this.fx);
    e.style.setProperty('--x', x);
    e.style.setProperty('--y', y);
    setTimeout(() => e.remove(), life);
    return e;
  }

  squash(id, cls) {
    const r = this.els.get(id);
    if (!r) return;
    r.inner.classList.remove('is-swap', 'is-land');
    void r.inner.offsetWidth;
    r.inner.classList.add(cls);
  }

  burst(x, y, color, n) {
    const col = color >= 0 ? SWEET_COLORS[color][1] : '#9aa1aa';
    const flash = this.fxAt('mg4-popring', x, y, 400);
    flash.style.setProperty('--glow', col);
    for (let i = 0; i < n; i++) {
      const e = this.fxAt('mg4-particle' + (i % 2 ? ' is-bit' : ''), x, y, 700);
      const a = Math.random() * Math.PI * 2;
      const d = 0.6 + Math.random() * 0.8;
      e.style.setProperty('--dx', (Math.cos(a) * d).toFixed(2));
      e.style.setProperty('--dy', (Math.sin(a) * d).toFixed(2));
      e.style.setProperty('--rot', Math.round(Math.random() * 720 - 360) + 'deg');
      e.style.background = i % 3 === 2 ? '#fff' : col;
    }
  }

  quake() {
    this.board.classList.remove('is-quake');
    void this.board.offsetWidth;
    this.board.classList.add('is-quake');
  }

  effect(ef) {
    if (ef.kind === 'row' || ef.kind === 'col') {
      const row = ef.kind === 'row';
      const beam = this.fxAt('mg4-beam ' + (row ? 'is-row' : 'is-col'), row ? 0 : ef.x, row ? ef.y : 0, 550);
      beam.style.setProperty('--glow', ef.color >= 0 ? SWEET_COLORS[ef.color][1] : '#ffd21f');
      for (let i = 0; i < SW; i++) {
        const s = this.fxAt('mg4-star', row ? i : ef.x, row ? ef.y : i, 700);
        s.style.animationDelay = Math.abs(i - (row ? ef.x : ef.y)) * 35 + 'ms';
      }
    } else if (ef.kind === 'bomb') {
      this.fxAt('mg4-ring', ef.x, ef.y, 600);
      this.fxAt('mg4-ring is-late', ef.x, ef.y, 700);
      this.fxAt('mg4-flash', 0, 0, 300);
      this.quake();
    } else if (ef.kind === 'rainbow') {
      this.rainbowFx({ x: ef.x, y: ef.y }, ef.cells || []);
    }
  }

  rainbowFx(from, targets) {
    this.fxAt('mg4-ring is-rainbow', from.x, from.y, 650);
    const svg = svgEl('svg', { class: 'mg4-bolts', viewBox: `0 0 ${SW} ${SH}`, preserveAspectRatio: 'none' }, this.fx);
    setTimeout(() => svg.remove(), 600);
    const x0 = from.x + 0.5;
    const y0 = from.y + 0.5;
    targets.slice(0, 40).forEach((k, i) => {
      const x1 = (k % SW) + 0.5;
      const y1 = Math.floor(k / SW) + 0.5;
      const nx = -(y1 - y0);
      const ny = x1 - x0;
      const len = Math.hypot(nx, ny) || 1;
      let pts = `${x0},${y0}`;
      for (let j = 1; j < 5; j++) {
        const f = j / 5;
        const off = (Math.random() - 0.5) * 0.5;
        pts += ` ${(x0 + (x1 - x0) * f + (nx / len) * off).toFixed(2)},${(y0 + (y1 - y0) * f + (ny / len) * off).toFixed(2)}`;
      }
      pts += ` ${x1},${y1}`;
      const col = SWEET_COLORS[i % SWEET_COLORS.length][1];
      svgEl('polyline', { points: pts, stroke: col, 'stroke-width': 10, opacity: 0.85, 'vector-effect': 'non-scaling-stroke' }, svg);
      svgEl('polyline', { points: pts, stroke: '#fff', 'stroke-width': 4, 'vector-effect': 'non-scaling-stroke' }, svg);
      this.fxAt('mg4-spark', x1 - 0.5, y1 - 0.5, 550);
    });
  }

  confetti(n) {
    for (let i = 0; i < n; i++) {
      const e = el('div', 'mg4-confetti', this.fx);
      e.style.left = Math.random() * 100 + '%';
      e.style.background = SWEET_COLORS[i % SWEET_COLORS.length][1];
      e.style.setProperty('--dx', Math.round(Math.random() * 80 - 40) + 'px');
      e.style.setProperty('--rot', Math.round(Math.random() * 900 - 450) + 'deg');
      e.style.animationDelay = Math.round(Math.random() * 400) + 'ms';
      e.style.animationDuration = 1100 + Math.round(Math.random() * 700) + 'ms';
      setTimeout(() => e.remove(), 2600);
    }
  }

  popup(x, y, text) {
    const e = this.fxAt('mg4-pop', x, y, 900);
    e.textContent = text;
  }

  toast(text) {
    const e = el('div', 'mg4-toast', this.fx, text);
    setTimeout(() => e.remove(), 1100);
  }

  /* ----- hints ----- */

  scheduleHint() {
    clearTimeout(this.hintTimer);
    this.hintTimer = setTimeout(() => {
      if (!this.game || this.busy || this.game.result) return;
      const m = this.game.findMove();
      if (!m) return;
      this.hint = [m.a, m.b];
      for (const c of this.hint) {
        const r = this.pieceEl(c);
        if (r) r.el.classList.add('is-hint');
      }
    }, 6000);
  }

  clearHint() {
    clearTimeout(this.hintTimer);
    if (!this.hint) return;
    for (const c of this.hint) {
      const r = this.pieceEl(c);
      if (r) r.el.classList.remove('is-hint');
    }
    this.hint = null;
  }

  /* ----- HUD and the end of a level ----- */

  goalChip(parent, item) {
    const chip = el('div', 'mg4-chip' + (item.left <= 0 ? ' is-done' : ''), parent);
    const icon = el('div', 'mg4-chip-icon', chip);
    if (item.kind === 'collect') {
      const svg = svgEl('svg', { viewBox: '0 0 100 100' }, icon);
      svgEl('use', { href: '#' + this.id('s' + item.color) }, svg);
    } else if (item.kind === 'stone') {
      const svg = svgEl('svg', { viewBox: '0 0 100 100' }, icon);
      svgEl('path', { d: ROCK, fill: `url(#${this.id('rock')})`, stroke: '#565c66', 'stroke-width': 4 }, svg);
    } else if (item.kind === 'ice') {
      icon.classList.add('is-ice');
    } else {
      setIcon(icon, 'target');
    }
    el('div', 'mg4-chip-num', chip, item.left <= 0 ? '✓' : item.kind === 'score' ? String(item.need) : String(item.left));
    return chip;
  }

  updateHud() {
    const g = this.game;
    if (!g) return;
    this.movesVal.textContent = String(g.moves);
    this.movesBox.classList.toggle('is-low', g.moves <= 5);
    this.scoreVal.textContent = nf(g.score);
    const top = this.level.stars[1];
    this.meterFill.style.width = Math.min(100, (g.score / top) * 100) + '%';
    for (const m of this.marks) m.m.classList.toggle('is-on', g.score >= m.v);
    this.goalBox.replaceChildren();
    for (const item of g.goalItems()) this.goalChip(this.goalBox, item);
  }

  end() {
    const g = this.game;
    const win = g.result === 'win';
    if (win) {
      const stars = g.stars();
      const old = this.progress[this.level.id] || { stars: 0, score: 0 };
      this.progress[this.level.id] = { stars: Math.max(old.stars, stars), score: Math.max(old.score, g.score) };
      this.ctx.saveState({ levels: this.progress });
      this.ctx.saveBest(this.totalStars());
    }
    const o = this.overlay;
    o.replaceChildren();
    o.classList.add('is-shown');
    const panel = el('div', 'mg3-panel mg4-panel' + (win ? ' is-win' : ''), o);
    if (win) this.confetti(70);
    el('div', 'mg3-panel-title', panel, win ? t('sweets.win') : t('sweets.lose'));
    if (win) {
      const row = el('div', 'mg4-end-stars', panel);
      const n = g.stars();
      for (let k = 0; k < 3; k++) {
        const s = el('span', k < n ? 'is-on' : null, row, '★');
        s.style.animationDelay = 150 + k * 220 + 'ms';
      }
      el('div', 'mg3-panel-text', panel, t('sweets.points', { n: nf(g.score) }) + (g.bonus ? t('sweets.bonus', { n: nf(g.bonus) }) : ''));
    } else {
      const left = g.goalItems().filter((i) => i.left > 0);
      const names = left.map((i) => (i.kind === 'ice' ? t('sweets.leftIce', { n: i.left }) : i.kind === 'stone' ? t('sweets.leftStones', { n: i.left }) : i.kind === 'score' ? t('sweets.leftScore', { n: nf(i.left) }) : t('sweets.c' + i.color) + ' ' + i.left));
      el('div', 'mg3-panel-text', panel, t('sweets.left', { list: names.join(', ') }));
    }
    const row = el('div', 'mg3-panel-buttons', panel);
    const btn = (label, fn, cta) => {
      const b = el('button', cta ? 'mod-cta' : null, row, label);
      b.addEventListener('click', () => {
        fn();
        this.wrap.focus({ preventScroll: true });
      });
    };
    if (win && this.index + 1 < SWEET_LEVELS.length) btn(t('sweets.next'), () => this.play(this.index + 1), true);
    btn(t('sweets.again'), () => this.play(this.index), !win);
    btn(t('common.levels'), () => this.showLevels(), false);
  }
}

/* ---------- game: quiz ladder ---------- */

Object.assign(I18N.en, {
  'quiz.name': 'The Big Quiz',
  'quiz.desc': '15 questions from easy to hard, a prize ladder up to a million coins and three lifelines.',
  'quiz.hint': '1–4 or A–D — answer · Esc — back to games',
  'quiz.question': 'Question {n} of 15',
  'quiz.fifty': '50:50',
  'quiz.audience': 'Ask the audience',
  'quiz.friend': 'Call a friend',
  'quiz.walk': 'Take {n}',
  'quiz.audienceTitle': 'The audience votes',
  'quiz.friendSays': '{name}: “I think it’s {a}. I’m {p}% sure.”',
  'quiz.friendNames': 'Anna|Max|Sophie|Leo|Mia|Tom',
  'quiz.ok': 'OK',
  'quiz.correct': 'Correct!',
  'quiz.wrong': 'Wrong!',
  'quiz.topTitle': 'A million coins!',
  'quiz.topText': 'You answered all 15 questions. Brilliant!',
  'quiz.walkTitle': 'You took the winnings',
  'quiz.walkText': 'You leave with {n} coins.',
  'quiz.lostTitle': 'Game over',
  'quiz.lostText': 'The right answer was {a}. You leave with {n} coins.',
  'quiz.again': 'Play again',
  'quiz.bestWin': 'Best win: {n}',
  'quiz.safe': 'guaranteed',
  'quiz.loading': 'Loading the questions…',
  'quiz.noSupport': 'This device can’t unpack the questions. Update Obsidian or the system.',
});
Object.assign(I18N.ru, {
  'quiz.name': 'Большая викторина',
  'quiz.desc': '15 вопросов от простых к сложным, лестница выигрышей до миллиона монет и три подсказки.',
  'quiz.hint': '1–4 или A–D — ответ · Esc — к списку игр',
  'quiz.question': 'Вопрос {n} из 15',
  'quiz.fifty': '50:50',
  'quiz.audience': 'Помощь зала',
  'quiz.friend': 'Звонок другу',
  'quiz.walk': 'Забрать {n}',
  'quiz.audienceTitle': 'Зал голосует',
  'quiz.friendSays': '{name}: «Думаю, это {a}. Уверен на {p}%.»',
  'quiz.friendNames': 'Аня|Макс|Соня|Лёва|Маша|Тёма',
  'quiz.ok': 'Понятно',
  'quiz.correct': 'Верно!',
  'quiz.wrong': 'Неверно!',
  'quiz.topTitle': 'Миллион монет!',
  'quiz.topText': 'Ты ответил на все 15 вопросов. Блестяще!',
  'quiz.walkTitle': 'Ты забрал выигрыш',
  'quiz.walkText': 'Твой выигрыш — {n} монет.',
  'quiz.lostTitle': 'Игра окончена',
  'quiz.lostText': 'Правильный ответ — {a}. Твой выигрыш — {n} монет.',
  'quiz.again': 'Играть снова',
  'quiz.bestWin': 'Лучший выигрыш: {n}',
  'quiz.safe': 'несгораемая',
  'quiz.loading': 'Загружаем вопросы…',
  'quiz.noSupport': 'Это устройство не может распаковать вопросы. Обновите Obsidian или систему.',
});
Object.assign(I18N.uk, {
  'quiz.name': 'Велика вікторина',
  'quiz.desc': '15 запитань від простих до складних, драбина виграшів до мільйона монет і три підказки.',
  'quiz.hint': '1–4 або A–D — відповідь · Esc — до списку ігор',
  'quiz.question': 'Запитання {n} з 15',
  'quiz.fifty': '50:50',
  'quiz.audience': 'Допомога залу',
  'quiz.friend': 'Дзвінок другові',
  'quiz.walk': 'Забрати {n}',
  'quiz.audienceTitle': 'Зал голосує',
  'quiz.friendSays': '{name}: «Думаю, це {a}. Впевнений на {p}%.»',
  'quiz.friendNames': 'Аня|Макс|Соля|Лев|Марта|Тарас',
  'quiz.ok': 'Зрозуміло',
  'quiz.correct': 'Правильно!',
  'quiz.wrong': 'Неправильно!',
  'quiz.topTitle': 'Мільйон монет!',
  'quiz.topText': 'Ти відповів на всі 15 запитань. Блискуче!',
  'quiz.walkTitle': 'Ти забрав виграш',
  'quiz.walkText': 'Твій виграш — {n} монет.',
  'quiz.lostTitle': 'Гру завершено',
  'quiz.lostText': 'Правильна відповідь — {a}. Твій виграш — {n} монет.',
  'quiz.again': 'Грати знову',
  'quiz.bestWin': 'Найкращий виграш: {n}',
  'quiz.safe': 'неспалима',
  'quiz.loading': 'Завантажуємо запитання…',
  'quiz.noSupport': 'Цей пристрій не може розпакувати запитання. Оновіть Obsidian або систему.',
});
Object.assign(I18N.de, {
  'quiz.name': 'Das große Quiz',
  'quiz.desc': '15 Fragen von leicht bis schwer, eine Gewinnleiter bis zu einer Million Münzen und drei Joker.',
  'quiz.hint': '1–4 oder A–D — antworten · Esc — zur Spieleliste',
  'quiz.question': 'Frage {n} von 15',
  'quiz.fifty': '50:50',
  'quiz.audience': 'Publikum fragen',
  'quiz.friend': 'Freund anrufen',
  'quiz.walk': '{n} mitnehmen',
  'quiz.audienceTitle': 'Das Publikum stimmt ab',
  'quiz.friendSays': '{name}: „Ich glaube, es ist {a}. Ich bin mir zu {p} % sicher.“',
  'quiz.friendNames': 'Anna|Max|Lena|Paul|Mia|Jonas',
  'quiz.ok': 'OK',
  'quiz.correct': 'Richtig!',
  'quiz.wrong': 'Falsch!',
  'quiz.topTitle': 'Eine Million Münzen!',
  'quiz.topText': 'Du hast alle 15 Fragen beantwortet. Großartig!',
  'quiz.walkTitle': 'Du nimmst den Gewinn mit',
  'quiz.walkText': 'Du gehst mit {n} Münzen nach Hause.',
  'quiz.lostTitle': 'Spiel vorbei',
  'quiz.lostText': 'Richtig wäre {a} gewesen. Du gehst mit {n} Münzen nach Hause.',
  'quiz.again': 'Nochmal spielen',
  'quiz.bestWin': 'Bester Gewinn: {n}',
  'quiz.safe': 'sicher',
  'quiz.loading': 'Fragen werden geladen…',
  'quiz.noSupport': 'Dieses Gerät kann die Fragen nicht entpacken. Aktualisiere Obsidian oder das System.',
});
Object.assign(I18N.fr, {
  'quiz.name': 'Le grand quiz',
  'quiz.desc': '15 questions de plus en plus difficiles, une échelle de gains jusqu’à un million de pièces et trois jokers.',
  'quiz.hint': '1–4 ou A–D — répondre · Échap — liste des jeux',
  'quiz.question': 'Question {n} sur 15',
  'quiz.fifty': '50:50',
  'quiz.audience': 'Avis du public',
  'quiz.friend': 'Appel à un ami',
  'quiz.walk': 'Prendre {n}',
  'quiz.audienceTitle': 'Le public vote',
  'quiz.friendSays': '{name} : « Je pense que c’est {a}. J’en suis sûr à {p} %. »',
  'quiz.friendNames': 'Léa|Hugo|Chloé|Louis|Emma|Jules',
  'quiz.ok': 'D’accord',
  'quiz.correct': 'Bonne réponse !',
  'quiz.wrong': 'Mauvaise réponse !',
  'quiz.topTitle': 'Un million de pièces !',
  'quiz.topText': 'Tu as répondu aux 15 questions. Bravo !',
  'quiz.walkTitle': 'Tu prends tes gains',
  'quiz.walkText': 'Tu repars avec {n} pièces.',
  'quiz.lostTitle': 'Partie terminée',
  'quiz.lostText': 'La bonne réponse était {a}. Tu repars avec {n} pièces.',
  'quiz.again': 'Rejouer',
  'quiz.bestWin': 'Meilleur gain : {n}',
  'quiz.safe': 'palier',
  'quiz.loading': 'Chargement des questions…',
  'quiz.noSupport': 'Cet appareil ne peut pas décompresser les questions. Mettez à jour Obsidian ou le système.',
});
Object.assign(I18N.es, {
  'quiz.name': 'El gran concurso',
  'quiz.desc': '15 preguntas de fáciles a difíciles, una escalera de premios hasta un millón de monedas y tres comodines.',
  'quiz.hint': '1–4 o A–D — responder · Esc — lista de juegos',
  'quiz.question': 'Pregunta {n} de 15',
  'quiz.fifty': '50:50',
  'quiz.audience': 'Preguntar al público',
  'quiz.friend': 'Llamar a un amigo',
  'quiz.walk': 'Llevarse {n}',
  'quiz.audienceTitle': 'El público vota',
  'quiz.friendSays': '{name}: «Creo que es {a}. Estoy seguro al {p} %.»',
  'quiz.friendNames': 'Lucía|Pablo|Sofía|Mateo|Elena|Diego',
  'quiz.ok': 'Vale',
  'quiz.correct': '¡Correcto!',
  'quiz.wrong': '¡Incorrecto!',
  'quiz.topTitle': '¡Un millón de monedas!',
  'quiz.topText': 'Has respondido las 15 preguntas. ¡Brillante!',
  'quiz.walkTitle': 'Te llevas el premio',
  'quiz.walkText': 'Te vas con {n} monedas.',
  'quiz.lostTitle': 'Fin del juego',
  'quiz.lostText': 'La respuesta correcta era {a}. Te vas con {n} monedas.',
  'quiz.again': 'Jugar otra vez',
  'quiz.bestWin': 'Mejor premio: {n}',
  'quiz.safe': 'asegurado',
  'quiz.loading': 'Cargando las preguntas…',
  'quiz.noSupport': 'Este dispositivo no puede descomprimir las preguntas. Actualiza Obsidian o el sistema.',
});

const QUIZ_PRIZES = [100, 250, 500, 1000, 2500, 5000, 10000, 20000, 40000, 75000, 125000, 200000, 350000, 600000, 1000000];
const QUIZ_SAFE = [4, 9]; // indexes of the guaranteed steps

// About 1000 questions ship gzipped (QUIZ_PACK at the end of the file, written by dev/quiz/build.py).
// Row: [difficulty 1-3, en, ru, uk, de, fr, es, [right, wrong, wrong, wrong]];
// an answer is one string (the same in every language) or six strings, one per language.
const QUIZ_LANGS = ['en', 'ru', 'uk', 'de', 'fr', 'es'];
let quizRows = null;
let quizLoading = null;

function loadQuiz() {
  if (quizRows) return Promise.resolve(quizRows);
  if (!quizLoading) {
    quizLoading = (async () => {
      const bin = Uint8Array.from(atob(QUIZ_PACK), (ch) => ch.charCodeAt(0));
      const stream = new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'));
      quizRows = JSON.parse(await new Response(stream).text());
      return quizRows;
    })();
    quizLoading.catch(() => (quizLoading = null));
  }
  return quizLoading;
}

class QuizGame {
  constructor(host, ctx) {
    this.ctx = ctx;
    this.best = ctx.best || 0;
    this.wrap = el('div', 'mg-stage mg5-stage', host);
    this.wrap.tabIndex = 0;
    this.onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        this.ctx.onExit();
        return;
      }
      if (!this.questions) return;
      const idx = '1234'.indexOf(e.key) >= 0 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase());
      if (idx >= 0 && e.key.length === 1) {
        e.preventDefault();
        this.answer(idx);
      } else if (e.key === 'Enter') {
        const b = this.wrap.querySelector('.mg5-modal button, .mg5-end button');
        if (b) {
          e.preventDefault();
          b.click();
        }
      }
    };
    this.wrap.addEventListener('keydown', this.onKey);
    this.timers = [];
    el('div', 'mg5-loading mg6-loading', this.wrap, t('quiz.loading'));
    loadQuiz().then(
      (rows) => {
        if (this.dead) return;
        this.rows = rows;
        this.start();
      },
      () => {
        if (this.dead) return;
        this.wrap.replaceChildren();
        el('div', 'mg5-loading mg6-loading', this.wrap, t('quiz.noSupport'));
      }
    );
    setTimeout(() => this.wrap.focus({ preventScroll: true }), 0);
  }

  destroy() {
    this.dead = true;
    this.timers.forEach(clearTimeout);
    this.wrap.remove();
  }

  later(ms, fn) {
    this.timers.push(setTimeout(fn, ms));
  }

  /** Shown question indexes per difficulty, kept until every question of that level has been shown. */
  seenState() {
    const st = this.ctx.loadState();
    if (st && st.n === this.rows.length && st.seen) return st;
    return { n: this.rows.length, seen: { 1: [], 2: [], 3: [] } };
  }

  pick() {
    const li = Math.max(0, QUIZ_LANGS.indexOf(LANG));
    const st = this.seenState();
    const ids = [];
    for (const d of [1, 2, 3]) {
      const all = [];
      this.rows.forEach((r, i) => r[0] === d && all.push(i));
      const seen = new Set(st.seen[d] || []);
      let take = shuffled(all.filter((i) => !seen.has(i))).slice(0, 5);
      if (take.length < 5) {
        // every question of this level has been shown: start its round again
        st.seen[d] = [];
        take = take.concat(shuffled(all.filter((i) => !take.includes(i))).slice(0, 5 - take.length));
      }
      ids.push(...take);
    }
    this.ctx.saveState(st);
    const text = (a) => (typeof a === 'string' ? a : a[li]);
    return ids.map((i) => {
      const r = this.rows[i];
      const opts = shuffled(r[7].map((a, k) => ({ text: text(a), right: k === 0 })));
      return { i, d: r[0], text: r[1 + li], opts };
    });
  }

  remember(q) {
    const st = this.seenState();
    const list = st.seen[q.d] || (st.seen[q.d] = []);
    if (list.includes(q.i)) return;
    list.push(q.i);
    this.ctx.saveState(st);
  }

  start() {
    this.timers.forEach(clearTimeout);
    this.timers = [];
    this.questions = this.pick();
    this.step = 0;
    this.used = { fifty: false, audience: false, friend: false };
    this.hidden = new Set();
    this.locked = false;
    this.render();
  }

  won() {
    return this.step > 0 ? QUIZ_PRIZES[this.step - 1] : 0;
  }

  safeWin() {
    let v = 0;
    for (const i of QUIZ_SAFE) if (this.step > i) v = QUIZ_PRIZES[i];
    return v;
  }

  render() {
    const q = this.questions[this.step];
    this.remember(q);
    this.wrap.replaceChildren();
    const stage = el('div', 'mg5-main', this.wrap);

    const life = el('div', 'mg5-lifelines', stage);
    const lifeBtn = (key, icon, label, fn) => {
      const b = el('button', 'mg5-life', life);
      if (icon) setIcon(b, icon);
      else b.textContent = label;
      b.setAttribute('aria-label', label);
      b.title = label;
      if (this.used[key]) {
        b.disabled = true;
        b.classList.add('is-used');
      }
      b.addEventListener('click', fn);
    };
    lifeBtn('fifty', null, t('quiz.fifty'), () => this.fifty());
    lifeBtn('audience', 'users', t('quiz.audience'), () => this.audience());
    lifeBtn('friend', 'phone', t('quiz.friend'), () => this.friend());
    const walk = el('button', 'mg5-walk', life, t('quiz.walk', { n: nf(this.won()) }));
    walk.disabled = this.step === 0;
    walk.addEventListener('click', () => this.finish('walk'));

    el('div', 'mg5-step', stage, t('quiz.question', { n: this.step + 1 }) + ' · ' + nf(QUIZ_PRIZES[this.step]));
    const qBox = el('div', 'mg5-question', stage);
    el('div', 'mg5-question-text', qBox, q.text);

    const grid = el('div', 'mg5-answers', stage);
    this.answerEls = q.opts.map((o, i) => {
      const b = el('button', 'mg5-answer', grid);
      el('span', 'mg5-letter', b, 'ABCD'[i] + ':');
      el('span', 'mg5-answer-text', b, o.text);
      if (this.hidden.has(i)) {
        b.classList.add('is-hidden');
        b.disabled = true;
      }
      b.addEventListener('click', () => this.answer(i));
      return b;
    });

    const ladder = el('div', 'mg5-ladder', this.wrap);
    for (let i = QUIZ_PRIZES.length - 1; i >= 0; i--) {
      const row = el('div', 'mg5-rung', ladder);
      if (i === this.step) row.classList.add('is-current');
      if (i < this.step) row.classList.add('is-done');
      if (QUIZ_SAFE.includes(i)) row.classList.add('is-safe');
      el('span', 'mg5-rung-n', row, String(i + 1));
      el('span', 'mg5-rung-v', row, nf(QUIZ_PRIZES[i]));
    }
  }

  answer(i) {
    if (this.locked || this.hidden.has(i) || this.wrap.querySelector('.mg5-modal')) return;
    const q = this.questions[this.step];
    if (!q) return;
    this.locked = true;
    const b = this.answerEls[i];
    b.classList.add('is-picked');
    this.answerEls.forEach((x) => (x.disabled = true));
    this.later(1300, () => {
      const right = q.opts.findIndex((o) => o.right);
      this.answerEls[right].classList.add('is-right');
      if (i === right) {
        this.toast(t('quiz.correct'), 'is-good');
        this.later(1400, () => {
          this.step++;
          this.hidden = new Set();
          this.locked = false;
          if (this.step === QUIZ_PRIZES.length) this.finish('top');
          else this.render();
        });
      } else {
        b.classList.add('is-wrong');
        this.toast(t('quiz.wrong'), 'is-bad');
        this.later(1800, () => this.finish('lost', q.opts[right].text));
      }
    });
  }

  toast(text, cls) {
    const e = el('div', 'mg5-toast ' + cls, this.wrap.querySelector('.mg5-main'), text);
    this.later(1300, () => e.remove());
  }

  /* ----- lifelines ----- */

  fifty() {
    if (this.used.fifty || this.locked) return;
    this.used.fifty = true;
    const q = this.questions[this.step];
    const wrong = q.opts.map((o, i) => (o.right ? -1 : i)).filter((i) => i >= 0).sort(() => Math.random() - 0.5);
    this.hidden = new Set(wrong.slice(0, 2));
    this.render();
  }

  audience() {
    if (this.used.audience || this.locked) return;
    this.used.audience = true;
    const q = this.questions[this.step];
    const live = q.opts.map((_, i) => i).filter((i) => !this.hidden.has(i));
    const right = q.opts.findIndex((o) => o.right);
    const base = { 1: 62, 2: 48, 3: 36 }[q.d];
    const votes = {};
    let left = 100 - Math.min(90, base + Math.floor(Math.random() * 20));
    votes[right] = 100 - left;
    const others = live.filter((i) => i !== right);
    others.forEach((i, k) => {
      const share = k === others.length - 1 ? left : Math.floor(Math.random() * (left + 1));
      votes[i] = share;
      left -= share;
    });
    this.render();
    const m = this.modal(t('quiz.audienceTitle'));
    const chart = el('div', 'mg5-chart', m);
    q.opts.forEach((_, i) => {
      const col = el('div', 'mg5-bar', chart);
      const v = votes[i] || 0;
      el('div', 'mg5-bar-v', col, v + '%');
      const track = el('div', 'mg5-bar-track', col);
      const fill = el('div', 'mg5-bar-fill', track);
      this.later(50, () => (fill.style.height = v + '%'));
      el('div', 'mg5-bar-l', col, 'ABCD'[i]);
    });
  }

  friend() {
    if (this.used.friend || this.locked) return;
    this.used.friend = true;
    const q = this.questions[this.step];
    const live = q.opts.map((_, i) => i).filter((i) => !this.hidden.has(i));
    const right = q.opts.findIndex((o) => o.right);
    const knows = Math.random() < { 1: 0.92, 2: 0.75, 3: 0.55 }[q.d];
    const pickI = knows ? right : live.filter((i) => i !== right)[Math.floor(Math.random() * (live.length - 1))];
    const sure = knows ? 70 + Math.floor(Math.random() * 30) : 30 + Math.floor(Math.random() * 30);
    const names = t('quiz.friendNames').split('|');
    const name = names[Math.floor(Math.random() * names.length)];
    this.render();
    const m = this.modal(t('quiz.friend'));
    const line = el('div', 'mg5-friend', m);
    setIcon(el('span', 'mg5-friend-icon', line), 'phone-call');
    el('span', null, line, t('quiz.friendSays', { name, a: 'ABCD'[pickI] + ': ' + q.opts[pickI].text, p: sure }));
  }

  modal(title) {
    const back = el('div', 'mg5-modal-back', this.wrap);
    const m = el('div', 'mg5-modal', back);
    el('div', 'mg5-modal-title', m, title);
    const body = el('div', 'mg5-modal-body', m);
    const ok = el('button', 'mod-cta', m, t('quiz.ok'));
    ok.addEventListener('click', () => {
      back.remove();
      this.wrap.focus({ preventScroll: true });
    });
    return body;
  }

  /* ----- end ----- */

  finish(kind, rightText) {
    const amount = kind === 'top' ? QUIZ_PRIZES[QUIZ_PRIZES.length - 1] : kind === 'walk' ? this.won() : this.safeWin();
    if (amount > this.best) {
      this.best = amount;
      this.ctx.saveBest(amount);
    }
    this.locked = true;
    const back = el('div', 'mg5-modal-back', this.wrap);
    const box = el('div', 'mg5-modal mg5-end' + (kind === 'top' ? ' is-top' : ''), back);
    const title = kind === 'top' ? t('quiz.topTitle') : kind === 'walk' ? t('quiz.walkTitle') : t('quiz.lostTitle');
    el('div', 'mg5-modal-title', box, title);
    el('div', 'mg5-coins', box, nf(amount));
    const text = kind === 'top' ? t('quiz.topText') : kind === 'walk' ? t('quiz.walkText', { n: nf(amount) }) : t('quiz.lostText', { a: rightText, n: nf(amount) });
    el('div', 'mg5-modal-body', box, text);
    const again = el('button', 'mod-cta', box, t('quiz.again'));
    again.addEventListener('click', () => {
      this.start();
      this.wrap.focus({ preventScroll: true });
    });
  }
}

const FLAG_I18N = {
  en: {
    'flags.name': 'World Flags',
    'flags.desc': 'Guess the flags of 195 countries: a flag of the day to share, a marathon against the clock and continents to learn.',
    'flags.hint': '1–4 — answer · Esc — back',
    'flags.loading': 'Unfolding the flags…',
    'flags.noSupport': 'This device can’t unpack the flags. Update Obsidian or the system.',
    'flags.streak': 'Daily streak: {n}',
    'flags.record': 'Marathon best: {n}',
    'flags.daily': 'Flag of the day',
    'flags.dailyDesc': '10 flags, the same for everyone today. Compare results with friends!',
    'flags.dailyNew': 'New flags are waiting',
    'flags.dailyResult': 'Today: {n} of {m}',
    'flags.marathon': 'Marathon',
    'flags.marathonDesc': '3 lives and a timer. The longer you last, the more alike the flags get.',
    'flags.learn': 'Continents',
    'flags.learnDesc': 'Go through every flag of a continent and earn stars.',
    'flags.starsOf': 'Stars: {n} of {m}',
    'flags.count': '{n} flags',
    'flags.modes': 'Modes',
    'flags.whichCountry': 'Which country’s flag is this?',
    'flags.whichFlag': 'Find the flag of',
    'flags.right': 'Right!',
    'flags.wrongIs': 'It’s {c}.',
    'flags.timeUp': 'Time’s up!',
    'flags.tomorrow': 'New flags tomorrow.',
    'flags.share': 'Copy result',
    'flags.copied': 'Copied — send it to a friend!',
    'flags.marathonOver': 'Marathon over',
    'flags.newRecord': 'New record!',
    'flags.marathonStats': 'Flags guessed: {n} · best streak: {s}',
    'flags.again': 'Play again',
    'flags.learnResult': 'Right: {n} of {m}',
    'flags.toLearn': 'Worth remembering:',
    'flags.cont.europe': 'Europe', 'flags.cont.asia': 'Asia', 'flags.cont.africa': 'Africa',
    'flags.cont.namerica': 'North America', 'flags.cont.samerica': 'South America', 'flags.cont.oceania': 'Oceania',
  },
  ru: {
    'flags.name': 'Флаги мира',
    'flags.desc': 'Угадывай флаги 195 стран: флаг дня, которым можно поделиться, марафон на время и континенты для изучения.',
    'flags.hint': '1–4 — ответ · Esc — назад',
    'flags.loading': 'Разворачиваем флаги…',
    'flags.noSupport': 'Это устройство не может распаковать флаги. Обнови Obsidian или систему.',
    'flags.streak': 'Дней подряд: {n}',
    'flags.record': 'Рекорд марафона: {n}',
    'flags.daily': 'Флаг дня',
    'flags.dailyDesc': '10 флагов, сегодня у всех одинаковые. Сравни результат с друзьями!',
    'flags.dailyNew': 'Новые флаги ждут',
    'flags.dailyResult': 'Сегодня: {n} из {m}',
    'flags.marathon': 'Марафон',
    'flags.marathonDesc': '3 жизни и таймер. Чем дольше держишься, тем похожее флаги.',
    'flags.learn': 'Континенты',
    'flags.learnDesc': 'Пройди все флаги континента и собери звёзды.',
    'flags.starsOf': 'Звёзд: {n} из {m}',
    'flags.count': 'Флагов: {n}',
    'flags.modes': 'Режимы',
    'flags.whichCountry': 'Чей это флаг?',
    'flags.whichFlag': 'Найди флаг страны',
    'flags.right': 'Верно!',
    'flags.wrongIs': 'Это {c}.',
    'flags.timeUp': 'Время вышло!',
    'flags.tomorrow': 'Новые флаги — завтра.',
    'flags.share': 'Скопировать результат',
    'flags.copied': 'Скопировано — отправь другу!',
    'flags.marathonOver': 'Марафон окончен',
    'flags.newRecord': 'Новый рекорд!',
    'flags.marathonStats': 'Угадано флагов: {n} · лучшая серия: {s}',
    'flags.again': 'Ещё раз',
    'flags.learnResult': 'Верно: {n} из {m}',
    'flags.toLearn': 'Стоит запомнить:',
    'flags.cont.europe': 'Европа', 'flags.cont.asia': 'Азия', 'flags.cont.africa': 'Африка',
    'flags.cont.namerica': 'Северная Америка', 'flags.cont.samerica': 'Южная Америка', 'flags.cont.oceania': 'Океания',
  },
  uk: {
    'flags.name': 'Прапори світу',
    'flags.desc': 'Вгадуй прапори 195 країн: прапор дня, яким можна поділитися, марафон на час і континенти для вивчення.',
    'flags.hint': '1–4 — відповідь · Esc — назад',
    'flags.loading': 'Розгортаємо прапори…',
    'flags.noSupport': 'Цей пристрій не може розпакувати прапори. Онови Obsidian або систему.',
    'flags.streak': 'Днів поспіль: {n}',
    'flags.record': 'Рекорд марафону: {n}',
    'flags.daily': 'Прапор дня',
    'flags.dailyDesc': '10 прапорів, сьогодні в усіх однакові. Порівняй результат із друзями!',
    'flags.dailyNew': 'Нові прапори чекають',
    'flags.dailyResult': 'Сьогодні: {n} з {m}',
    'flags.marathon': 'Марафон',
    'flags.marathonDesc': '3 життя й таймер. Що довше тримаєшся, то схожіші прапори.',
    'flags.learn': 'Континенти',
    'flags.learnDesc': 'Пройди всі прапори континенту й збери зірки.',
    'flags.starsOf': 'Зірок: {n} з {m}',
    'flags.count': 'Прапорів: {n}',
    'flags.modes': 'Режими',
    'flags.whichCountry': 'Чий це прапор?',
    'flags.whichFlag': 'Знайди прапор країни',
    'flags.right': 'Правильно!',
    'flags.wrongIs': 'Це {c}.',
    'flags.timeUp': 'Час вийшов!',
    'flags.tomorrow': 'Нові прапори — завтра.',
    'flags.share': 'Скопіювати результат',
    'flags.copied': 'Скопійовано — надішли другові!',
    'flags.marathonOver': 'Марафон завершено',
    'flags.newRecord': 'Новий рекорд!',
    'flags.marathonStats': 'Вгадано прапорів: {n} · найкраща серія: {s}',
    'flags.again': 'Ще раз',
    'flags.learnResult': 'Правильно: {n} з {m}',
    'flags.toLearn': 'Варто запам’ятати:',
    'flags.cont.europe': 'Європа', 'flags.cont.asia': 'Азія', 'flags.cont.africa': 'Африка',
    'flags.cont.namerica': 'Північна Америка', 'flags.cont.samerica': 'Південна Америка', 'flags.cont.oceania': 'Океанія',
  },
  de: {
    'flags.name': 'Flaggen der Welt',
    'flags.desc': 'Errate die Flaggen von 195 Ländern: eine Flagge des Tages zum Teilen, ein Marathon gegen die Uhr und Kontinente zum Lernen.',
    'flags.hint': '1–4 — antworten · Esc — zurück',
    'flags.loading': 'Flaggen werden entfaltet…',
    'flags.noSupport': 'Dieses Gerät kann die Flaggen nicht entpacken. Aktualisiere Obsidian oder das System.',
    'flags.streak': 'Tage in Folge: {n}',
    'flags.record': 'Marathon-Rekord: {n}',
    'flags.daily': 'Flagge des Tages',
    'flags.dailyDesc': '10 Flaggen, heute für alle gleich. Vergleiche dein Ergebnis mit Freunden!',
    'flags.dailyNew': 'Neue Flaggen warten',
    'flags.dailyResult': 'Heute: {n} von {m}',
    'flags.marathon': 'Marathon',
    'flags.marathonDesc': '3 Leben und ein Timer. Je länger du durchhältst, desto ähnlicher die Flaggen.',
    'flags.learn': 'Kontinente',
    'flags.learnDesc': 'Geh alle Flaggen eines Kontinents durch und sammle Sterne.',
    'flags.starsOf': 'Sterne: {n} von {m}',
    'flags.count': '{n} Flaggen',
    'flags.modes': 'Modi',
    'flags.whichCountry': 'Zu welchem Land gehört diese Flagge?',
    'flags.whichFlag': 'Finde die Flagge von',
    'flags.right': 'Richtig!',
    'flags.wrongIs': 'Das ist {c}.',
    'flags.timeUp': 'Zeit abgelaufen!',
    'flags.tomorrow': 'Neue Flaggen gibt es morgen.',
    'flags.share': 'Ergebnis kopieren',
    'flags.copied': 'Kopiert — schick es einem Freund!',
    'flags.marathonOver': 'Marathon beendet',
    'flags.newRecord': 'Neuer Rekord!',
    'flags.marathonStats': 'Erratene Flaggen: {n} · beste Serie: {s}',
    'flags.again': 'Nochmal',
    'flags.learnResult': 'Richtig: {n} von {m}',
    'flags.toLearn': 'Zum Merken:',
    'flags.cont.europe': 'Europa', 'flags.cont.asia': 'Asien', 'flags.cont.africa': 'Afrika',
    'flags.cont.namerica': 'Nordamerika', 'flags.cont.samerica': 'Südamerika', 'flags.cont.oceania': 'Ozeanien',
  },
  fr: {
    'flags.name': 'Drapeaux du monde',
    'flags.desc': 'Devine les drapeaux de 195 pays : un drapeau du jour à partager, un marathon contre la montre et des continents à apprendre.',
    'flags.hint': '1–4 — répondre · Échap — retour',
    'flags.loading': 'On déplie les drapeaux…',
    'flags.noSupport': 'Cet appareil ne peut pas décompresser les drapeaux. Mets à jour Obsidian ou le système.',
    'flags.streak': 'Jours d’affilée : {n}',
    'flags.record': 'Record du marathon : {n}',
    'flags.daily': 'Drapeau du jour',
    'flags.dailyDesc': '10 drapeaux, les mêmes pour tout le monde aujourd’hui. Compare avec tes amis !',
    'flags.dailyNew': 'De nouveaux drapeaux t’attendent',
    'flags.dailyResult': 'Aujourd’hui : {n} sur {m}',
    'flags.marathon': 'Marathon',
    'flags.marathonDesc': '3 vies et un chrono. Plus tu tiens, plus les drapeaux se ressemblent.',
    'flags.learn': 'Continents',
    'flags.learnDesc': 'Parcours tous les drapeaux d’un continent et gagne des étoiles.',
    'flags.starsOf': 'Étoiles : {n} sur {m}',
    'flags.count': '{n} drapeaux',
    'flags.modes': 'Modes',
    'flags.whichCountry': 'À quel pays appartient ce drapeau ?',
    'flags.whichFlag': 'Trouve le drapeau de',
    'flags.right': 'Bravo !',
    'flags.wrongIs': 'C’est {c}.',
    'flags.timeUp': 'Temps écoulé !',
    'flags.tomorrow': 'De nouveaux drapeaux demain.',
    'flags.share': 'Copier le résultat',
    'flags.copied': 'Copié — envoie-le à un ami !',
    'flags.marathonOver': 'Fin du marathon',
    'flags.newRecord': 'Nouveau record !',
    'flags.marathonStats': 'Drapeaux trouvés : {n} · meilleure série : {s}',
    'flags.again': 'Rejouer',
    'flags.learnResult': 'Bonnes réponses : {n} sur {m}',
    'flags.toLearn': 'À retenir :',
    'flags.cont.europe': 'Europe', 'flags.cont.asia': 'Asie', 'flags.cont.africa': 'Afrique',
    'flags.cont.namerica': 'Amérique du Nord', 'flags.cont.samerica': 'Amérique du Sud', 'flags.cont.oceania': 'Océanie',
  },
  es: {
    'flags.name': 'Banderas del mundo',
    'flags.desc': 'Adivina las banderas de 195 países: una bandera del día para compartir, un maratón contrarreloj y continentes para aprender.',
    'flags.hint': '1–4 — responder · Esc — atrás',
    'flags.loading': 'Desplegando las banderas…',
    'flags.noSupport': 'Este dispositivo no puede descomprimir las banderas. Actualiza Obsidian o el sistema.',
    'flags.streak': 'Días seguidos: {n}',
    'flags.record': 'Récord del maratón: {n}',
    'flags.daily': 'Bandera del día',
    'flags.dailyDesc': '10 banderas, hoy las mismas para todos. ¡Compara tu resultado con amigos!',
    'flags.dailyNew': 'Te esperan banderas nuevas',
    'flags.dailyResult': 'Hoy: {n} de {m}',
    'flags.marathon': 'Maratón',
    'flags.marathonDesc': '3 vidas y un cronómetro. Cuanto más aguantas, más se parecen las banderas.',
    'flags.learn': 'Continentes',
    'flags.learnDesc': 'Recorre todas las banderas de un continente y gana estrellas.',
    'flags.starsOf': 'Estrellas: {n} de {m}',
    'flags.count': '{n} banderas',
    'flags.modes': 'Modos',
    'flags.whichCountry': '¿De qué país es esta bandera?',
    'flags.whichFlag': 'Encuentra la bandera de',
    'flags.right': '¡Correcto!',
    'flags.wrongIs': 'Es {c}.',
    'flags.timeUp': '¡Se acabó el tiempo!',
    'flags.tomorrow': 'Mañana habrá banderas nuevas.',
    'flags.share': 'Copiar resultado',
    'flags.copied': '¡Copiado! Envíaselo a un amigo.',
    'flags.marathonOver': 'Fin del maratón',
    'flags.newRecord': '¡Nuevo récord!',
    'flags.marathonStats': 'Banderas acertadas: {n} · mejor racha: {s}',
    'flags.again': 'Otra vez',
    'flags.learnResult': 'Aciertos: {n} de {m}',
    'flags.toLearn': 'Para recordar:',
    'flags.cont.europe': 'Europa', 'flags.cont.asia': 'Asia', 'flags.cont.africa': 'África',
    'flags.cont.namerica': 'América del Norte', 'flags.cont.samerica': 'América del Sur', 'flags.cont.oceania': 'Oceanía',
  },
};
for (const l in FLAG_I18N) Object.assign(I18N[l], FLAG_I18N[l]);


/* ---------- game: world flags ---------- */

const FLAG_CONT_KEYS = ['europe', 'asia', 'africa', 'namerica', 'samerica', 'oceania'];
// Well-known flags come first in the marathon and the flag of the day; the rest are "hard".
const FLAG_EASY = 'us gb fr de it es ru cn jp br ca au in mx ar kr ua pl se no fi dk ch gr pt nl be ie tr il eg za sa jm cu nz at cz hr ng ke kz va'.split(' ');
const FLAG_MEDIUM = 'hu ro bg rs sk si ee lv lt is lu mc mt cy al ba me mk md ge am az uz ir iq sy lb jo ae qa kw pk bd vn th ph id my sg np lk mn kp ma dz tn ly et gh sn cm cl co pe ve uy py bo ec cr pa do ht kh la mm af by ad sm li'.split(' ');

const COUNTRY_FIX = {
  cd: { en: 'DR Congo', ru: 'ДР Конго', uk: 'ДР Конго', de: 'Demokratische Republik Kongo', fr: 'RD Congo', es: 'RD del Congo' },
  cg: { en: 'Republic of the Congo', ru: 'Республика Конго', uk: 'Республіка Конго', de: 'Republik Kongo', fr: 'République du Congo', es: 'República del Congo' },
  ps: { en: 'Palestine', ru: 'Палестина', uk: 'Палестина', de: 'Palästina', fr: 'Palestine', es: 'Palestina' },
};

let FLAG_SVGS = null;
let flagLoading = null;
const flagUrls = {};
let flagMeta = null;

/** Flags ship gzipped (see FLAG_PACK at the end of the file); the browser unpacks them once. */
function loadFlags() {
  if (FLAG_SVGS) return Promise.resolve(FLAG_SVGS);
  if (!flagLoading) {
    flagLoading = (async () => {
      const bin = Uint8Array.from(atob(FLAG_PACK), (ch) => ch.charCodeAt(0));
      const stream = new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'));
      FLAG_SVGS = JSON.parse(await new Response(stream).text());
      return FLAG_SVGS;
    })();
    flagLoading.catch(() => (flagLoading = null));
  }
  return flagLoading;
}

function flagUrl(code) {
  return flagUrls[code] || (flagUrls[code] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(FLAG_SVGS[code]));
}

function flagData() {
  if (flagMeta) return flagMeta;
  const cont = {};
  const byCont = {};
  for (const k of FLAG_CONT_KEYS) {
    byCont[k] = FLAG_CONTINENTS[k].split(' ');
    for (const c of byCont[k]) cont[c] = k;
  }
  const like = {};
  for (const s of FLAG_LOOKALIKES.split(' ')) {
    const list = [];
    for (let i = 2; i < s.length; i += 2) list.push(s.slice(i, i + 2));
    like[s.slice(0, 2)] = list;
  }
  const all = Object.keys(cont);
  const known = new Set([...FLAG_EASY, ...FLAG_MEDIUM]);
  flagMeta = { cont, byCont, like, all, hard: all.filter((c) => !known.has(c)) };
  return flagMeta;
}

const countryNames = {};
function countryName(code) {
  const key = LANG + code;
  if (countryNames[key]) return countryNames[key];
  let n = COUNTRY_FIX[code] && (COUNTRY_FIX[code][LANG] || COUNTRY_FIX[code].en);
  if (!n) {
    try {
      n = new Intl.DisplayNames([LOCALES[LANG] || 'en-US'], { type: 'region' }).of(code.toUpperCase());
    } catch (e) {
      n = code.toUpperCase();
    }
    n = n.replace(/\s*\(.*\)\s*$/, '');
  }
  return (countryNames[key] = n);
}

function rng32(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function shuffled(arr, rnd = Math.random) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function dayKey(offset = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

function fmtClock(sec) {
  sec = Math.round(sec);
  return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
}

/** One question: the right flag plus three others, `similar` of them look-alikes. */
function flagQuestion(code, similar, pool, rnd, reverse) {
  const meta = flagData();
  const opts = new Set([code]);
  for (const c of shuffled(meta.like[code] || [], rnd)) {
    if (opts.size > similar) break;
    opts.add(c);
  }
  for (const c of shuffled(pool, rnd)) {
    if (opts.size >= 4) break;
    opts.add(c);
  }
  for (const c of shuffled(meta.all, rnd)) {
    if (opts.size >= 4) break;
    opts.add(c);
  }
  return { code, reverse, opts: shuffled([...opts], rnd) };
}

const FLAG_DAILY_SIZE = 10;
const FLAG_LIVES = 3;

class FlagsGame {
  constructor(host, ctx) {
    this.ctx = ctx;
    this.best = ctx.best || 0;
    this.state = Object.assign({ daily: null, learn: {} }, ctx.loadState() || {});
    this.timers = [];
    this.wrap = el('div', 'mg-stage mg6-stage', host);
    this.wrap.tabIndex = 0;
    this.onKey = (e) => this.key(e);
    this.wrap.addEventListener('keydown', this.onKey);
    el('div', 'mg6-loading', this.wrap, t('flags.loading'));
    loadFlags().then(
      () => !this.dead && this.menu(),
      () => {
        if (this.dead) return;
        this.wrap.replaceChildren();
        el('div', 'mg6-loading', this.wrap, t('flags.noSupport'));
      }
    );
    setTimeout(() => this.wrap.focus({ preventScroll: true }), 0);
  }

  destroy() {
    this.dead = true;
    this.clearTimers();
    this.wrap.remove();
  }

  clearTimers() {
    this.timers.forEach(clearTimeout);
    this.timers = [];
  }

  later(ms, fn) {
    this.timers.push(setTimeout(fn, ms));
  }

  save() {
    this.ctx.saveState(this.state);
  }

  key(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      if (this.screen === 'menu' || !this.screen) this.ctx.onExit();
      else this.menu();
      return;
    }
    if (this.screen === 'play' && '1234'.includes(e.key) && e.key.length === 1) {
      e.preventDefault();
      this.pick(Number(e.key) - 1);
    } else if (e.key === 'Enter' && this.screen === 'end') {
      const b = this.wrap.querySelector('.mg6-end .mod-cta');
      if (b) {
        e.preventDefault();
        b.click();
      }
    }
  }

  clear(screen) {
    this.clearTimers();
    this.screen = screen;
    this.wrap.replaceChildren();
    this.wrap.focus({ preventScroll: true });
  }

  /* ----- menu ----- */

  dailyDone() {
    const d = this.state.daily;
    return d && d.date === dayKey() ? d : null;
  }

  streak() {
    const d = this.state.daily;
    return d && (d.date === dayKey() || d.date === dayKey(-1)) ? d.streak : 0;
  }

  menu() {
    this.clear('menu');
    const box = el('div', 'mg6-menu', this.wrap);
    const chips = el('div', 'mg6-chips', box);
    const chip = (icon, text) => {
      const c = el('div', 'mg6-chip', chips);
      setIcon(el('span', 'mg6-chip-icon', c), icon);
      el('span', null, c, text);
    };
    chip('flame', t('flags.streak', { n: this.streak() }));
    chip('trophy', t('flags.record', { n: nf(this.best) }));

    const card = (cls, icon, title, desc, extra, fn) => {
      const b = el('button', 'mg6-mode ' + cls, box);
      setIcon(el('span', 'mg6-mode-icon', b), icon);
      const tx = el('span', 'mg6-mode-text', b);
      el('span', 'mg6-mode-title', tx, title);
      el('span', 'mg6-mode-desc', tx, desc);
      if (extra) el('span', 'mg6-mode-extra', tx, extra);
      b.addEventListener('click', fn);
    };
    const done = this.dailyDone();
    card(
      'is-daily',
      'calendar-check',
      t('flags.daily'),
      t('flags.dailyDesc'),
      done ? t('flags.dailyResult', { n: [...done.res].filter((x) => x === '1').length, m: FLAG_DAILY_SIZE }) : t('flags.dailyNew'),
      () => (this.dailyDone() ? this.endDaily() : this.startDaily())
    );
    card('is-marathon', 'timer', t('flags.marathon'), t('flags.marathonDesc'), null, () => this.startMarathon());
    const stars = FLAG_CONT_KEYS.reduce((s, k) => s + (this.state.learn[k] || 0), 0);
    card('is-learn', 'globe-2', t('flags.learn'), t('flags.learnDesc'), t('flags.starsOf', { n: stars, m: FLAG_CONT_KEYS.length * 3 }), () =>
      this.continents()
    );
  }

  continents() {
    this.clear('pick');
    const meta = flagData();
    const top = el('div', 'mg6-top', this.wrap);
    this.backButton(top);
    el('div', 'mg6-top-title', top, t('flags.learn'));
    const grid = el('div', 'mg6-conts', this.wrap);
    for (const k of FLAG_CONT_KEYS) {
      const b = el('button', 'mg6-cont is-' + k, grid);
      const flags = el('span', 'mg6-cont-flags', b);
      for (const c of shuffled(meta.byCont[k]).slice(0, 3)) {
        const img = el('img', 'mg6-mini', flags);
        img.src = flagUrl(c);
        img.alt = '';
      }
      el('span', 'mg6-cont-name', b, t('flags.cont.' + k));
      el('span', 'mg6-cont-count', b, t('flags.count', { n: meta.byCont[k].length }));
      const s = this.state.learn[k] || 0;
      el('span', 'mg6-cont-stars', b, '★'.repeat(s) + '☆'.repeat(3 - s));
      b.addEventListener('click', () => this.startLearn(k));
    }
  }

  backButton(parent) {
    const back = el('button', 'mg6-back', parent);
    setIcon(el('span', 'mg6-back-icon', back), 'chevron-left');
    el('span', null, back, t('flags.modes'));
    back.addEventListener('click', () => this.menu());
  }

  /* ----- modes ----- */

  startDaily() {
    const date = dayKey();
    const rnd = rng32(hashStr('flags-' + date));
    const meta = flagData();
    const pick = (list, n) => shuffled(list, rnd).slice(0, n);
    const codes = [...pick(FLAG_EASY, 3), ...pick(FLAG_MEDIUM, 4), ...pick(meta.hard, 3)];
    const queue = codes.map((c, i) => flagQuestion(c, i < 3 ? 0 : i < 7 ? 2 : 3, meta.all, rnd, rnd() < 0.3));
    this.play({ mode: 'daily', queue });
  }

  startMarathon() {
    this.play({ mode: 'marathon', used: new Set(), lives: FLAG_LIVES, score: 0, streakNow: 0, streakBest: 0 });
  }

  startLearn(cont) {
    const meta = flagData();
    const pool = meta.byCont[cont];
    const queue = shuffled(pool).map((c) => flagQuestion(c, 1, pool, Math.random, Math.random() < 0.3));
    this.play({ mode: 'learn', cont, queue, missed: [] });
  }

  marathonQuestion() {
    const g = this.run;
    const meta = flagData();
    const n = g.qi;
    let pool = n < 6 ? FLAG_EASY : n < 15 ? FLAG_EASY.concat(FLAG_MEDIUM) : meta.all;
    let fresh = pool.filter((c) => !g.used.has(c));
    if (!fresh.length) fresh = meta.all.filter((c) => !g.used.has(c));
    if (!fresh.length) {
      g.used.clear();
      fresh = meta.all;
    }
    const code = fresh[Math.floor(Math.random() * fresh.length)];
    g.used.add(code);
    return flagQuestion(code, n < 6 ? 0 : n < 15 ? 1 : 3, pool, Math.random, Math.random() < (n < 6 ? 0.15 : 0.35));
  }

  timeLimit() {
    const n = this.run.qi;
    return n < 20 ? 10000 : n < 35 ? 8000 : 6000;
  }

  /* ----- playing ----- */

  play(run) {
    this.clear('play');
    this.run = Object.assign({ qi: 0, results: [], started: performance.now() }, run);
    const top = el('div', 'mg6-top', this.wrap);
    this.backButton(top);
    this.hud = el('div', 'mg6-hud', top);
    this.timerTrack = el('div', 'mg6-timer', this.wrap);
    this.timerBar = el('div', 'mg6-timer-bar', this.timerTrack);
    this.timerTrack.style.visibility = run.mode === 'marathon' ? 'visible' : 'hidden';
    this.qArea = el('div', 'mg6-question', this.wrap);
    this.oArea = el('div', 'mg6-options', this.wrap);
    this.feedback = el('div', 'mg6-feedback', this.wrap);
    this.next();
  }

  next() {
    const g = this.run;
    const q = g.mode === 'marathon' ? this.marathonQuestion() : g.queue[g.qi];
    this.q = q;
    this.locked = false;
    this.renderHud();
    this.qArea.replaceChildren();
    this.oArea.replaceChildren();
    this.feedback.textContent = '';
    this.feedback.className = 'mg6-feedback';
    this.oArea.classList.toggle('is-flags', q.reverse);

    if (!q.reverse) {
      el('div', 'mg6-prompt', this.qArea, t('flags.whichCountry'));
      const img = el('img', 'mg6-flag', this.qArea);
      img.src = flagUrl(q.code);
      img.alt = '';
      img.draggable = false;
    } else {
      el('div', 'mg6-prompt', this.qArea, t('flags.whichFlag'));
      el('div', 'mg6-country', this.qArea, countryName(q.code));
    }

    this.optEls = q.opts.map((c, i) => {
      const b = el('button', 'mg6-opt', this.oArea);
      el('span', 'mg6-key', b, String(i + 1));
      if (q.reverse) {
        const img = el('img', 'mg6-opt-flag', b);
        img.src = flagUrl(c);
        img.alt = '';
        img.draggable = false;
      } else {
        el('span', 'mg6-opt-name', b, countryName(c));
      }
      b.addEventListener('click', () => this.pick(i));
      return b;
    });

    this.qStart = performance.now();
    if (g.mode === 'marathon') {
      const limit = this.timeLimit();
      const bar = this.timerBar;
      bar.style.transition = 'none';
      bar.style.width = '100%';
      bar.classList.remove('is-low');
      void bar.offsetWidth;
      bar.style.transition = 'width ' + limit + 'ms linear';
      bar.style.width = '0%';
      this.later(limit * 0.7, () => bar.classList.add('is-low'));
      this.later(limit, () => this.pick(-1));
    }
  }

  renderHud() {
    const g = this.run;
    const h = this.hud;
    h.replaceChildren();
    if (g.mode === 'daily') {
      const dots = el('div', 'mg6-dots', h);
      for (let i = 0; i < FLAG_DAILY_SIZE; i++) {
        const d = el('span', 'mg6-dot', dots);
        if (i < g.results.length) d.classList.add(g.results[i] ? 'is-good' : 'is-bad');
        else if (i === g.qi) d.classList.add('is-now');
      }
    } else if (g.mode === 'learn') {
      el('span', 'mg6-hud-item', h, t('flags.cont.' + g.cont));
      el('span', 'mg6-hud-item', h, g.qi + 1 + ' / ' + g.queue.length);
      el('span', 'mg6-hud-item is-bad', h, '✗ ' + g.missed.length);
    } else {
      el('span', 'mg6-hearts', h, '♥'.repeat(g.lives) + '♡'.repeat(FLAG_LIVES - g.lives));
      const mult = this.multiplier();
      if (mult > 1) el('span', 'mg6-mult', h, '×' + mult);
      el('span', 'mg6-score', h, nf(g.score));
    }
  }

  multiplier() {
    return Math.min(5, 1 + Math.floor(this.run.streakNow / 5));
  }

  pick(i) {
    if (this.locked || this.screen !== 'play' || i >= this.optEls.length) return;
    this.locked = true;
    this.clearTimers();
    const g = this.run;
    const q = this.q;
    const right = q.opts.indexOf(q.code);
    const ok = i === right;
    const bar = this.timerBar;
    bar.style.width = getComputedStyle(bar).width;
    bar.style.transition = 'none';

    this.optEls.forEach((b) => (b.disabled = true));
    this.optEls[right].classList.add('is-right');
    if (i >= 0 && !ok) this.optEls[i].classList.add('is-wrong');
    g.results.push(ok);

    if (ok) {
      this.feedback.textContent = t('flags.right');
      this.feedback.classList.add('is-good');
      this.burst(this.optEls[right]);
      if (g.mode === 'marathon') {
        const limit = this.timeLimit();
        const left = Math.max(0, limit - (performance.now() - this.qStart));
        g.score += Math.round((100 + (100 * left) / limit) * this.multiplier());
        g.streakNow++;
        g.streakBest = Math.max(g.streakBest, g.streakNow);
      }
    } else {
      const name = countryName(q.code);
      this.feedback.textContent = (i < 0 ? t('flags.timeUp') + ' ' : '') + t('flags.wrongIs', { c: name });
      this.feedback.classList.add('is-bad');
      this.wrap.classList.remove('is-shake');
      void this.wrap.offsetWidth;
      this.wrap.classList.add('is-shake');
      if (g.mode === 'marathon') {
        g.lives--;
        g.streakNow = 0;
      }
      if (g.mode === 'learn') g.missed.push(q.code);
    }
    this.renderHud();
    this.later(ok ? 750 : 1700, () => this.advance());
  }

  advance() {
    const g = this.run;
    g.qi++;
    if (g.mode === 'daily' && g.qi >= g.queue.length) return this.finishDaily();
    if (g.mode === 'learn' && g.qi >= g.queue.length) return this.endLearn();
    if (g.mode === 'marathon' && g.lives <= 0) return this.endMarathon();
    this.next();
  }

  burst(target) {
    const wr = this.wrap.getBoundingClientRect();
    const r = target.getBoundingClientRect();
    const x = r.left + r.width / 2 - wr.left + this.wrap.scrollLeft;
    const y = r.top + r.height / 2 - wr.top + this.wrap.scrollTop;
    const colors = ['#ff6b6b', '#ffd43b', '#51cf66', '#4dabf7', '#cc5de8', '#ff922b'];
    for (let k = 0; k < 14; k++) {
      const p = el('span', 'mg6-confetti', this.wrap);
      const a = (Math.PI * 2 * k) / 14 + Math.random() * 0.4;
      const d = 40 + Math.random() * 50;
      p.style.left = x + 'px';
      p.style.top = y + 'px';
      p.style.background = colors[k % colors.length];
      p.style.setProperty('--dx', Math.cos(a) * d + 'px');
      p.style.setProperty('--dy', Math.sin(a) * d - 20 + 'px');
      setTimeout(() => p.remove(), 800);
    }
  }

  /* ----- results ----- */

  endScreen(title) {
    this.clear('end');
    const box = el('div', 'mg6-end', this.wrap);
    el('div', 'mg6-end-title', box, title);
    return box;
  }

  buttons(box, list) {
    const row = el('div', 'mg6-end-buttons', box);
    list.forEach(([label, fn], i) => {
      const b = el('button', i === 0 ? 'mod-cta' : null, row, label);
      b.addEventListener('click', fn);
    });
    return row;
  }

  finishDaily() {
    const g = this.run;
    const prev = this.state.daily;
    const streak = prev && prev.date === dayKey(-1) ? prev.streak + 1 : prev && prev.date === dayKey() ? prev.streak : 1;
    this.state.daily = {
      date: dayKey(),
      res: g.results.map((x) => (x ? '1' : '0')).join(''),
      codes: g.queue.map((q) => q.code).join(' '),
      time: Math.round((performance.now() - g.started) / 1000),
      streak,
    };
    this.save();
    this.endDaily();
  }

  endDaily() {
    const d = this.state.daily;
    const n = [...d.res].filter((x) => x === '1').length;
    const box = this.endScreen(t('flags.dailyResult', { n, m: FLAG_DAILY_SIZE }));
    const grid = [...d.res].map((x) => (x === '1' ? '🟩' : '🟥')).join('');
    el('div', 'mg6-end-grid', box, grid);
    el('div', 'mg6-end-text', box, '⏱ ' + fmtClock(d.time) + ' · 🔥 ' + t('flags.streak', { n: d.streak }));
    if (d.codes) {
      const row = el('div', 'mg6-end-flags', box);
      d.codes.split(' ').forEach((c, i) => {
        const f = el('div', 'mg6-end-flag' + (d.res[i] === '1' ? '' : ' is-bad'), row);
        const img = el('img', null, f);
        img.src = flagUrl(c);
        img.alt = '';
        f.title = countryName(c);
      });
    }
    el('div', 'mg6-end-text is-faint', box, t('flags.tomorrow'));
    const share = () => {
      const date = new Date().toLocaleDateString(LOCALES[LANG] || 'en-US');
      const text = '🏳️ ' + t('flags.name') + ' · ' + date + '\n' + grid + ' ' + n + '/' + FLAG_DAILY_SIZE + ' · ⏱ ' + fmtClock(d.time) + '\n🔥 ' + t('flags.streak', { n: d.streak });
      const done = () => (shareBtn.textContent = t('flags.copied'));
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, done);
      else done();
    };
    const row = this.buttons(box, [
      [t('flags.share'), share],
      [t('flags.modes'), () => this.menu()],
    ]);
    const shareBtn = row.firstChild;
  }

  endMarathon() {
    const g = this.run;
    const record = g.score > this.best;
    if (record) {
      this.best = g.score;
      this.ctx.saveBest(g.score);
    }
    const box = this.endScreen(t('flags.marathonOver'));
    el('div', 'mg6-end-big', box, nf(g.score));
    if (record) el('div', 'mg6-end-text is-good', box, t('flags.newRecord'));
    el('div', 'mg6-end-text', box, t('flags.marathonStats', { n: g.results.filter(Boolean).length, s: g.streakBest }));
    this.buttons(box, [
      [t('flags.again'), () => this.startMarathon()],
      [t('flags.modes'), () => this.menu()],
    ]);
  }

  endLearn() {
    const g = this.run;
    const total = g.queue.length;
    const miss = g.missed.length;
    const stars = miss === 0 ? 3 : miss <= Math.max(1, Math.round(total * 0.1)) ? 2 : 1;
    if (stars > (this.state.learn[g.cont] || 0)) {
      this.state.learn[g.cont] = stars;
      this.save();
    }
    const box = this.endScreen(t('flags.cont.' + g.cont));
    el('div', 'mg6-end-stars', box, '★'.repeat(stars) + '☆'.repeat(3 - stars));
    el('div', 'mg6-end-text', box, t('flags.learnResult', { n: total - miss, m: total }));
    if (miss) {
      el('div', 'mg6-end-text is-faint', box, t('flags.toLearn'));
      const list = el('div', 'mg6-missed', box);
      for (const c of g.missed) {
        const row = el('div', 'mg6-missed-row', list);
        const img = el('img', null, row);
        img.src = flagUrl(c);
        img.alt = '';
        el('span', null, row, countryName(c));
      }
    }
    this.buttons(box, [
      [t('flags.again'), () => this.startLearn(g.cont)],
      [t('flags.learn'), () => this.continents()],
    ]);
  }
}

/* ---------- posters for the home page (original cartoon art, SVG) ---------- */

function posterBooks(x, yBottom, n, flip) {
  const colors = ['#ff6b6b', '#ffa94d', '#ffd43b', '#69db7c', '#4dabf7', '#9775fa', '#f783ac'];
  let out = '';
  let y = yBottom;
  for (let i = 0; i < n; i++) {
    const h = 11 + ((i * 7) % 6);
    const inset = (i * 5) % 7;
    const c = colors[(i * 3 + (flip ? 2 : 0)) % colors.length];
    const by = flip ? y : y - h;
    out += `<rect x="${x + inset}" y="${by}" width="${46 - inset}" height="${h}" rx="2" fill="${c}" stroke="#2b2b40" stroke-width="2"/>`;
    out += `<rect x="${x + inset + 14}" y="${by + h * 0.3}" width="14" height="${h * 0.4}" rx="1" fill="#fff" opacity=".6"/>`;
    y = flip ? y + h : y - h;
  }
  return out;
}

/* ---------- game: Ракетный ранец (jetpack runner) ---------- */

const JW = 640;
const JH = 360;
const J_FLOOR = 318;
const J_TOP = 22;
const J_STEP = 1 / 120;
const J_CLIMB = -285;
const J_SINK = 320;
const J_HX = 150;
const J_PX_M = 32;
const J_ZONE = 500;
const J_HALF = 30;

const JET_ZONES = ['jungle', 'camp', 'hangar', 'night'];
const JET_UPGRADES = [
  { id: 'magnet', costs: [150, 400, 900] },
  { id: 'luck', costs: [200, 500, 1000] },
  { id: 'ride', costs: [150, 400, 900] },
  { id: 'start', costs: [300, 700, 1500] },
  { id: 'armor', costs: [600] },
];
const JET_MAGNET = [8, 11, 14, 18];
const JET_LUCK = [1, 0.82, 0.68, 0.56];
const JET_RIDE = [15, 20, 26, 34];
const JET_START = [0, 250, 500, 1000];
const JET_MISSIONS = [
  { k: 'dist', run: true, n: [500, 1000, 1500, 2500, 4000] },
  { k: 'stars', run: true, n: [50, 100, 200, 350, 500] },
  { k: 'starsTotal', run: false, n: [300, 800, 2000, 4000] },
  { k: 'dodge', run: true, n: [3, 6, 10, 15] },
  { k: 'low', run: true, n: [150, 300, 600, 900] },
  { k: 'high', run: true, n: [150, 300, 600, 900] },
  { k: 'walk', run: true, n: [60, 120, 200] },
  { k: 'rides', run: false, n: [1, 3, 6, 10] },
  { k: 'lasers', run: true, n: [10, 25, 50, 80] },
  { k: 'noStars', run: true, n: [300, 600, 1000] },
  { k: 'shields', run: false, n: [2, 5, 10] },
];
const JET_RANKS = 10;
const JET_REWARD = 50;

const JET_THEMES = {
  jungle: { sky: ['#ff9f5a', '#ffe2a8'], sun: '#fff0c2', far: '#a8c48f', far2: '#7fa86a', mid: '#2f5a28', ground: '#8a7350', top: '#5f8f4a', mark: '#6b5636' },
  camp: { sky: ['#5fb2f0', '#d6f0ff'], sun: '#fffbe0', far: '#b3cfa2', far2: '#88ae74', mid: '#4e5a3a', ground: '#c9a56b', top: '#9e7f4c', mark: '#b08d56' },
  hangar: { sky: ['#262d37', '#46505e'], far: '#323b47', far2: '#3d4755', mid: '#252b33', ground: '#6c727a', top: '#4b5058', mark: '#f2c230', indoor: true },
  night: { sky: ['#0b1230', '#2d3d70'], moon: '#e8ecff', far: '#1b2645', far2: '#24315a', mid: '#10172e', ground: '#3a3f4a', top: '#262a33', mark: '#555b68', stars: true },
};

function jetHash(i) {
  let h = Math.imul(i ^ 0x5bd1e995, 374761393);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function segDist(px, py, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const l2 = dx * dx + dy * dy || 1;
  const k = clamp(((px - ax) * dx + (py - ay) * dy) / l2, 0, 1);
  return Math.hypot(px - ax - dx * k, py - ay - dy * k);
}

function jetRound(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

function jetStarPath(g, x, y, ro, ri, rot) {
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? ri : ro;
    const a = rot - Math.PI / 2 + (i * Math.PI) / 5;
    if (i) g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    else g.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
  }
  g.closePath();
}

class JetGame {
  constructor(host, ctx) {
    this.ctx = ctx;
    this.best = ctx.best || 0;
    this.save = this.loadSave();
    this.wrap = el('div', 'mg-stage mg7-stage', host);
    this.wrap.tabIndex = 0;
    this.box = el('div', 'mg7-box', this.wrap);
    this.canvas = el('canvas', 'mg7-canvas', this.box);
    this.g = this.canvas.getContext('2d');
    this.ui = el('div', 'mg7-ui', this.box);
    this.scale = 1;
    this.acc = 0;
    this.t = 0;
    this.hold = false;
    this.grads = {};
    this.resetWorld();
    this.state = 'menu';

    this.onDown = (e) => {
      e.preventDefault();
      this.wrap.focus({ preventScroll: true });
      try {
        this.canvas.setPointerCapture(e.pointerId);
      } catch (err) {
        /* not every pointer can be captured */
      }
      this.press();
    };
    this.onUp = () => (this.hold = false);
    this.onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        this.ctx.onExit();
        return;
      }
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Enter') {
        e.preventDefault();
        if (e.repeat) return;
        if (this.state === 'menu' && !this.inShop) this.startRun();
        else if (this.state === 'over' && this.overT > 0.8) this.startRun();
        else this.press();
      }
    };
    this.onKeyUp = (e) => {
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Enter') this.hold = false;
    };
    this.onBlur = () => {
      this.hold = false;
      if (this.state === 'play') this.state = 'paused';
    };
    this.canvas.addEventListener('pointerdown', this.onDown);
    this.canvas.addEventListener('pointerup', this.onUp);
    this.canvas.addEventListener('pointercancel', this.onUp);
    this.wrap.addEventListener('keydown', this.onKey);
    this.wrap.addEventListener('keyup', this.onKeyUp);
    this.wrap.addEventListener('blur', this.onBlur);

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(this.wrap);
    this.resize();
    this.showMenu();

    this.last = performance.now();
    this.loop = (now) => {
      const dt = Math.min((now - this.last) / 1000, 0.1);
      this.last = now;
      this.acc += dt;
      while (this.acc >= J_STEP) {
        this.update(J_STEP);
        this.acc -= J_STEP;
      }
      this.draw();
      this.raf = requestAnimationFrame(this.loop);
    };
    this.raf = requestAnimationFrame(this.loop);
    setTimeout(() => this.wrap.focus({ preventScroll: true }), 0);
  }

  destroy() {
    cancelAnimationFrame(this.raf);
    this.ro.disconnect();
    this.canvas.removeEventListener('pointerdown', this.onDown);
    this.canvas.removeEventListener('pointerup', this.onUp);
    this.canvas.removeEventListener('pointercancel', this.onUp);
    this.wrap.removeEventListener('keydown', this.onKey);
    this.wrap.removeEventListener('keyup', this.onKeyUp);
    this.wrap.removeEventListener('blur', this.onBlur);
    this.wrap.remove();
  }

  resize() {
    const cw = this.wrap.clientWidth;
    const ch = this.wrap.clientHeight;
    if (!cw || !ch) return;
    const s = Math.min(cw / JW, ch / JH);
    const dpr = window.devicePixelRatio || 1;
    this.box.style.width = Math.floor(JW * s) + 'px';
    this.box.style.height = Math.floor(JH * s) + 'px';
    this.canvas.width = Math.round(JW * s * dpr);
    this.canvas.height = Math.round(JH * s * dpr);
    this.scale = this.canvas.width / JW;
  }

  /* ----- saved progress: stars, upgrades, missions ----- */

  loadSave() {
    const s = this.ctx.loadState() || {};
    const save = {
      stars: s.stars || 0,
      done: s.done || 0,
      upg: Object.assign({ magnet: 0, luck: 0, ride: 0, start: 0, armor: 0 }, s.upg),
      missions: Array.isArray(s.missions) ? s.missions.filter((m) => JET_MISSIONS.some((x) => x.k === m.k)).map((m) => ({ k: m.k, n: m.n, p: m.p || 0 })) : [],
    };
    while (save.missions.length < 3) save.missions.push(this.newMission(save));
    return save;
  }

  persist() {
    this.ctx.saveState({
      stars: this.save.stars,
      done: this.save.done,
      upg: this.save.upg,
      missions: this.save.missions.map((m) => ({ k: m.k, n: m.n, p: m.p })),
    });
  }

  newMission(save) {
    const used = new Set(save.missions.filter(Boolean).map((m) => m.k));
    const pool = JET_MISSIONS.filter((m) => !used.has(m.k));
    const tpl = pool[Math.floor(Math.random() * pool.length)];
    const lvl = clamp(Math.floor(save.done / 3) - (Math.random() < 0.4 ? 1 : 0), 0, tpl.n.length - 1);
    return { k: tpl.k, n: tpl.n[lvl], p: 0 };
  }

  rank(done) {
    return Math.min(JET_RANKS - 1, Math.floor(done / 3));
  }

  missionValue(ms) {
    const r = this.run;
    switch (ms.k) {
      case 'dist': return Math.floor(this.cam / J_PX_M);
      case 'stars': return r.stars;
      case 'starsTotal': return ms.p + r.stars;
      case 'dodge': return r.dodge;
      case 'low': return Math.floor(r.low);
      case 'high': return Math.floor(r.high);
      case 'walk': return Math.floor(r.walk);
      case 'rides': return ms.p + r.rides;
      case 'lasers': return r.lasers;
      case 'noStars': return Math.floor(r.noStars);
      case 'shields': return ms.p + r.shields;
      default: return 0;
    }
  }

  missionText(ms) {
    return t('jetpack.ms.' + ms.k, { n: nf(ms.n) });
  }

  /* ----- run lifecycle ----- */

  resetWorld() {
    this.cam = 0;
    this.speed = 260;
    this.y = J_FLOOR - J_HALF;
    this.vy = 0;
    this.rot = 0;
    this.spin = 0;
    this.grounded = true;
    this.obs = [];
    this.stars = [];
    this.missiles = [];
    this.parts = [];
    this.nextSpawn = 900;
    this.missileT = 6;
    this.crateT = 14;
    this.crateDue = false;
    this.shield = false;
    this.magnetT = 0;
    this.ride = null;
    this.rideT = 0;
    this.invT = 0;
    this.boostEnd = 0;
    this.jump = false;
    this.zone = 0;
    this.prevZone = 0;
    this.zoneFade = 1;
    this.banner = 0;
    this.shake = 0;
    this.flash = 0;
    this.toastText = '';
    this.toastT = 0;
    this.overT = 0;
    this.newBest = false;
    this.flameT = 0;
    this.tracerT = 0;
    this.run = { stars: 0, dodge: 0, low: 0, high: 0, walk: 0, walking: true, lasers: 0, noStars: 0, rides: 0, shields: 0 };
  }

  startRun() {
    this.resetWorld();
    for (const m of this.save.missions) m.ok = false;
    const up = this.save.upg;
    this.shield = up.armor > 0;
    this.crateT = 14 * JET_LUCK[up.luck];
    const head = JET_START[up.start];
    if (head) {
      this.boostEnd = head * J_PX_M;
      this.nextSpawn = this.boostEnd + 700;
      this.missileT = 99;
    }
    this.hold = false;
    this.inShop = false;
    this.state = 'play';
    this.ui.replaceChildren();
    this.ui.classList.remove('is-shown');
    this.wrap.focus({ preventScroll: true });
  }

  press() {
    if (this.state === 'paused') {
      this.state = 'play';
      return;
    }
    if (this.state !== 'play') return;
    this.hold = true;
    this.jump = true;
  }

  meters() {
    return this.cam / J_PX_M;
  }

  toast(text) {
    this.toastText = text;
    this.toastT = 2;
  }

  /* ----- spawning ----- */

  spawn() {
    while (this.nextSpawn < this.cam + JW + 220) {
      const x = this.nextSpawn;
      let len;
      if (this.crateDue) {
        this.crateDue = false;
        this.obs.push({ type: 'crate', x: x + 40, y: 90 + Math.random() * 150, ph: Math.random() * 6 });
        len = 120;
      } else {
        len = this.makeChunk(x);
      }
      const m = x / J_PX_M;
      this.nextSpawn = x + len + 150 + Math.random() * 130 - Math.min(70, m * 0.015);
    }
  }

  makeChunk(x) {
    const m = x / J_PX_M;
    const r = Math.random();
    if (r < 0.26) return this.chunkStars(x);
    if (r < 0.4 && m > 300) return this.chunkRot(x);
    if (r < 0.52 && m > 600) return this.chunkMove(x);
    if (r < 0.6 && m > 450) return this.chunkMines(x);
    const two = Math.random() < 0.25 + Math.min(0.45, m / 6000);
    return this.chunkLasers(x, two ? 2 : 1);
  }

  addLaser(o) {
    this.obs.push(Object.assign({ type: 'laser', w: 0, amp: 0, ph: 0, passed: false }, o));
  }

  chunkLasers(x, n) {
    const angles = [0, Math.PI / 2, Math.PI / 4, -Math.PI / 4];
    for (let i = 0; i < n; i++) {
      const ang = angles[Math.floor(Math.random() * angles.length)];
      const len = 90 + Math.random() * (ang === Math.PI / 2 ? 80 : 70);
      const hy = (Math.abs(Math.sin(ang)) * len) / 2;
      const y = J_TOP + hy + 8 + Math.random() * (J_FLOOR - J_TOP - 2 * hy - 16);
      this.addLaser({ x: x + i * 190, y, len, ang });
    }
    if (Math.random() < 0.5) this.chunkStarsLine(x + 40, 60 + Math.random() * 200, 5);
    return n * 190;
  }

  chunkRot(x) {
    const len = 120 + Math.random() * 50;
    const y = J_TOP + len / 2 + 6 + Math.random() * (J_FLOOR - J_TOP - len - 12);
    this.addLaser({ x: x + 90, y, len, ang: Math.random() * Math.PI, w: (Math.random() < 0.5 ? -1 : 1) * (1.3 + Math.random() * 1.1) });
    return 200;
  }

  chunkMove(x) {
    const len = 120 + Math.random() * 50;
    this.addLaser({ x: x + 80, y: (J_TOP + J_FLOOR) / 2, len, ang: 0, amp: 80 + Math.random() * 35, ph: Math.random() * 6, sp: 1.3 + Math.random() * 0.8 });
    return 190;
  }

  chunkMines(x) {
    const n = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) this.obs.push({ type: 'mine', x: x + i * 80, y: J_FLOOR - 6 });
    for (let i = 0; i < n * 3; i++) this.stars.push({ x: x - 20 + i * 26, y: J_FLOOR - 70 - Math.sin((i / (n * 3 - 1)) * Math.PI) * 50, ph: i });
    return n * 80;
  }

  chunkStarsLine(x, y, n) {
    for (let i = 0; i < n; i++) this.stars.push({ x: x + i * 24, y, ph: i * 0.6 });
  }

  chunkStars(x) {
    const kind = Math.floor(Math.random() * 4);
    const y0 = 70 + Math.random() * 180;
    if (kind === 0) {
      const n = 10 + Math.floor(Math.random() * 7);
      this.chunkStarsLine(x, y0, n);
      return n * 24;
    }
    if (kind === 1) {
      const n = 18;
      const mid = 90 + Math.random() * 140;
      for (let i = 0; i < n; i++) this.stars.push({ x: x + i * 24, y: mid + Math.sin(i * 0.5) * 50, ph: i * 0.6 });
      return n * 24;
    }
    if (kind === 2) {
      const top = 60 + Math.random() * 160;
      for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) this.stars.push({ x: x + c * 24, y: top + r * 22, ph: c + r });
      return 8 * 24;
    }
    const mid = 110 + Math.random() * 110;
    for (let i = 0; i < 7; i++) {
      this.stars.push({ x: x + i * 24, y: mid - i * 14, ph: i });
      this.stars.push({ x: x + i * 24, y: mid + i * 14, ph: i });
    }
    this.stars.push({ x: x + 7 * 24, y: mid, ph: 7 });
    return 8 * 24;
  }

  launchMissiles() {
    const m = this.meters();
    let n = 1;
    if (m > 1500) n = Math.random() < 0.5 ? 2 : 1;
    if (m > 3000) n = 1 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) this.missiles.push({ phase: 'warn', t: -i * 0.5, x: JW + 60, y: this.y, passed: false });
    this.missileT = 5 + Math.random() * 5 - Math.min(2.5, m / 1500);
  }

  /* ----- particles ----- */

  part(o) {
    if (this.parts.length > 420) this.parts.shift();
    this.parts.push(Object.assign({ vx: 0, vy: 0, g: 0, life: 0.5, age: 0, size: 4, rot: 0 }, o));
  }

  emitFlame(dt, strong) {
    const wx = this.cam + J_HX;
    this.flameT -= dt;
    if (this.flameT <= 0) {
      this.flameT = strong ? 0.008 : 0.016;
      for (const nx of [-15, -7]) {
        this.part({ kind: 'flame', x: wx + nx, y: this.y + 22, vx: -40 + Math.random() * 30, vy: 260 + Math.random() * 160, life: 0.22 + Math.random() * 0.1, size: 5 + Math.random() * 3 });
      }
    }
    if (strong) return;
    this.tracerT -= dt;
    if (this.tracerT <= 0) {
      this.tracerT = 0.05;
      this.part({ kind: 'tracer', x: wx - 11 + Math.random() * 6, y: this.y + 26, vx: -20, vy: 900, life: 0.6 });
      if (Math.random() < 0.5) this.part({ kind: 'shell', x: wx - 20, y: this.y + 8, vx: -60 - Math.random() * 60, vy: -120 - Math.random() * 80, g: 1300, life: 1.2, rot: Math.random() * 6 });
    }
  }

  burst(wx, y, n, kind, color) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = 60 + Math.random() * 260;
      this.part({ kind, x: wx, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, g: kind === 'spark' ? 600 : 0, life: 0.35 + Math.random() * 0.4, size: 2 + Math.random() * 4, color });
    }
  }

  explode(wx, y) {
    this.part({ kind: 'boom', x: wx, y, life: 0.45, size: 46 });
    for (let i = 0; i < 8; i++) this.part({ kind: 'smoke', x: wx + Math.random() * 30 - 15, y: y + Math.random() * 30 - 15, vx: Math.random() * 60 - 30, vy: -30 - Math.random() * 40, life: 0.8 + Math.random() * 0.5, size: 10 + Math.random() * 10 });
    this.burst(wx, y, 14, 'spark', '#ffd36b');
    this.shake = Math.max(this.shake, 0.35);
    this.flash = 0.5;
  }

  updateParts(dt) {
    for (const p of this.parts) {
      p.age += dt;
      p.vy += p.g * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.kind === 'tracer' && p.y > J_FLOOR) {
        p.age = p.life;
        if (Math.random() < 0.6) this.part({ kind: 'spark', x: p.x, y: J_FLOOR, vx: Math.random() * 80 - 60, vy: -80 - Math.random() * 120, g: 600, life: 0.25, size: 2, color: '#ffe08a' });
      }
      if (p.kind === 'shell') {
        p.rot += dt * 14;
        if (p.y > J_FLOOR - 2 && p.vy > 0) {
          p.y = J_FLOOR - 2;
          p.vy *= -0.35;
          p.vx *= 0.5;
        }
      }
    }
    this.parts = this.parts.filter((p) => p.age < p.life);
  }

  /* ----- update ----- */

  update(dt) {
    this.t += dt;
    this.shake = Math.max(0, this.shake - dt);
    this.flash = Math.max(0, this.flash - dt * 2.5);
    this.toastT = Math.max(0, this.toastT - dt);
    this.banner = Math.max(0, this.banner - dt);
    this.zoneFade = Math.min(1, this.zoneFade + dt / 1.4);
    this.updateParts(dt);
    if (this.state === 'menu') {
      this.cam += 130 * dt;
      return;
    }
    if (this.state === 'paused') return;
    if (this.state === 'dying' || this.state === 'over') {
      this.updateDying(dt);
      return;
    }
    if (this.state !== 'play') return;

    const boosting = this.boostEnd > 0;
    const m = this.meters();
    this.speed = boosting ? 1300 : 240 + Math.min(240, m * 0.06);
    const dx = this.speed * dt;
    this.cam += dx;
    const dm = dx / J_PX_M;
    const z = Math.floor(this.meters() / J_ZONE);
    if (z !== this.zone) {
      this.prevZone = this.zone;
      this.zone = z;
      this.zoneFade = 0;
      this.banner = 2.4;
    }

    if (boosting) {
      this.y += (JH * 0.45 - this.y) * Math.min(1, dt * 4);
      this.vy = 0;
      this.grounded = false;
      this.run.walking = false;
      this.emitFlame(dt, true);
      if (this.cam >= this.boostEnd) {
        this.boostEnd = 0;
        this.invT = 1.5;
        this.missileT = 4;
      }
      this.updateObstacles(dt);
      return;
    }

    this.invT = Math.max(0, this.invT - dt);
    this.magnetT = Math.max(0, this.magnetT - dt);
    if (this.ride) {
      this.rideT -= dt;
      if (this.rideT <= 0) {
        this.part({ kind: 'boom', x: this.cam + J_HX, y: this.y, life: 0.35, size: 30 });
        this.ride = null;
        this.invT = 1;
      }
    }
    this.moveHero(dt);

    const r = this.run;
    if (!this.grounded) r.walking = false;
    if (this.grounded && r.walking && !this.ride) r.walk += dm;
    if (!this.grounded && this.y > J_FLOOR - J_HALF - 50) r.low += dm;
    if (this.y < J_TOP + J_HALF + 40) r.high += dm;
    if (r.stars === 0) r.noStars = this.meters();

    this.crateT -= dt;
    if (this.crateT <= 0) {
      this.crateDue = true;
      this.crateT = (18 + Math.random() * 10) * JET_LUCK[this.save.upg.luck];
    }
    this.missileT -= dt;
    if (this.missileT <= 0 && this.meters() > 250) this.launchMissiles();

    this.spawn();
    this.updateObstacles(dt);
    this.updateMissiles(dt);
    this.collect(dt);
    if (this.state === 'play') this.collide();
    for (const ms of this.save.missions) {
      if (!ms.ok && this.missionValue(ms) >= ms.n) {
        ms.ok = true;
        this.toast(t('jetpack.missionDone'));
      }
    }
  }

  moveHero(dt) {
    const top = J_TOP + J_HALF;
    const floor = J_FLOOR - J_HALF;
    const kind = this.ride && this.ride.kind;
    if (kind === 'jeep') {
      this.vy += 1900 * dt;
      if (this.jump && this.grounded) {
        this.vy = -720;
        this.grounded = false;
      }
    } else if (kind === 'heli') {
      this.vy += (this.hold ? -1300 : 650) * dt;
      this.vy = clamp(this.vy, -230, 260);
    } else {
      // the speed eases toward a steady climb or a slow sink, so flight stays smooth
      this.vy += ((this.hold ? J_CLIMB : J_SINK) - this.vy) * Math.min(1, dt * (this.hold ? 6 : 4.2));
      if (this.hold) this.emitFlame(dt, false);
    }
    this.jump = false;
    this.y += this.vy * dt;
    if (this.y < top) {
      this.y = top;
      this.vy = Math.max(0, this.vy);
    }
    if (this.y >= floor) {
      if (!this.grounded && this.vy > 250) {
        for (let i = 0; i < 6; i++) this.part({ kind: 'dust', x: this.cam + J_HX + Math.random() * 30 - 15, y: J_FLOOR - 2, vx: Math.random() * 120 - 80, vy: -20 - Math.random() * 40, life: 0.5, size: 5 + Math.random() * 4 });
      }
      this.y = floor;
      this.vy = 0;
      this.grounded = true;
    } else {
      this.grounded = false;
    }
    if (this.grounded && !this.ride && Math.random() < dt * 6) {
      this.part({ kind: 'dust', x: this.cam + J_HX - 6, y: J_FLOOR - 2, vx: -60, vy: -20, life: 0.4, size: 4 });
    }
  }

  laserEnds(o) {
    const ang = o.ang + o.w * this.t;
    const y = o.y + (o.amp ? Math.sin(this.t * (o.sp || 1.6) + o.ph) * o.amp : 0);
    const hx = (Math.cos(ang) * o.len) / 2;
    const hy = (Math.sin(ang) * o.len) / 2;
    return [o.x - hx, y - hy, o.x + hx, y + hy];
  }

  updateObstacles() {
    const heroX = this.cam + J_HX;
    for (const o of this.obs) {
      if (o.type === 'laser' && !o.passed && o.x + o.len / 2 < heroX - 20) {
        o.passed = true;
        if (this.state === 'play') this.run.lasers++;
      }
    }
    this.obs = this.obs.filter((o) => !o.gone && o.x + (o.len || 40) > this.cam - 80);
    this.stars = this.stars.filter((s) => !s.got && s.x > this.cam - 40);
  }

  updateMissiles(dt) {
    for (const ms of this.missiles) {
      ms.t += dt;
      if (ms.t < 0) continue;
      if (ms.phase === 'warn') {
        if (ms.t < 0.9) ms.y += (this.y - ms.y) * Math.min(1, dt * 6);
        if (ms.t >= 1.4) ms.phase = 'fly';
      } else {
        ms.x -= (this.speed + 430) * dt;
        if (Math.random() < 0.7) this.part({ kind: 'smoke', x: this.cam + ms.x + 44, y: ms.y + Math.random() * 4 - 2, vx: 0, vy: -10, life: 0.5, size: 5 });
        if (!ms.passed && ms.x < J_HX - 40) {
          ms.passed = true;
          if (this.state === 'play') this.run.dodge++;
        }
      }
    }
    this.missiles = this.missiles.filter((ms) => !ms.gone && ms.x > -90);
  }

  heroCircles() {
    const x = J_HX;
    const kind = this.ride && this.ride.kind;
    if (kind === 'jeep') return [[x + 2, this.y + 10, 24]];
    if (kind === 'heli') return [[x + 2, this.y + 2, 22]];
    return [[x + 6, this.y - 16, 10], [x + 4, this.y + 4, 12], [x + 6, this.y + 22, 8]];
  }

  collect(dt) {
    const hx = this.cam + J_HX;
    const reach = this.ride ? 32 : 26;
    const pull = Math.min(1, dt * 7);
    for (const s of this.stars) {
      if (s.got) continue;
      if (this.magnetT > 0 && Math.abs(s.x - hx) < 300 && Math.abs(s.y - this.y) < 320) {
        s.x += (hx - s.x) * pull;
        s.y += (this.y - s.y) * pull;
      }
      if (Math.hypot(s.x - hx, s.y - this.y) < reach) {
        s.got = true;
        this.run.stars++;
        this.part({ kind: 'twinkle', x: s.x, y: s.y, life: 0.35, size: 12 });
      }
    }
    for (const o of this.obs) {
      if (o.type !== 'crate' || o.gone) continue;
      const cy = o.y + Math.sin(this.t * 2 + o.ph) * 8;
      if (Math.hypot(o.x - hx, cy - this.y) < 36) {
        o.gone = true;
        this.pickCrate(o.x, cy);
      }
    }
  }

  pickCrate(wx, y) {
    const list = this.ride ? ['shield', 'magnet'] : ['shield', 'magnet', 'jeep', 'heli'];
    const kind = list[Math.floor(Math.random() * list.length)];
    this.burst(wx, y, 12, 'spark', '#fff3a0');
    this.toast(t('jetpack.pick.' + kind));
    if (kind === 'shield') {
      this.shield = true;
      this.run.shields++;
    } else if (kind === 'magnet') {
      this.magnetT = JET_MAGNET[this.save.upg.magnet];
    } else {
      this.ride = { kind };
      this.rideT = JET_RIDE[this.save.upg.ride];
      this.run.rides++;
      this.vy = 0;
      this.invT = 0.6;
      this.part({ kind: 'boom', x: this.cam + J_HX, y: this.y, life: 0.3, size: 30 });
    }
  }

  collide() {
    if (this.invT > 0) return;
    const circles = this.heroCircles();
    for (const o of this.obs) {
      const sx = o.x - this.cam;
      if (Math.abs(sx - J_HX) > (o.len || 40) / 2 + 40) continue;
      if (o.type === 'laser') {
        const [ax, ay, bx, by] = this.laserEnds(o);
        for (const [cx, cy, r] of circles) {
          if (segDist(cx, cy, ax - this.cam, ay, bx - this.cam, by) < r + 2) return this.hit(o);
        }
      } else if (o.type === 'mine') {
        for (const [cx, cy, r] of circles) {
          if (Math.hypot(cx - sx, cy - o.y) < r + 11) return this.hit(o);
        }
      }
    }
    for (const ms of this.missiles) {
      if (ms.phase !== 'fly') continue;
      for (const [cx, cy, r] of circles) {
        if (segDist(cx, cy, ms.x - 8, ms.y, ms.x + 36, ms.y) < r + 6) return this.hit(ms);
      }
    }
  }

  hit(src) {
    if (src.type === 'mine' || src.phase) {
      src.gone = true;
      this.explode(src.phase ? this.cam + src.x : src.x, src.y);
    }
    if (this.ride) {
      this.explode(this.cam + J_HX, this.y);
      this.ride = null;
      this.invT = 1.6;
      this.vy = -380;
      return;
    }
    if (this.shield) {
      this.shield = false;
      this.invT = 1.4;
      this.shake = Math.max(this.shake, 0.25);
      this.burst(this.cam + J_HX, this.y, 18, 'spark', '#9ee7ff');
      return;
    }
    this.state = 'dying';
    this.hold = false;
    this.vy = -320;
    this.spin = 9;
    this.overT = 0;
    this.shake = Math.max(this.shake, 0.5);
    this.flash = 0.7;
    this.burst(this.cam + J_HX, this.y, 16, 'spark', src.type === 'laser' ? '#ff8080' : '#ffd36b');
  }

  updateDying(dt) {
    this.speed *= Math.exp(-1.5 * dt);
    if (this.speed < 8) this.speed = 0;
    this.cam += this.speed * dt;
    this.updateMissiles(dt);
    const floor = J_FLOOR - 12;
    this.vy += 1700 * dt;
    this.y += this.vy * dt;
    this.rot += this.spin * dt;
    if (this.y >= floor) {
      this.y = floor;
      if (this.vy > 140) {
        this.vy *= -0.45;
        this.spin *= 0.7;
        for (let i = 0; i < 5; i++) this.part({ kind: 'dust', x: this.cam + J_HX + Math.random() * 30 - 15, y: J_FLOOR - 2, vx: Math.random() * 100 - 20, vy: -30 - Math.random() * 40, life: 0.5, size: 6 });
      } else {
        this.vy = 0;
        this.spin = 0;
        const target = Math.round((this.rot - Math.PI / 2) / (Math.PI * 2)) * Math.PI * 2 + Math.PI / 2;
        this.rot += (target - this.rot) * Math.min(1, dt * 8);
      }
    }
    if (this.state === 'dying' && this.speed === 0 && this.vy === 0) {
      this.overT += dt;
      if (this.overT > 0.4) this.finish();
    } else if (this.state === 'over') {
      this.overT += dt;
    }
  }

  finish() {
    this.state = 'over';
    this.overT = 0;
    const m = Math.floor(this.meters());
    const rankBefore = this.rank(this.save.done);
    const results = [];
    let bonus = 0;
    const kept = this.save.missions.map((ms) => {
      const tpl = JET_MISSIONS.find((x) => x.k === ms.k);
      const val = this.missionValue(ms);
      const ok = ms.ok || val >= ms.n;
      results.push({ text: this.missionText(ms), ok, val: Math.min(val, ms.n), n: ms.n });
      if (ok) {
        bonus += JET_REWARD;
        this.save.done++;
        return null;
      }
      if (!tpl.run) ms.p = val;
      return ms;
    });
    for (let i = 0; i < kept.length; i++) {
      if (!kept[i]) kept[i] = this.newMission({ done: this.save.done, missions: kept });
    }
    this.save.missions = kept;
    this.save.stars += this.run.stars + bonus;
    if (m > this.best) {
      this.best = m;
      this.newBest = true;
      this.ctx.saveBest(m);
    }
    this.persist();
    const rankAfter = this.rank(this.save.done);
    this.showOver(m, results, bonus, rankAfter > rankBefore ? rankAfter : -1);
  }

  /* ----- screens (DOM over the canvas) ----- */

  panel(cls) {
    this.ui.replaceChildren();
    this.ui.classList.add('is-shown');
    return el('div', 'mg7-panel ' + (cls || ''), this.ui);
  }

  missionRows(parent, rows) {
    const list = el('div', 'mg7-missions', parent);
    for (const r of rows) {
      const row = el('div', 'mg7-mission' + (r.ok ? ' is-done' : ''), list);
      el('span', 'mg7-mission-mark', row, r.ok ? '✓' : '★');
      const body = el('div', 'mg7-mission-body', row);
      el('div', 'mg7-mission-text', body, r.text);
      if (r.ok) {
        el('span', 'mg7-mission-reward', row, '+' + JET_REWARD + ' ★');
      } else if (r.n && r.val) {
        const bar = el('div', 'mg7-bar', body);
        el('div', 'mg7-bar-fill', bar).style.width = Math.min(100, (r.val / r.n) * 100) + '%';
        el('span', 'mg7-mission-num', row, nf(r.val) + ' / ' + nf(r.n));
      }
    }
  }

  button(parent, label, fn, cta) {
    const b = el('button', 'mg7-btn' + (cta ? ' is-cta' : ''), parent, label);
    b.addEventListener('click', (e) => {
      e.stopPropagation();
      fn();
    });
    return b;
  }

  rankLine(parent) {
    const r = this.rank(this.save.done);
    const line = el('div', 'mg7-rank', parent);
    el('span', 'mg7-rank-badge', line, '★'.repeat(1 + Math.floor(r / 3)));
    el('span', null, line, t('jetpack.rank', { r: t('jetpack.r' + r) }));
    if (r < JET_RANKS - 1) el('span', 'mg7-muted', line, t('jetpack.rankNext', { n: 3 - (this.save.done % 3) }));
  }

  showMenu() {
    this.resetWorld();
    this.state = 'menu';
    this.inShop = false;
    const p = this.panel('is-menu');
    el('div', 'mg7-title', p, t('jetpack.name'));
    this.rankLine(p);
    const stats = el('div', 'mg7-stats', p);
    el('span', null, stats, t('jetpack.best', { n: nf(this.best) }));
    el('span', 'mg7-gold', stats, t('jetpack.balance', { n: nf(this.save.stars) }));
    el('div', 'mg7-sub', p, t('jetpack.missions'));
    this.missionRows(p, this.save.missions.map((ms) => {
      const tpl = JET_MISSIONS.find((x) => x.k === ms.k);
      return { text: this.missionText(ms), ok: false, val: tpl.run ? 0 : ms.p, n: ms.n };
    }));
    const row = el('div', 'mg7-buttons', p);
    this.button(row, t('jetpack.play'), () => this.startRun(), true);
    this.button(row, t('jetpack.shop'), () => this.showShop());
    el('div', 'mg7-muted mg7-center', p, t('jetpack.controls'));
  }

  upgradeValue(id, lvl) {
    if (id === 'magnet') return JET_MAGNET[lvl] + ' ' + t('jetpack.sec');
    if (id === 'luck') return Math.round(100 / JET_LUCK[lvl]) + '%';
    if (id === 'ride') return JET_RIDE[lvl] + ' ' + t('jetpack.sec');
    if (id === 'start') return nf(JET_START[lvl]) + ' ' + t('jetpack.m');
    return t(lvl ? 'jetpack.yes' : 'jetpack.no');
  }

  showShop() {
    if (this.state !== 'menu') this.resetWorld();
    this.state = 'menu';
    this.inShop = true;
    const p = this.panel('is-shop');
    el('div', 'mg7-title', p, t('jetpack.shop'));
    el('div', 'mg7-stats mg7-gold', p, t('jetpack.balance', { n: nf(this.save.stars) }));
    const list = el('div', 'mg7-shop', p);
    for (const u of JET_UPGRADES) {
      const lvl = this.save.upg[u.id];
      const row = el('div', 'mg7-item', list);
      const body = el('div', 'mg7-item-body', row);
      el('div', 'mg7-item-name', body, t('jetpack.u.' + u.id));
      el('div', 'mg7-muted', body, t('jetpack.ud.' + u.id) + ' · ' + t('jetpack.now', { v: this.upgradeValue(u.id, lvl) }));
      const pips = el('div', 'mg7-pips', body);
      for (let i = 0; i < u.costs.length; i++) el('span', i < lvl ? 'is-on' : null, pips);
      if (lvl >= u.costs.length) {
        el('span', 'mg7-max', row, t('jetpack.max'));
      } else {
        const cost = u.costs[lvl];
        const b = this.button(row, nf(cost) + ' ★', () => {
          if (this.save.stars < cost) return;
          this.save.stars -= cost;
          this.save.upg[u.id] = lvl + 1;
          this.persist();
          this.showShop();
        });
        if (this.save.stars < cost) b.classList.add('is-poor');
      }
    }
    const row = el('div', 'mg7-buttons', p);
    this.button(row, t('jetpack.play'), () => this.startRun(), true);
    this.button(row, t('jetpack.back'), () => this.showMenu());
  }

  showOver(m, results, bonus, rankUp) {
    const p = this.panel('is-over');
    el('div', 'mg7-title', p, t('jetpack.over'));
    const big = el('div', 'mg7-big', p, nf(m) + ' ' + t('jetpack.m'));
    if (this.newBest) el('span', 'mg7-badge', big, t('jetpack.newBest'));
    const stats = el('div', 'mg7-stats', p);
    el('span', 'mg7-gold', stats, t('jetpack.got', { n: nf(this.run.stars) }));
    if (bonus) el('span', 'mg7-gold', stats, t('jetpack.reward', { n: nf(bonus) }));
    el('span', null, stats, t('jetpack.balance', { n: nf(this.save.stars) }));
    if (rankUp >= 0) el('div', 'mg7-rankup', p, t('jetpack.rankUp', { r: t('jetpack.r' + rankUp) }));
    this.missionRows(p, results);
    const row = el('div', 'mg7-buttons', p);
    this.button(row, t('jetpack.again'), () => this.startRun(), true);
    this.button(row, t('jetpack.shop'), () => this.showShop());
    this.button(row, t('jetpack.menu'), () => this.showMenu());
  }

  /* ----- drawing ----- */

  grad(key, make) {
    if (!this.grads[key]) this.grads[key] = make(this.g);
    return this.grads[key];
  }

  draw() {
    const g = this.g;
    g.setTransform(this.scale, 0, 0, this.scale, 0, 0);
    g.save();
    if (this.shake > 0) g.translate((Math.random() - 0.5) * 14 * this.shake, (Math.random() - 0.5) * 14 * this.shake);
    const zone = this.state === 'menu' ? 0 : this.zone;
    if (this.zoneFade < 1) {
      this.drawWorld(g, JET_ZONES[this.prevZone % 4]);
      g.globalAlpha = this.zoneFade;
      this.drawWorld(g, JET_ZONES[zone % 4]);
      g.globalAlpha = 1;
    } else {
      this.drawWorld(g, JET_ZONES[zone % 4]);
    }
    this.drawBestMark(g);
    this.drawThings(g);
    this.drawHeroAll(g);
    this.drawMissiles(g);
    this.drawParts(g);
    g.restore();

    g.fillStyle = this.grad('vignette', (c) => {
      const v = c.createRadialGradient(JW / 2, JH / 2, JH * 0.45, JW / 2, JH / 2, JW * 0.62);
      v.addColorStop(0, 'rgba(0,0,0,0)');
      v.addColorStop(1, 'rgba(0,0,0,0.38)');
      return v;
    });
    g.fillRect(0, 0, JW, JH);
    if (this.flash > 0) {
      g.fillStyle = 'rgba(255,245,220,' + (this.flash * 0.6).toFixed(2) + ')';
      g.fillRect(0, 0, JW, JH);
    }
    this.drawHud(g);
  }

  drawWorld(g, key) {
    const th = JET_THEMES[key];
    g.fillStyle = this.grad('sky-' + key, (c) => {
      const s = c.createLinearGradient(0, 0, 0, J_FLOOR);
      s.addColorStop(0, th.sky[0]);
      s.addColorStop(1, th.sky[1]);
      return s;
    });
    g.fillRect(-20, -20, JW + 40, J_FLOOR + 20);
    if (th.stars) {
      g.fillStyle = '#ffffff';
      for (let i = 0; i < 46; i++) {
        const x = (jetHash(i + 7) * JW * 2 - this.cam * 0.02) % JW;
        const tw = 0.5 + 0.5 * Math.sin(this.t * 2 + i);
        g.globalAlpha *= 0.4 + tw * 0.6;
        g.fillRect((x + JW) % JW, jetHash(i + 99) * 170, 1.6, 1.6);
        g.globalAlpha /= 0.4 + tw * 0.6;
      }
    }
    if (th.sun || th.moon) {
      const cx = 520;
      const cy = th.moon ? 64 : 80;
      g.fillStyle = this.grad('glow-' + key, (c) => {
        const r = c.createRadialGradient(cx, cy, 10, cx, cy, 110);
        r.addColorStop(0, th.moon ? 'rgba(220,230,255,0.45)' : 'rgba(255,250,210,0.8)');
        r.addColorStop(1, 'rgba(255,250,210,0)');
        return r;
      });
      g.fillRect(cx - 110, cy - 110, 220, 220);
      g.fillStyle = th.sun || th.moon;
      g.beginPath();
      g.arc(cx, cy, th.moon ? 22 : 30, 0, Math.PI * 2);
      g.fill();
      if (th.moon) {
        g.fillStyle = 'rgba(160,170,210,0.5)';
        g.beginPath();
        g.arc(cx - 7, cy - 4, 5, 0, Math.PI * 2);
        g.arc(cx + 8, cy + 7, 3.5, 0, Math.PI * 2);
        g.fill();
      }
    }
    if (th.indoor) this.drawHangarBack(g, th);
    else this.drawHills(g, th, key);
    this.drawMid(g, th, key);
    this.drawGround(g, th, key);
  }

  drawHills(g, th, key) {
    const layer = (k, base, a1, a2, f1, f2, color) => {
      const off = this.cam * k;
      g.fillStyle = color;
      g.beginPath();
      g.moveTo(0, J_FLOOR);
      for (let x = 0; x <= JW; x += 8) {
        const wx = x + off;
        g.lineTo(x, base - a1 * (0.6 + 0.4 * Math.sin(wx / f1)) - a2 * Math.sin(wx / f2 + 1.3));
      }
      g.lineTo(JW, J_FLOOR);
      g.closePath();
      g.fill();
    };
    if (key === 'night') {
      layer(0.08, 250, 40, 14, 130, 41, th.far);
      const off = this.cam * 0.16;
      const i0 = Math.floor(off / 60) - 1;
      for (let i = i0; i < i0 + 13; i++) {
        const h = 40 + jetHash(i) * 70;
        const w = 34 + jetHash(i + 3) * 30;
        const x = i * 60 - off;
        g.fillStyle = th.far2;
        g.fillRect(x, J_FLOOR - 40 - h, w, h + 40);
        g.fillStyle = 'rgba(255,214,120,0.8)';
        for (let r = 0; r < 6; r++) {
          for (let c = 0; c < 3; c++) {
            if (jetHash(i * 31 + r * 7 + c) < 0.3 && r * 12 + 10 < h) g.fillRect(x + 6 + c * 10, J_FLOOR - 32 - h + r * 12, 4, 5);
          }
        }
      }
    } else {
      layer(0.08, 230, 70, 20, 120, 47, th.far);
      g.fillStyle = this.grad('haze', (c) => {
        const h = c.createLinearGradient(0, 160, 0, J_FLOOR);
        h.addColorStop(0, 'rgba(255,255,255,0)');
        h.addColorStop(1, 'rgba(255,255,255,0.3)');
        return h;
      });
      g.fillRect(0, 160, JW, J_FLOOR - 160);
      layer(0.2, 268, 40, 14, 80, 31, th.far2);
    }
  }

  drawHangarBack(g, th) {
    const off = this.cam * 0.25;
    g.fillStyle = th.far;
    g.fillRect(0, 30, JW, J_FLOOR - 30);
    g.strokeStyle = 'rgba(0,0,0,0.25)';
    g.lineWidth = 2;
    const i0 = Math.floor(off / 90);
    for (let i = i0; i < i0 + 9; i++) {
      const x = i * 90 - off;
      g.beginPath();
      g.moveTo(x, 30);
      g.lineTo(x, J_FLOOR);
      g.stroke();
      g.fillStyle = 'rgba(150,200,255,0.18)';
      g.fillRect(x + 14, 60, 62, 40);
      g.fillStyle = 'rgba(255,255,255,0.06)';
      g.fillRect(x + 14, 60, 62, 8);
    }
    g.fillStyle = th.far2;
    g.fillRect(0, 0, JW, 30);
    const toff = this.cam * 0.4;
    g.strokeStyle = '#59636f';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(0, 30);
    g.lineTo(JW, 30);
    g.moveTo(0, 6);
    g.lineTo(JW, 6);
    const t0 = Math.floor(toff / 40);
    for (let i = t0; i < t0 + 18; i++) {
      const x = i * 40 - toff;
      g.moveTo(x, 30);
      g.lineTo(x + (i % 2 ? 40 : 0), 6);
    }
    g.stroke();
    const l0 = Math.floor(toff / 200);
    for (let i = l0; i < l0 + 5; i++) {
      const x = i * 200 - toff + 60;
      g.fillStyle = '#2b323b';
      g.fillRect(x - 12, 30, 24, 8);
      g.fillStyle = 'rgba(255,240,190,0.16)';
      g.beginPath();
      g.moveTo(x - 10, 38);
      g.lineTo(x + 10, 38);
      g.lineTo(x + 70, J_FLOOR);
      g.lineTo(x - 70, J_FLOOR);
      g.closePath();
      g.fill();
      g.fillStyle = '#fff3c4';
      g.fillRect(x - 9, 36, 18, 3);
    }
  }

  drawMid(g, th, key) {
    const off = this.cam * 0.55;
    const i0 = Math.floor(off / 170) - 1;
    for (let i = i0; i < i0 + 7; i++) {
      const h = jetHash(i * 13 + key.length);
      const x = i * 170 - off + jetHash(i * 5 + 1) * 70;
      g.save();
      g.translate(x, J_FLOOR - 4);
      if (key === 'jungle') {
        if (h < 0.55) this.drawPalm(g, th, i);
        else if (h < 0.8) this.drawBush(g, '#2f5a28');
        else this.drawSandbags(g);
      } else if (key === 'camp') {
        if (h < 0.3) this.drawTower(g, '#6b5a3e', false);
        else if (h < 0.55) this.drawTent(g, '#6f7d4a', '#56613a');
        else if (h < 0.8) this.drawFence(g, '#5a4a32', true);
        else this.drawPalm(g, th, i);
      } else if (key === 'hangar') {
        if (h < 0.45) this.drawCrates(g, i);
        else if (h < 0.75) this.drawBarrels(g);
        else this.drawPillar(g);
      } else if (h < 0.35) {
        this.drawTower(g, '#1f2740', true, i);
      } else if (h < 0.7) {
        this.drawFence(g, '#262f4a', true);
      } else {
        this.drawTent(g, '#1d2a3f', '#152033');
      }
      g.restore();
    }
  }

  drawPalm(g, th, i) {
    const lean = (jetHash(i + 77) - 0.5) * 30;
    g.strokeStyle = '#6b4f2e';
    g.lineWidth = 9;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(lean * 0.3, -70, lean, -140);
    g.stroke();
    g.strokeStyle = '#4e3a21';
    g.lineWidth = 2;
    for (let k = 1; k < 9; k++) {
      const f = k / 9;
      const x = lean * f * f;
      const y = -140 * f;
      g.beginPath();
      g.moveTo(x - 4, y);
      g.lineTo(x + 4, y + 3);
      g.stroke();
    }
    g.save();
    g.translate(lean, -140);
    const sway = Math.sin(this.t * 1.3 + i) * 0.05;
    for (let k = 0; k < 7; k++) {
      const a = -Math.PI / 2 + (k - 3) * 0.55 + sway;
      g.save();
      g.rotate(a + Math.PI / 2);
      g.fillStyle = k % 2 ? '#2f5a28' : '#3d7233';
      g.beginPath();
      g.moveTo(0, 0);
      g.quadraticCurveTo(26, -20, 58, 8);
      g.quadraticCurveTo(28, -6, 0, 0);
      g.fill();
      g.restore();
    }
    g.fillStyle = '#5a3f22';
    g.beginPath();
    g.arc(-4, 6, 5, 0, Math.PI * 2);
    g.arc(5, 7, 5, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  drawBush(g, color) {
    g.fillStyle = color;
    g.beginPath();
    g.arc(-24, -10, 16, 0, Math.PI * 2);
    g.arc(0, -20, 22, 0, Math.PI * 2);
    g.arc(26, -10, 16, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(255,255,255,0.12)';
    g.beginPath();
    g.arc(-4, -28, 10, 0, Math.PI * 2);
    g.fill();
  }

  drawSandbags(g) {
    for (const [x, y] of [[-40, -12], [-12, -12], [16, -12], [-26, -26], [2, -26]]) {
      jetRound(g, x, y, 30, 14, 7);
      g.fillStyle = '#b39a6a';
      g.fill();
      g.strokeStyle = '#6b5636';
      g.lineWidth = 2;
      g.stroke();
    }
  }

  drawTower(g, color, night, i) {
    g.strokeStyle = color;
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(-26, 0);
    g.lineTo(-18, -110);
    g.moveTo(26, 0);
    g.lineTo(18, -110);
    g.moveTo(-24, -30);
    g.lineTo(22, -70);
    g.moveTo(24, -30);
    g.lineTo(-22, -70);
    g.stroke();
    g.fillStyle = color;
    g.fillRect(-30, -140, 60, 32);
    g.beginPath();
    g.moveTo(-38, -140);
    g.lineTo(0, -164);
    g.lineTo(38, -140);
    g.closePath();
    g.fill();
    g.fillStyle = night ? '#ffe9a0' : 'rgba(0,0,0,0.35)';
    g.fillRect(-22, -134, 44, 12);
    if (night) {
      const a = Math.sin(this.t * 0.7 + (i || 0)) * 0.7 - Math.PI / 2;
      g.save();
      g.translate(0, -128);
      g.rotate(a);
      const beam = this.grad('beam', (c) => {
        const b = c.createLinearGradient(0, 0, 0, -300);
        b.addColorStop(0, 'rgba(255,245,200,0.45)');
        b.addColorStop(1, 'rgba(255,245,200,0)');
        return b;
      });
      g.fillStyle = beam;
      g.beginPath();
      g.moveTo(-6, 0);
      g.lineTo(-60, -300);
      g.lineTo(60, -300);
      g.lineTo(6, 0);
      g.closePath();
      g.fill();
      g.restore();
    }
  }

  drawTent(g, a, b) {
    g.fillStyle = a;
    g.beginPath();
    g.moveTo(-50, 0);
    g.lineTo(-10, -56);
    g.lineTo(40, -56);
    g.lineTo(60, 0);
    g.closePath();
    g.fill();
    g.fillStyle = b;
    g.beginPath();
    g.moveTo(-50, 0);
    g.lineTo(-10, -56);
    g.lineTo(10, 0);
    g.closePath();
    g.fill();
    g.fillStyle = 'rgba(0,0,0,0.35)';
    g.beginPath();
    g.moveTo(-22, 0);
    g.lineTo(-10, -30);
    g.lineTo(2, 0);
    g.closePath();
    g.fill();
  }

  drawFence(g, color, lamp) {
    g.strokeStyle = color;
    g.lineWidth = 4;
    g.beginPath();
    for (const x of [-60, -20, 20, 60]) {
      g.moveTo(x, 0);
      g.lineTo(x, -56);
    }
    g.stroke();
    g.lineWidth = 1.5;
    g.beginPath();
    for (const y of [-14, -28, -42, -54]) {
      g.moveTo(-64, y);
      g.lineTo(64, y);
    }
    g.stroke();
    if (lamp) {
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(84, 0);
      g.lineTo(84, -90);
      g.lineTo(96, -90);
      g.stroke();
      g.fillStyle = '#ffe9a0';
      g.beginPath();
      g.arc(98, -86, 4, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = 'rgba(255,233,160,0.18)';
      g.beginPath();
      g.moveTo(94, -84);
      g.lineTo(130, 0);
      g.lineTo(66, 0);
      g.closePath();
      g.fill();
    }
  }

  drawCrates(g, i) {
    const n = 1 + Math.floor(jetHash(i + 9) * 3);
    for (let k = 0; k < n; k++) {
      const x = -40 + k * 40;
      const y = -38;
      g.fillStyle = '#5b5040';
      g.fillRect(x, y, 38, 38);
      g.strokeStyle = '#3c342a';
      g.lineWidth = 2;
      g.strokeRect(x + 1, y + 1, 36, 36);
      g.beginPath();
      g.moveTo(x + 2, y + 2);
      g.lineTo(x + 36, y + 36);
      g.stroke();
    }
    if (n > 1) {
      g.fillStyle = '#665a48';
      g.fillRect(-20, -76, 38, 38);
      g.strokeStyle = '#3c342a';
      g.strokeRect(-19, -75, 36, 36);
    }
  }

  drawBarrels(g) {
    for (const x of [-30, 0, 30]) {
      const grd = this.grad('barrel', (c) => {
        const b = c.createLinearGradient(-13, 0, 13, 0);
        b.addColorStop(0, '#3f4b2c');
        b.addColorStop(0.4, '#6f8048');
        b.addColorStop(1, '#2e3820');
        return b;
      });
      g.save();
      g.translate(x, 0);
      g.fillStyle = grd;
      g.fillRect(-13, -40, 26, 40);
      g.fillStyle = 'rgba(0,0,0,0.35)';
      g.fillRect(-13, -30, 26, 3);
      g.fillRect(-13, -12, 26, 3);
      g.restore();
    }
  }

  drawPillar(g) {
    g.fillStyle = '#3a424c';
    g.fillRect(-14, -300, 28, 300);
    g.fillStyle = '#f2c230';
    for (let y = -40; y < 0; y += 16) {
      g.beginPath();
      g.moveTo(-14, y);
      g.lineTo(-14 + 10, y);
      g.lineTo(14, y + 8);
      g.lineTo(14, y + 16);
      g.closePath();
      g.fill();
    }
  }

  drawGround(g, th, key) {
    g.fillStyle = th.ground;
    g.fillRect(-20, J_FLOOR, JW + 40, JH - J_FLOOR + 20);
    g.fillStyle = this.grad('gshade', (c) => {
      const s = c.createLinearGradient(0, J_FLOOR, 0, JH);
      s.addColorStop(0, 'rgba(0,0,0,0)');
      s.addColorStop(1, 'rgba(0,0,0,0.35)');
      return s;
    });
    g.fillRect(-20, J_FLOOR, JW + 40, JH - J_FLOOR + 20);
    g.fillStyle = th.top;
    g.fillRect(-20, J_FLOOR, JW + 40, 5);
    const off = this.cam % 48;
    g.fillStyle = th.mark;
    for (let x = -off - 48; x < JW + 48; x += 48) {
      if (key === 'hangar') g.fillRect(x, J_FLOOR + 18, 26, 5);
      else if (key === 'night') g.fillRect(x, J_FLOOR + 22, 22, 3);
      else {
        g.fillRect(x, J_FLOOR + 14, 10, 3);
        g.fillRect(x + 24, J_FLOOR + 28, 7, 3);
      }
    }
    if (key === 'jungle' || key === 'camp') {
      g.fillStyle = th.top;
      const o2 = this.cam % 36;
      for (let x = -o2 - 36; x < JW + 36; x += 36) {
        g.beginPath();
        g.moveTo(x, J_FLOOR + 1);
        g.lineTo(x + 4, J_FLOOR - 7);
        g.lineTo(x + 7, J_FLOOR + 1);
        g.lineTo(x + 11, J_FLOOR - 5);
        g.lineTo(x + 14, J_FLOOR + 1);
        g.fill();
      }
    }
  }

  drawBestMark(g) {
    if (this.state !== 'play' && this.state !== 'paused') return;
    if (this.best < 20) return;
    const sx = this.best * J_PX_M - this.cam + J_HX;
    if (sx < -10 || sx > JW + 10) return;
    g.strokeStyle = 'rgba(255,214,90,0.85)';
    g.lineWidth = 3;
    g.setLineDash([10, 8]);
    g.beginPath();
    g.moveTo(sx, J_TOP);
    g.lineTo(sx, J_FLOOR);
    g.stroke();
    g.setLineDash([]);
    this.label(g, t('jetpack.record'), sx, J_TOP + 12, 12, '#ffd65a', '#3a2a00');
  }

  drawThings(g) {
    for (const s of this.stars) {
      const x = s.x - this.cam;
      if (x < -20 || x > JW + 20) continue;
      this.drawStar(g, x, s.y + Math.sin(this.t * 3 + s.ph) * 2, 9, Math.sin(this.t * 2 + s.ph) * 0.2);
    }
    for (const o of this.obs) {
      const x = o.x - this.cam;
      if (x < -120 || x > JW + 120) continue;
      if (o.type === 'laser') this.drawLaser(g, o);
      else if (o.type === 'mine') this.drawMine(g, x, o.y);
      else if (o.type === 'crate') this.drawCrate(g, x, o.y + Math.sin(this.t * 2 + o.ph) * 8);
    }
  }

  drawStar(g, x, y, r, rot) {
    g.save();
    g.translate(x, y);
    g.fillStyle = this.grad('star', (c) => {
      const s = c.createRadialGradient(-3, -4, 1, 0, 0, 11);
      s.addColorStop(0, '#fffbe0');
      s.addColorStop(0.45, '#ffcf3a');
      s.addColorStop(1, '#e09000');
      return s;
    });
    jetStarPath(g, 0, 0, r, r * 0.48, rot);
    g.fill();
    g.strokeStyle = '#a86e00';
    g.lineWidth = 1.5;
    g.stroke();
    g.restore();
  }

  drawLaser(g, o) {
    const [ax, ay, bx, by] = this.laserEnds(o);
    const x1 = ax - this.cam;
    const x2 = bx - this.cam;
    const fl = 0.75 + 0.25 * Math.sin(this.t * 40 + o.x);
    g.lineCap = 'round';
    g.strokeStyle = 'rgba(255,50,50,' + (0.28 * fl).toFixed(2) + ')';
    g.lineWidth = 16;
    g.beginPath();
    g.moveTo(x1, ay);
    g.lineTo(x2, by);
    g.stroke();
    g.strokeStyle = 'rgba(255,90,90,0.85)';
    g.lineWidth = 6;
    g.stroke();
    g.strokeStyle = '#fff0f0';
    g.lineWidth = 2.2;
    g.stroke();
    for (const [x, y] of [[x1, ay], [x2, by]]) {
      g.save();
      g.translate(x, y);
      g.fillStyle = this.grad('post', (c) => {
        const p = c.createRadialGradient(-3, -3, 1, 0, 0, 11);
        p.addColorStop(0, '#d9dee5');
        p.addColorStop(0.6, '#7f8994');
        p.addColorStop(1, '#3a414a');
        return p;
      });
      g.beginPath();
      g.arc(0, 0, 10, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#262b31';
      g.lineWidth = 2;
      g.stroke();
      g.fillStyle = '#ff4040';
      g.beginPath();
      g.arc(0, 0, 4.5, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = 'rgba(255,255,255,0.8)';
      g.beginPath();
      g.arc(-1.5, -1.5, 1.5, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }
    if (o.w) {
      const cx = (x1 + x2) / 2;
      const cy = (ay + by) / 2;
      g.fillStyle = '#3a414a';
      g.beginPath();
      g.arc(cx, cy, 5, 0, Math.PI * 2);
      g.fill();
    }
  }

  drawMine(g, x, y) {
    g.fillStyle = 'rgba(0,0,0,0.3)';
    g.beginPath();
    g.ellipse(x, J_FLOOR + 2, 18, 4, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#4e5a34';
    g.beginPath();
    g.ellipse(x, y + 4, 15, 10, 0, Math.PI, 0);
    g.fill();
    g.strokeStyle = '#2a3119';
    g.lineWidth = 2;
    g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.18)';
    g.beginPath();
    g.ellipse(x - 5, y - 1, 5, 3, -0.4, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = Math.sin(this.t * 8 + x) > 0 ? '#ff3b3b' : '#6b1a1a';
    g.beginPath();
    g.arc(x, y - 6, 3, 0, Math.PI * 2);
    g.fill();
  }

  drawCrate(g, x, y) {
    g.strokeStyle = 'rgba(255,255,255,0.8)';
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(x - 13, y - 12);
    g.lineTo(x - 22, y - 34);
    g.moveTo(x + 13, y - 12);
    g.lineTo(x + 22, y - 34);
    g.moveTo(x, y - 12);
    g.lineTo(x, y - 40);
    g.stroke();
    g.fillStyle = '#ff8c42';
    g.beginPath();
    g.moveTo(x - 26, y - 32);
    g.quadraticCurveTo(x, y - 62, x + 26, y - 32);
    g.closePath();
    g.fill();
    g.fillStyle = '#fff4e6';
    g.beginPath();
    g.moveTo(x - 9, y - 39);
    g.quadraticCurveTo(x, y - 60, x + 9, y - 39);
    g.closePath();
    g.fill();
    jetRound(g, x - 15, y - 12, 30, 26, 4);
    g.fillStyle = '#6f7d4a';
    g.fill();
    g.strokeStyle = '#353d22';
    g.lineWidth = 2;
    g.stroke();
    g.fillStyle = '#353d22';
    g.fillRect(x - 15, y - 2, 30, 3);
    this.drawStar(g, x, y + 4, 6, 0);
  }

  drawHeroAll(g) {
    const flying = !this.grounded || this.boostEnd > 0;
    const sh = clamp(1 - (J_FLOOR - J_HALF - this.y) / 260, 0.25, 1);
    g.fillStyle = 'rgba(0,0,0,' + (0.3 * sh).toFixed(2) + ')';
    g.beginPath();
    g.ellipse(J_HX + 2, J_FLOOR + 3, 26 * sh, 5 * sh, 0, 0, Math.PI * 2);
    g.fill();
    if (this.invT > 0 && this.state === 'play' && Math.floor(this.t * 14) % 2) g.globalAlpha = 0.45;
    const kind = this.ride && this.ride.kind;
    if (this.state === 'dying' || this.state === 'over') {
      this.drawHero(g, J_HX, this.y, { rot: this.rot, flying: true, dead: true });
    } else if (kind === 'jeep') {
      this.drawJeep(g, J_HX, this.y);
    } else if (kind === 'heli') {
      this.drawHeli(g, J_HX, this.y);
    } else {
      this.drawHero(g, J_HX, this.y, { flying, rot: flying ? clamp(this.vy / 2600, -0.1, 0.15) : 0, thrust: this.hold || this.boostEnd > 0 });
    }
    g.globalAlpha = 1;
    if (this.shield && this.state === 'play') {
      const r = 34 + Math.sin(this.t * 5) * 2;
      g.fillStyle = 'rgba(158,231,255,0.18)';
      g.strokeStyle = 'rgba(190,240,255,0.85)';
      g.lineWidth = 2.5;
      g.beginPath();
      g.arc(J_HX + 2, this.y + (kind === 'jeep' ? 8 : 0), kind ? 44 : r, 0, Math.PI * 2);
      g.fill();
      g.stroke();
    }
  }

  drawHero(g, x, y, o) {
    const phase = this.t * 16;
    const bob = o.flying ? 0 : Math.abs(Math.sin(phase)) * -2;
    g.save();
    g.translate(x, y + bob);
    g.rotate(o.rot || 0);
    g.scale(0.5, 0.5);
    const skin = '#e2a37a';
    const skinLine = '#7a4a2c';
    const olive = '#6f7d4a';
    const oliveDark = '#353d22';
    // rocket pack
    for (const px of [-44, -28]) {
      g.fillStyle = this.grad('tank', (c) => {
        const tg = c.createLinearGradient(-44, 0, -12, 0);
        tg.addColorStop(0, '#4f5a33');
        tg.addColorStop(0.45, '#8e9e62');
        tg.addColorStop(1, '#4a5530');
        return tg;
      });
      jetRound(g, px, -8, 16, 46, 7);
      g.fill();
      g.strokeStyle = oliveDark;
      g.lineWidth = 2;
      g.stroke();
    }
    g.fillStyle = oliveDark;
    g.fillRect(-44, 4, 32, 6);
    g.fillStyle = '#3b3f44';
    g.fillRect(-40, 38, 9, 7);
    g.fillRect(-24, 38, 9, 7);
    if (o.thrust && !o.dead) {
      const fl = 0.8 + Math.random() * 0.4;
      for (const nx of [-35.5, -19.5]) {
        g.fillStyle = '#ff8a2a';
        g.beginPath();
        g.moveTo(nx - 6, 44);
        g.lineTo(nx, 44 + 34 * fl);
        g.lineTo(nx + 6, 44);
        g.fill();
        g.fillStyle = '#ffe58a';
        g.beginPath();
        g.moveTo(nx - 3, 44);
        g.lineTo(nx, 44 + 20 * fl);
        g.lineTo(nx + 3, 44);
        g.fill();
      }
    }
    // back arm
    g.fillStyle = skin;
    g.strokeStyle = skinLine;
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(-8, 6);
    g.quadraticCurveTo(-30, 14, -24, 40);
    g.lineTo(-12, 40);
    g.quadraticCurveTo(-14, 22, -4, 18);
    g.closePath();
    g.fill();
    g.stroke();
    // legs
    for (let k = 0; k < 2; k++) {
      let a;
      if (o.dead) a = k ? 0.5 : -0.3;
      else if (o.flying) a = k ? 0.35 : 0.12;
      else a = Math.sin(phase + k * Math.PI) * 0.75;
      g.save();
      g.translate(k ? 16 : 0, 36);
      g.rotate(a);
      jetRound(g, -6, -2, 12, 22, 4);
      g.fillStyle = '#4e5f2e';
      g.fill();
      g.strokeStyle = oliveDark;
      g.stroke();
      jetRound(g, -7, 16, 17, 9, 3);
      g.fillStyle = '#2b2b2b';
      g.fill();
      g.restore();
    }
    // torso: camouflage tank top
    g.beginPath();
    g.moveTo(-12, -6);
    g.quadraticCurveTo(6, -14, 26, -6);
    g.lineTo(30, 36);
    g.quadraticCurveTo(8, 44, -12, 36);
    g.closePath();
    g.fillStyle = this.grad('torso', (c) => {
      const tg = c.createLinearGradient(-12, -10, 30, 40);
      tg.addColorStop(0, '#93a660');
      tg.addColorStop(1, '#5d6e38');
      return tg;
    });
    g.fill();
    g.save();
    g.clip();
    g.fillStyle = '#4e5f2e';
    for (const [cx, cy, r] of [[0, 6, 5], [18, 18, 6], [4, 28, 4], [20, 2, 3], [-6, 20, 4]]) {
      g.beginPath();
      g.arc(cx, cy, r, 0, Math.PI * 2);
      g.fill();
    }
    g.fillStyle = '#a7b878';
    for (const [cx, cy, r] of [[12, 30, 3], [-4, -2, 3], [24, 28, 2.5]]) {
      g.beginPath();
      g.arc(cx, cy, r, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
    g.strokeStyle = oliveDark;
    g.lineWidth = 2;
    g.stroke();
    g.strokeStyle = '#c0c6cc';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(2, -6);
    g.quadraticCurveTo(10, 4, 18, -6);
    g.stroke();
    g.fillStyle = '#c0c6cc';
    g.fillRect(7, 1, 6, 8);
    // front arm
    g.fillStyle = skin;
    g.strokeStyle = skinLine;
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(26, 0);
    if (o.flying) {
      g.quadraticCurveTo(46, -4, 52, 12);
      g.lineTo(42, 18);
      g.quadraticCurveTo(36, 8, 24, 12);
    } else {
      const sw = Math.sin(phase) * 8;
      g.quadraticCurveTo(44, 6 + sw, 44, 24 + sw);
      g.lineTo(34, 26 + sw);
      g.quadraticCurveTo(34, 14, 24, 12);
    }
    g.closePath();
    g.fill();
    g.stroke();
    // neck and head
    g.fillStyle = skin;
    g.fillRect(2, -14, 14, 10);
    g.beginPath();
    g.ellipse(10, -30, 20, 20, 0, 0, Math.PI * 2);
    g.fill();
    g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.22)';
    g.beginPath();
    g.ellipse(4, -38, 9, 6, -0.4, 0, Math.PI * 2);
    g.fill();
    // ginger stubble
    g.fillStyle = 'rgba(196,104,58,0.8)';
    g.beginPath();
    g.moveTo(-8, -26);
    g.quadraticCurveTo(10, -10, 28, -26);
    g.quadraticCurveTo(28, -12, 10, -11);
    g.quadraticCurveTo(-8, -12, -8, -26);
    g.fill();
    // short dark hair
    g.fillStyle = '#3b2a1e';
    g.beginPath();
    g.moveTo(-10, -38);
    g.quadraticCurveTo(10, -60, 30, -38);
    g.lineTo(30, -32);
    g.lineTo(-10, -32);
    g.closePath();
    g.fill();
    // green bandana with fluttering tails
    const fl = Math.sin(this.t * 18) * 3;
    g.fillStyle = '#3f8f3a';
    g.strokeStyle = '#235a20';
    g.lineWidth = 2;
    jetRound(g, -11, -40, 42, 9, 3);
    g.fill();
    g.stroke();
    g.beginPath();
    g.moveTo(-10, -36);
    g.lineTo(-28, -44 + fl);
    g.lineTo(-24, -34 + fl);
    g.closePath();
    g.moveTo(-10, -34);
    g.lineTo(-26, -24 - fl);
    g.lineTo(-15, -30);
    g.closePath();
    g.fill();
    g.stroke();
    // dark glasses
    g.fillStyle = '#1e2328';
    jetRound(g, 6, -31, 26, 8, 3);
    g.fill();
    g.fillStyle = '#8fa0b0';
    g.fillRect(9, -30, 6, 2);
    // mouth
    g.strokeStyle = skinLine;
    g.lineWidth = 2;
    g.lineCap = 'round';
    g.beginPath();
    if (o.dead) {
      g.moveTo(12, -15);
      g.quadraticCurveTo(19, -19, 26, -15);
    } else {
      g.moveTo(12, -16);
      g.quadraticCurveTo(20, -12, 26, -17);
    }
    g.stroke();
    g.restore();
  }

  drawJeep(g, x, y) {
    g.save();
    g.beginPath();
    g.rect(x - 80, y - 90, 160, 98);
    g.clip();
    this.drawHero(g, x - 4, y - 2, { flying: true, rot: 0 });
    g.restore();
    const wy = y + 22;
    const spin = this.cam / 10;
    for (const wx of [x - 24, x + 26]) {
      g.fillStyle = '#1f2226';
      g.beginPath();
      g.arc(wx, wy, 11, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#8a929b';
      g.beginPath();
      g.arc(wx, wy, 5, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#5b6168';
      g.lineWidth = 2;
      g.beginPath();
      for (let k = 0; k < 3; k++) {
        const a = spin + (k * Math.PI * 2) / 3;
        g.moveTo(wx, wy);
        g.lineTo(wx + Math.cos(a) * 9, wy + Math.sin(a) * 9);
      }
      g.stroke();
    }
    g.save();
    g.translate(x, y);
    g.beginPath();
    g.moveTo(-44, 4);
    g.lineTo(18, 4);
    g.lineTo(26, -2);
    g.lineTo(46, 2);
    g.lineTo(48, 18);
    g.lineTo(-44, 18);
    g.closePath();
    g.fillStyle = this.grad('jeep', (c) => {
      const j = c.createLinearGradient(0, -4, 0, 20);
      j.addColorStop(0, '#8e9e62');
      j.addColorStop(1, '#4a5530');
      return j;
    });
    g.fill();
    g.strokeStyle = '#2c3319';
    g.lineWidth = 2;
    g.stroke();
    g.restore();
    g.strokeStyle = '#2c3319';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(x + 16, y + 4);
    g.lineTo(x + 10, y - 18);
    g.stroke();
    this.drawStar(g, x - 12, y + 11, 5, 0);
    g.fillStyle = '#ffe9a0';
    g.fillRect(x + 42, y + 4, 5, 5);
  }

  drawHeli(g, x, y) {
    g.fillStyle = '#5d6b3c';
    g.fillRect(x - 64, y - 3, 50, 7);
    const tr = Math.abs(Math.cos(this.t * 40));
    g.fillStyle = 'rgba(40,40,40,0.5)';
    g.beginPath();
    g.ellipse(x - 64, y, 3, 12 * tr + 2, 0, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#2c3319';
    g.lineWidth = 2.5;
    g.beginPath();
    g.moveTo(x - 18, y + 30);
    g.lineTo(x + 26, y + 30);
    g.moveTo(x - 10, y + 22);
    g.lineTo(x - 12, y + 30);
    g.moveTo(x + 16, y + 22);
    g.lineTo(x + 18, y + 30);
    g.stroke();
    g.fillStyle = this.grad('heli', (c) => {
      const h = c.createRadialGradient(-6, -10, 4, 0, 0, 34);
      h.addColorStop(0, '#9fb070');
      h.addColorStop(1, '#46522c');
      return h;
    });
    g.save();
    g.translate(x, y + 6);
    g.beginPath();
    g.ellipse(0, 0, 30, 19, 0, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#2c3319';
    g.lineWidth = 2;
    g.stroke();
    g.restore();
    g.save();
    g.beginPath();
    g.ellipse(x + 12, y - 2, 18, 16, 0, 0, Math.PI * 2);
    g.clip();
    g.fillStyle = 'rgba(170,225,255,0.55)';
    g.fillRect(x - 10, y - 20, 44, 40);
    this.drawHero(g, x + 4, y + 22, { flying: true, rot: 0 });
    g.restore();
    g.strokeStyle = 'rgba(255,255,255,0.8)';
    g.lineWidth = 2;
    g.beginPath();
    g.ellipse(x + 12, y - 2, 18, 16, 0, 0, Math.PI * 2);
    g.stroke();
    g.strokeStyle = '#2c3319';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(x, y - 12);
    g.lineTo(x, y - 22);
    g.stroke();
    const rr = Math.abs(Math.cos(this.t * 30));
    g.fillStyle = 'rgba(30,30,30,0.55)';
    g.beginPath();
    g.ellipse(x, y - 23, 50 * rr + 6, 2.5, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(30,30,30,0.18)';
    g.beginPath();
    g.ellipse(x, y - 23, 54, 4, 0, 0, Math.PI * 2);
    g.fill();
  }

  drawMissiles(g) {
    for (const ms of this.missiles) {
      if (ms.t < 0) continue;
      if (ms.phase === 'warn') {
        const late = ms.t > 0.9;
        if (!late && Math.floor(ms.t * 8) % 2) continue;
        const r = late ? 17 : 14;
        g.fillStyle = late ? '#ff3b2f' : '#e84a3c';
        g.beginPath();
        g.arc(JW - 26, ms.y, r, 0, Math.PI * 2);
        g.fill();
        g.strokeStyle = '#ffffff';
        g.lineWidth = 3;
        g.stroke();
        g.fillStyle = '#ffffff';
        g.fillRect(JW - 28.5, ms.y - 10, 5, 12);
        g.fillRect(JW - 28.5, ms.y + 5, 5, 5);
        continue;
      }
      const x = ms.x;
      const y = ms.y;
      const fl = 0.7 + Math.random() * 0.5;
      g.fillStyle = '#ff9a3c';
      g.beginPath();
      g.moveTo(x + 38, y - 5);
      g.lineTo(x + 38 + 26 * fl, y);
      g.lineTo(x + 38, y + 5);
      g.fill();
      g.fillStyle = '#ffe08a';
      g.beginPath();
      g.moveTo(x + 38, y - 3);
      g.lineTo(x + 38 + 14 * fl, y);
      g.lineTo(x + 38, y + 3);
      g.fill();
      g.fillStyle = '#4a5530';
      g.beginPath();
      g.moveTo(x + 28, y - 6);
      g.lineTo(x + 40, y - 13);
      g.lineTo(x + 40, y + 13);
      g.lineTo(x + 28, y + 6);
      g.closePath();
      g.fill();
      g.fillStyle = this.grad('missile', (c) => {
        const m = c.createLinearGradient(0, -6, 0, 6);
        m.addColorStop(0, '#e8ecef');
        m.addColorStop(0.5, '#9aa3ad');
        m.addColorStop(1, '#4f5760');
        return m;
      });
      g.save();
      g.translate(0, y);
      jetRound(g, x, -6, 38, 12, 5);
      g.fill();
      g.restore();
      g.fillStyle = '#e03131';
      g.beginPath();
      g.moveTo(x + 2, y - 6);
      g.lineTo(x - 10, y);
      g.lineTo(x + 2, y + 6);
      g.closePath();
      g.fill();
      g.fillStyle = '#ffd43b';
      g.fillRect(x + 12, y - 6, 3, 12);
    }
  }

  drawParts(g) {
    for (const p of this.parts) {
      const x = p.x - this.cam;
      if (x < -60 || x > JW + 60) continue;
      const k = p.age / p.life;
      if (p.kind === 'flame') {
        g.fillStyle = k < 0.3 ? '#ffe58a' : k < 0.6 ? '#ff9a3c' : 'rgba(200,70,30,0.6)';
        g.beginPath();
        g.arc(x, p.y, p.size * (1 - k * 0.7), 0, Math.PI * 2);
        g.fill();
      } else if (p.kind === 'tracer') {
        g.strokeStyle = 'rgba(255,230,140,0.9)';
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(x, p.y);
        g.lineTo(x - p.vx * 0.02, p.y - p.vy * 0.02);
        g.stroke();
      } else if (p.kind === 'shell') {
        g.save();
        g.translate(x, p.y);
        g.rotate(p.rot);
        g.fillStyle = '#d9a43a';
        g.fillRect(-3, -1.5, 6, 3);
        g.restore();
      } else if (p.kind === 'smoke' || p.kind === 'dust') {
        g.fillStyle = p.kind === 'dust' ? 'rgba(190,170,130,' + (0.5 * (1 - k)).toFixed(2) + ')' : 'rgba(110,110,110,' + (0.45 * (1 - k)).toFixed(2) + ')';
        g.beginPath();
        g.arc(x, p.y, p.size * (0.6 + k), 0, Math.PI * 2);
        g.fill();
      } else if (p.kind === 'spark') {
        g.fillStyle = p.color || '#ffd36b';
        g.globalAlpha = 1 - k;
        g.fillRect(x - p.size / 2, p.y - p.size / 2, p.size, p.size);
        g.globalAlpha = 1;
      } else if (p.kind === 'twinkle') {
        g.strokeStyle = 'rgba(255,245,190,' + (1 - k).toFixed(2) + ')';
        g.lineWidth = 2;
        const s = p.size * (0.5 + k);
        g.beginPath();
        g.moveTo(x - s, p.y);
        g.lineTo(x + s, p.y);
        g.moveTo(x, p.y - s);
        g.lineTo(x, p.y + s);
        g.stroke();
      } else if (p.kind === 'boom') {
        const r = p.size * (0.4 + k);
        const fire = g.createRadialGradient(x, p.y, 0, x, p.y, r);
        fire.addColorStop(0, 'rgba(255,250,210,' + (1 - k).toFixed(2) + ')');
        fire.addColorStop(0.4, 'rgba(255,160,50,' + (0.9 * (1 - k)).toFixed(2) + ')');
        fire.addColorStop(1, 'rgba(200,50,20,0)');
        g.fillStyle = fire;
        g.beginPath();
        g.arc(x, p.y, r, 0, Math.PI * 2);
        g.fill();
      }
    }
  }

  label(g, text, x, y, size, fill, stroke, align) {
    g.font = `800 ${size}px system-ui, -apple-system, "Segoe UI", sans-serif`;
    g.textAlign = align || 'center';
    g.textBaseline = 'middle';
    g.lineJoin = 'round';
    g.lineWidth = Math.max(3, size / 4);
    g.strokeStyle = stroke || '#1d2410';
    g.strokeText(text, x, y);
    g.fillStyle = fill || '#ffffff';
    g.fillText(text, x, y);
  }

  drawHud(g) {
    if (this.state === 'menu') return;
    const m = Math.floor(this.meters());
    const dist = nf(m) + ' ' + t('jetpack.m');
    g.font = '800 20px system-ui, -apple-system, "Segoe UI", sans-serif';
    const w1 = g.measureText(dist).width;
    g.font = '800 16px system-ui, -apple-system, "Segoe UI", sans-serif';
    const stars = nf(this.run.stars);
    const w2 = g.measureText(stars).width;
    const w = w1 + w2 + 64;
    g.fillStyle = 'rgba(0,0,0,0.38)';
    jetRound(g, 10, 10, w, 34, 10);
    g.fill();
    this.label(g, dist, 22, 27, 20, '#ffffff', '#1d2410', 'left');
    this.drawStar(g, 22 + w1 + 22, 27, 8, 0);
    this.label(g, stars, 22 + w1 + 36, 28, 16, '#ffe9a8', '#3a2a00', 'left');

    let rx = JW - 14;
    const icon = (draw, frac) => {
      g.fillStyle = 'rgba(0,0,0,0.38)';
      g.beginPath();
      g.arc(rx - 16, 27, 16, 0, Math.PI * 2);
      g.fill();
      draw(rx - 16, 27);
      if (frac != null) {
        g.strokeStyle = '#ffd65a';
        g.lineWidth = 3;
        g.beginPath();
        g.arc(rx - 16, 27, 16, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac);
        g.stroke();
      }
      rx -= 40;
    };
    if (this.shield) {
      icon((x, y) => {
        g.fillStyle = '#9ee7ff';
        g.beginPath();
        g.moveTo(x, y - 9);
        g.lineTo(x + 8, y - 5);
        g.quadraticCurveTo(x + 7, y + 6, x, y + 10);
        g.quadraticCurveTo(x - 7, y + 6, x - 8, y - 5);
        g.closePath();
        g.fill();
      });
    }
    if (this.magnetT > 0) {
      icon((x, y) => {
        g.strokeStyle = '#ff5a5a';
        g.lineWidth = 5;
        g.beginPath();
        g.arc(x, y - 1, 6, Math.PI, 0, true);
        g.stroke();
        g.fillStyle = '#e8ecef';
        g.fillRect(x - 8.5, y - 2, 5, 5);
        g.fillRect(x + 3.5, y - 2, 5, 5);
      }, this.magnetT / JET_MAGNET[this.save.upg.magnet]);
    }
    if (this.ride) {
      icon((x, y) => this.drawStar(g, x, y, 7, 0), this.rideT / JET_RIDE[this.save.upg.ride]);
    }

    if (this.banner > 0 && this.state === 'play') {
      const a = Math.min(1, this.banner, (2.4 - this.banner) * 4);
      g.globalAlpha = a;
      this.label(g, t('jetpack.zone', { n: this.zone + 1, name: t('jetpack.z.' + JET_ZONES[this.zone % 4]) }), JW / 2, 84, 26, '#ffd65a', '#2a1d00');
      g.globalAlpha = 1;
    }
    if (this.toastT > 0) {
      g.globalAlpha = Math.min(1, this.toastT * 2);
      this.label(g, this.toastText, JW / 2, 122, 18, '#c9ff9e', '#173a0c');
      g.globalAlpha = 1;
    }
    if (this.state === 'paused') {
      g.fillStyle = 'rgba(0,0,0,0.45)';
      g.fillRect(0, 0, JW, JH);
      this.label(g, t('jetpack.pause'), JW / 2, JH / 2 - 16, 34, '#ffd65a', '#2a1d00');
      this.label(g, t('jetpack.resume'), JW / 2, JH / 2 + 22, 16, '#ffffff', '#111');
    } else if (this.state === 'play' && m < 4 && !this.boostEnd) {
      this.label(g, t('jetpack.controls'), JW / 2, 150, 16, '#ffffff', '#1d2410');
    }
  }
}

const JET_I18N = {
  en: {
    'jetpack.name': 'Rocket Pack',
    'jetpack.desc': 'A commando on a rocket pack races through the jungle and a military base. Hold to fly, dodge lasers and missiles, grab stars, finish missions and rise in rank.',
    'jetpack.hint': 'Hold Space, ↑ or the screen to fly · Esc — back to games',
    'jetpack.controls': 'Hold to fly, let go to drop',
    'jetpack.play': 'Play', 'jetpack.shop': 'Shop', 'jetpack.again': 'Play again', 'jetpack.menu': 'Menu', 'jetpack.back': 'Back',
    'jetpack.m': 'm', 'jetpack.sec': 's', 'jetpack.yes': 'yes', 'jetpack.no': 'no',
    'jetpack.best': 'Best: {n} m', 'jetpack.balance': 'Stars: {n}', 'jetpack.got': 'Stars this run: {n}', 'jetpack.reward': 'Missions: +{n}',
    'jetpack.rank': 'Rank: {r}', 'jetpack.rankNext': 'next rank in {n} missions', 'jetpack.rankUp': 'New rank: {r}!',
    'jetpack.missions': 'Missions', 'jetpack.missionDone': 'Mission complete!',
    'jetpack.over': 'Run over', 'jetpack.newBest': 'New best!', 'jetpack.record': 'Best',
    'jetpack.zone': 'Zone {n} · {name}', 'jetpack.z.jungle': 'Jungle', 'jetpack.z.camp': 'Camp', 'jetpack.z.hangar': 'Hangar', 'jetpack.z.night': 'Night base',
    'jetpack.pause': 'Paused', 'jetpack.resume': 'Tap to continue',
    'jetpack.pick.shield': 'Shield!', 'jetpack.pick.magnet': 'Star magnet!', 'jetpack.pick.jeep': 'Jeep! Tap to jump', 'jetpack.pick.heli': 'Mini copter!',
    'jetpack.u.magnet': 'Magnet', 'jetpack.u.luck': 'Supplies', 'jetpack.u.ride': 'Vehicles', 'jetpack.u.start': 'Head start', 'jetpack.u.armor': 'Body armour',
    'jetpack.ud.magnet': 'Pulls stars in for longer', 'jetpack.ud.luck': 'Bonus crates come more often', 'jetpack.ud.ride': 'The jeep and copter last longer', 'jetpack.ud.start': 'Each run starts with a dash forward', 'jetpack.ud.armor': 'Each run starts with a shield',
    'jetpack.now': 'now: {v}', 'jetpack.max': 'Max',
    'jetpack.ms.dist': 'Fly {n} m in one run', 'jetpack.ms.stars': 'Collect {n} stars in one run', 'jetpack.ms.starsTotal': 'Collect {n} stars over all runs',
    'jetpack.ms.dodge': 'Dodge {n} missiles in one run', 'jetpack.ms.low': 'Fly {n} m just above the ground', 'jetpack.ms.high': 'Fly {n} m along the top edge',
    'jetpack.ms.walk': 'Run {n} m on foot at the start', 'jetpack.ms.rides': 'Jeep or copter rides: {n}', 'jetpack.ms.lasers': 'Fly past {n} lasers in one run',
    'jetpack.ms.noStars': 'Fly {n} m without taking a star', 'jetpack.ms.shields': 'Pick up shields: {n}',
    'jetpack.r0': 'Recruit', 'jetpack.r1': 'Private', 'jetpack.r2': 'Corporal', 'jetpack.r3': 'Sergeant', 'jetpack.r4': 'Staff sergeant',
    'jetpack.r5': 'Lieutenant', 'jetpack.r6': 'Captain', 'jetpack.r7': 'Major', 'jetpack.r8': 'Colonel', 'jetpack.r9': 'General',
  },
  ru: {
    'jetpack.name': 'Ракетный ранец',
    'jetpack.desc': 'Коммандос на ракетном ранце мчится через джунгли и военную базу. Держи — лети, уворачивайся от лазеров и ракет, собирай звёзды, выполняй задания и расти в звании.',
    'jetpack.hint': 'Держи пробел, ↑ или экран — полёт · Esc — к списку игр',
    'jetpack.controls': 'Держи — лети, отпусти — падай',
    'jetpack.play': 'Играть', 'jetpack.shop': 'Магазин', 'jetpack.again': 'Ещё раз', 'jetpack.menu': 'Меню', 'jetpack.back': 'Назад',
    'jetpack.m': 'м', 'jetpack.sec': 'с', 'jetpack.yes': 'есть', 'jetpack.no': 'нет',
    'jetpack.best': 'Рекорд: {n} м', 'jetpack.balance': 'Звёзды: {n}', 'jetpack.got': 'Звёзд за забег: {n}', 'jetpack.reward': 'За задания: +{n}',
    'jetpack.rank': 'Звание: {r}', 'jetpack.rankNext': 'до следующего заданий: {n}', 'jetpack.rankUp': 'Новое звание: {r}!',
    'jetpack.missions': 'Задания', 'jetpack.missionDone': 'Задание выполнено!',
    'jetpack.over': 'Забег окончен', 'jetpack.newBest': 'Новый рекорд!', 'jetpack.record': 'Рекорд',
    'jetpack.zone': 'Зона {n} · {name}', 'jetpack.z.jungle': 'Джунгли', 'jetpack.z.camp': 'Лагерь', 'jetpack.z.hangar': 'Ангар', 'jetpack.z.night': 'Ночная база',
    'jetpack.pause': 'Пауза', 'jetpack.resume': 'Нажми, чтобы продолжить',
    'jetpack.pick.shield': 'Щит!', 'jetpack.pick.magnet': 'Магнит для звёзд!', 'jetpack.pick.jeep': 'Джип! Нажимай — прыжок', 'jetpack.pick.heli': 'Мини-вертолёт!',
    'jetpack.u.magnet': 'Магнит', 'jetpack.u.luck': 'Снабжение', 'jetpack.u.ride': 'Техника', 'jetpack.u.start': 'Стартовый рывок', 'jetpack.u.armor': 'Бронежилет',
    'jetpack.ud.magnet': 'Дольше притягивает звёзды', 'jetpack.ud.luck': 'Ящики с бонусами чаще', 'jetpack.ud.ride': 'Джип и вертолёт служат дольше', 'jetpack.ud.start': 'Забег начинается с рывка вперёд', 'jetpack.ud.armor': 'Каждый забег начинается со щитом',
    'jetpack.now': 'сейчас: {v}', 'jetpack.max': 'Макс.',
    'jetpack.ms.dist': 'Пролети {n} м за один забег', 'jetpack.ms.stars': 'Собери {n} звёзд за один забег', 'jetpack.ms.starsTotal': 'Собери {n} звёзд за все забеги',
    'jetpack.ms.dodge': 'Увернись от {n} ракет за забег', 'jetpack.ms.low': 'Пролети {n} м у самой земли', 'jetpack.ms.high': 'Пролети {n} м у верхнего края',
    'jetpack.ms.walk': 'Пробеги {n} м по земле в начале забега', 'jetpack.ms.rides': 'Поездки на джипе или вертолёте: {n}', 'jetpack.ms.lasers': 'Пролети мимо {n} лазеров за забег',
    'jetpack.ms.noStars': 'Пролети {n} м, не взяв ни одной звезды', 'jetpack.ms.shields': 'Подбери щиты: {n}',
    'jetpack.r0': 'Новобранец', 'jetpack.r1': 'Рядовой', 'jetpack.r2': 'Ефрейтор', 'jetpack.r3': 'Сержант', 'jetpack.r4': 'Старшина',
    'jetpack.r5': 'Лейтенант', 'jetpack.r6': 'Капитан', 'jetpack.r7': 'Майор', 'jetpack.r8': 'Полковник', 'jetpack.r9': 'Генерал',
  },
  uk: {
    'jetpack.name': 'Ракетний ранець',
    'jetpack.desc': 'Командос на ракетному ранці мчить крізь джунглі й військову базу. Тримай — лети, ухиляйся від лазерів і ракет, збирай зірки, виконуй завдання й рости у званні.',
    'jetpack.hint': 'Тримай пробіл, ↑ або екран — політ · Esc — до списку ігор',
    'jetpack.controls': 'Тримай — лети, відпусти — падай',
    'jetpack.play': 'Грати', 'jetpack.shop': 'Магазин', 'jetpack.again': 'Ще раз', 'jetpack.menu': 'Меню', 'jetpack.back': 'Назад',
    'jetpack.m': 'м', 'jetpack.sec': 'с', 'jetpack.yes': 'є', 'jetpack.no': 'немає',
    'jetpack.best': 'Рекорд: {n} м', 'jetpack.balance': 'Зірки: {n}', 'jetpack.got': 'Зірок за забіг: {n}', 'jetpack.reward': 'За завдання: +{n}',
    'jetpack.rank': 'Звання: {r}', 'jetpack.rankNext': 'до наступного завдань: {n}', 'jetpack.rankUp': 'Нове звання: {r}!',
    'jetpack.missions': 'Завдання', 'jetpack.missionDone': 'Завдання виконано!',
    'jetpack.over': 'Забіг завершено', 'jetpack.newBest': 'Новий рекорд!', 'jetpack.record': 'Рекорд',
    'jetpack.zone': 'Зона {n} · {name}', 'jetpack.z.jungle': 'Джунглі', 'jetpack.z.camp': 'Табір', 'jetpack.z.hangar': 'Ангар', 'jetpack.z.night': 'Нічна база',
    'jetpack.pause': 'Пауза', 'jetpack.resume': 'Натисни, щоб продовжити',
    'jetpack.pick.shield': 'Щит!', 'jetpack.pick.magnet': 'Магніт для зірок!', 'jetpack.pick.jeep': 'Джип! Натискай — стрибок', 'jetpack.pick.heli': 'Міні-гелікоптер!',
    'jetpack.u.magnet': 'Магніт', 'jetpack.u.luck': 'Постачання', 'jetpack.u.ride': 'Техніка', 'jetpack.u.start': 'Стартовий ривок', 'jetpack.u.armor': 'Бронежилет',
    'jetpack.ud.magnet': 'Довше притягує зірки', 'jetpack.ud.luck': 'Ящики з бонусами частіше', 'jetpack.ud.ride': 'Джип і гелікоптер служать довше', 'jetpack.ud.start': 'Забіг починається з ривка вперед', 'jetpack.ud.armor': 'Кожен забіг починається зі щитом',
    'jetpack.now': 'зараз: {v}', 'jetpack.max': 'Макс.',
    'jetpack.ms.dist': 'Пролети {n} м за один забіг', 'jetpack.ms.stars': 'Збери {n} зірок за один забіг', 'jetpack.ms.starsTotal': 'Збери {n} зірок за всі забіги',
    'jetpack.ms.dodge': 'Ухились від {n} ракет за забіг', 'jetpack.ms.low': 'Пролети {n} м біля самої землі', 'jetpack.ms.high': 'Пролети {n} м біля верхнього краю',
    'jetpack.ms.walk': 'Пробіжи {n} м по землі на початку забігу', 'jetpack.ms.rides': 'Поїздки на джипі або гелікоптері: {n}', 'jetpack.ms.lasers': 'Пролети повз {n} лазерів за забіг',
    'jetpack.ms.noStars': 'Пролети {n} м, не взявши жодної зірки', 'jetpack.ms.shields': 'Підбери щити: {n}',
    'jetpack.r0': 'Новобранець', 'jetpack.r1': 'Рядовий', 'jetpack.r2': 'Єфрейтор', 'jetpack.r3': 'Сержант', 'jetpack.r4': 'Старшина',
    'jetpack.r5': 'Лейтенант', 'jetpack.r6': 'Капітан', 'jetpack.r7': 'Майор', 'jetpack.r8': 'Полковник', 'jetpack.r9': 'Генерал',
  },
  de: {
    'jetpack.name': 'Raketenrucksack',
    'jetpack.desc': 'Ein Kommando-Held mit Raketenrucksack rast durch Dschungel und Militärbasis. Halten zum Fliegen, Lasern und Raketen ausweichen, Sterne sammeln, Aufträge erfüllen und befördert werden.',
    'jetpack.hint': 'Leertaste, ↑ oder Bildschirm halten — fliegen · Esc — zur Spieleliste',
    'jetpack.controls': 'Halten — fliegen, loslassen — fallen',
    'jetpack.play': 'Spielen', 'jetpack.shop': 'Laden', 'jetpack.again': 'Nochmal', 'jetpack.menu': 'Menü', 'jetpack.back': 'Zurück',
    'jetpack.m': 'm', 'jetpack.sec': 's', 'jetpack.yes': 'ja', 'jetpack.no': 'nein',
    'jetpack.best': 'Rekord: {n} m', 'jetpack.balance': 'Sterne: {n}', 'jetpack.got': 'Sterne in diesem Lauf: {n}', 'jetpack.reward': 'Aufträge: +{n}',
    'jetpack.rank': 'Rang: {r}', 'jetpack.rankNext': 'nächster Rang in {n} Aufträgen', 'jetpack.rankUp': 'Neuer Rang: {r}!',
    'jetpack.missions': 'Aufträge', 'jetpack.missionDone': 'Auftrag erfüllt!',
    'jetpack.over': 'Lauf beendet', 'jetpack.newBest': 'Neuer Rekord!', 'jetpack.record': 'Rekord',
    'jetpack.zone': 'Zone {n} · {name}', 'jetpack.z.jungle': 'Dschungel', 'jetpack.z.camp': 'Lager', 'jetpack.z.hangar': 'Hangar', 'jetpack.z.night': 'Nachtbasis',
    'jetpack.pause': 'Pause', 'jetpack.resume': 'Tippen zum Weiterspielen',
    'jetpack.pick.shield': 'Schild!', 'jetpack.pick.magnet': 'Sternmagnet!', 'jetpack.pick.jeep': 'Jeep! Tippen zum Springen', 'jetpack.pick.heli': 'Mini-Hubschrauber!',
    'jetpack.u.magnet': 'Magnet', 'jetpack.u.luck': 'Nachschub', 'jetpack.u.ride': 'Fahrzeuge', 'jetpack.u.start': 'Startschub', 'jetpack.u.armor': 'Schutzweste',
    'jetpack.ud.magnet': 'Zieht Sterne länger an', 'jetpack.ud.luck': 'Bonuskisten kommen öfter', 'jetpack.ud.ride': 'Jeep und Hubschrauber halten länger', 'jetpack.ud.start': 'Jeder Lauf beginnt mit einem Schub nach vorn', 'jetpack.ud.armor': 'Jeder Lauf beginnt mit Schild',
    'jetpack.now': 'jetzt: {v}', 'jetpack.max': 'Max.',
    'jetpack.ms.dist': 'Fliege {n} m in einem Lauf', 'jetpack.ms.stars': 'Sammle {n} Sterne in einem Lauf', 'jetpack.ms.starsTotal': 'Sammle insgesamt {n} Sterne',
    'jetpack.ms.dodge': 'Weiche {n} Raketen in einem Lauf aus', 'jetpack.ms.low': 'Fliege {n} m dicht über dem Boden', 'jetpack.ms.high': 'Fliege {n} m am oberen Rand',
    'jetpack.ms.walk': 'Laufe am Start {n} m zu Fuß', 'jetpack.ms.rides': 'Fahrten mit Jeep oder Hubschrauber: {n}', 'jetpack.ms.lasers': 'Fliege an {n} Lasern in einem Lauf vorbei',
    'jetpack.ms.noStars': 'Fliege {n} m, ohne einen Stern zu nehmen', 'jetpack.ms.shields': 'Schilde aufsammeln: {n}',
    'jetpack.r0': 'Rekrut', 'jetpack.r1': 'Soldat', 'jetpack.r2': 'Gefreiter', 'jetpack.r3': 'Unteroffizier', 'jetpack.r4': 'Feldwebel',
    'jetpack.r5': 'Leutnant', 'jetpack.r6': 'Hauptmann', 'jetpack.r7': 'Major', 'jetpack.r8': 'Oberst', 'jetpack.r9': 'General',
  },
  fr: {
    'jetpack.name': 'Sac-fusée',
    'jetpack.desc': 'Un commando équipé d’un sac-fusée fonce à travers la jungle et une base militaire. Maintiens pour voler, évite lasers et missiles, ramasse des étoiles, remplis des missions et monte en grade.',
    'jetpack.hint': 'Maintiens Espace, ↑ ou l’écran pour voler · Échap — liste des jeux',
    'jetpack.controls': 'Maintiens pour voler, relâche pour descendre',
    'jetpack.play': 'Jouer', 'jetpack.shop': 'Boutique', 'jetpack.again': 'Rejouer', 'jetpack.menu': 'Menu', 'jetpack.back': 'Retour',
    'jetpack.m': 'm', 'jetpack.sec': 's', 'jetpack.yes': 'oui', 'jetpack.no': 'non',
    'jetpack.best': 'Record : {n} m', 'jetpack.balance': 'Étoiles : {n}', 'jetpack.got': 'Étoiles de la course : {n}', 'jetpack.reward': 'Missions : +{n}',
    'jetpack.rank': 'Grade : {r}', 'jetpack.rankNext': 'grade suivant dans {n} missions', 'jetpack.rankUp': 'Nouveau grade : {r} !',
    'jetpack.missions': 'Missions', 'jetpack.missionDone': 'Mission accomplie !',
    'jetpack.over': 'Course terminée', 'jetpack.newBest': 'Nouveau record !', 'jetpack.record': 'Record',
    'jetpack.zone': 'Zone {n} · {name}', 'jetpack.z.jungle': 'Jungle', 'jetpack.z.camp': 'Camp', 'jetpack.z.hangar': 'Hangar', 'jetpack.z.night': 'Base de nuit',
    'jetpack.pause': 'Pause', 'jetpack.resume': 'Touche pour continuer',
    'jetpack.pick.shield': 'Bouclier !', 'jetpack.pick.magnet': 'Aimant à étoiles !', 'jetpack.pick.jeep': 'Jeep ! Touche pour sauter', 'jetpack.pick.heli': 'Mini-hélico !',
    'jetpack.u.magnet': 'Aimant', 'jetpack.u.luck': 'Ravitaillement', 'jetpack.u.ride': 'Véhicules', 'jetpack.u.start': 'Départ lancé', 'jetpack.u.armor': 'Gilet pare-balles',
    'jetpack.ud.magnet': 'Attire les étoiles plus longtemps', 'jetpack.ud.luck': 'Les caisses bonus arrivent plus souvent', 'jetpack.ud.ride': 'La jeep et l’hélico durent plus longtemps', 'jetpack.ud.start': 'Chaque course commence par un bond en avant', 'jetpack.ud.armor': 'Chaque course commence avec un bouclier',
    'jetpack.now': 'actuel : {v}', 'jetpack.max': 'Max.',
    'jetpack.ms.dist': 'Vole {n} m en une course', 'jetpack.ms.stars': 'Ramasse {n} étoiles en une course', 'jetpack.ms.starsTotal': 'Ramasse {n} étoiles au total',
    'jetpack.ms.dodge': 'Évite {n} missiles en une course', 'jetpack.ms.low': 'Vole {n} m au ras du sol', 'jetpack.ms.high': 'Vole {n} m le long du bord supérieur',
    'jetpack.ms.walk': 'Cours {n} m à pied au départ', 'jetpack.ms.rides': 'Trajets en jeep ou en hélico : {n}', 'jetpack.ms.lasers': 'Passe {n} lasers en une course',
    'jetpack.ms.noStars': 'Vole {n} m sans prendre d’étoile', 'jetpack.ms.shields': 'Boucliers ramassés : {n}',
    'jetpack.r0': 'Recrue', 'jetpack.r1': 'Soldat', 'jetpack.r2': 'Caporal', 'jetpack.r3': 'Sergent', 'jetpack.r4': 'Adjudant',
    'jetpack.r5': 'Lieutenant', 'jetpack.r6': 'Capitaine', 'jetpack.r7': 'Commandant', 'jetpack.r8': 'Colonel', 'jetpack.r9': 'Général',
  },
  es: {
    'jetpack.name': 'Mochila cohete',
    'jetpack.desc': 'Un comando con mochila cohete cruza la selva y una base militar. Mantén pulsado para volar, esquiva láseres y misiles, recoge estrellas, cumple misiones y asciende de rango.',
    'jetpack.hint': 'Mantén Espacio, ↑ o la pantalla para volar · Esc — lista de juegos',
    'jetpack.controls': 'Mantén para volar, suelta para caer',
    'jetpack.play': 'Jugar', 'jetpack.shop': 'Tienda', 'jetpack.again': 'Otra vez', 'jetpack.menu': 'Menú', 'jetpack.back': 'Volver',
    'jetpack.m': 'm', 'jetpack.sec': 's', 'jetpack.yes': 'sí', 'jetpack.no': 'no',
    'jetpack.best': 'Récord: {n} m', 'jetpack.balance': 'Estrellas: {n}', 'jetpack.got': 'Estrellas en la carrera: {n}', 'jetpack.reward': 'Misiones: +{n}',
    'jetpack.rank': 'Rango: {r}', 'jetpack.rankNext': 'siguiente rango en {n} misiones', 'jetpack.rankUp': '¡Nuevo rango: {r}!',
    'jetpack.missions': 'Misiones', 'jetpack.missionDone': '¡Misión cumplida!',
    'jetpack.over': 'Carrera terminada', 'jetpack.newBest': '¡Nuevo récord!', 'jetpack.record': 'Récord',
    'jetpack.zone': 'Zona {n} · {name}', 'jetpack.z.jungle': 'Selva', 'jetpack.z.camp': 'Campamento', 'jetpack.z.hangar': 'Hangar', 'jetpack.z.night': 'Base nocturna',
    'jetpack.pause': 'Pausa', 'jetpack.resume': 'Toca para seguir',
    'jetpack.pick.shield': '¡Escudo!', 'jetpack.pick.magnet': '¡Imán de estrellas!', 'jetpack.pick.jeep': '¡Jeep! Toca para saltar', 'jetpack.pick.heli': '¡Mini helicóptero!',
    'jetpack.u.magnet': 'Imán', 'jetpack.u.luck': 'Suministros', 'jetpack.u.ride': 'Vehículos', 'jetpack.u.start': 'Salida rápida', 'jetpack.u.armor': 'Chaleco antibalas',
    'jetpack.ud.magnet': 'Atrae estrellas durante más tiempo', 'jetpack.ud.luck': 'Las cajas de bonus salen más a menudo', 'jetpack.ud.ride': 'El jeep y el helicóptero duran más', 'jetpack.ud.start': 'Cada carrera empieza con un impulso', 'jetpack.ud.armor': 'Cada carrera empieza con escudo',
    'jetpack.now': 'ahora: {v}', 'jetpack.max': 'Máx.',
    'jetpack.ms.dist': 'Vuela {n} m en una carrera', 'jetpack.ms.stars': 'Recoge {n} estrellas en una carrera', 'jetpack.ms.starsTotal': 'Recoge {n} estrellas en total',
    'jetpack.ms.dodge': 'Esquiva {n} misiles en una carrera', 'jetpack.ms.low': 'Vuela {n} m a ras de suelo', 'jetpack.ms.high': 'Vuela {n} m junto al borde superior',
    'jetpack.ms.walk': 'Corre {n} m a pie al empezar', 'jetpack.ms.rides': 'Viajes en jeep o helicóptero: {n}', 'jetpack.ms.lasers': 'Pasa {n} láseres en una carrera',
    'jetpack.ms.noStars': 'Vuela {n} m sin coger ninguna estrella', 'jetpack.ms.shields': 'Escudos recogidos: {n}',
    'jetpack.r0': 'Recluta', 'jetpack.r1': 'Soldado', 'jetpack.r2': 'Cabo', 'jetpack.r3': 'Sargento', 'jetpack.r4': 'Brigada',
    'jetpack.r5': 'Teniente', 'jetpack.r6': 'Capitán', 'jetpack.r7': 'Comandante', 'jetpack.r8': 'Coronel', 'jetpack.r9': 'General',
  },
};
for (const l in JET_I18N) Object.assign(I18N[l], JET_I18N[l]);

const POSTERS = {
  jetpack: `<svg viewBox="0 0 680 383" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="pj-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9f5a"/><stop offset="1" stop-color="#ffe2a8"/></linearGradient>
    <radialGradient id="pj-sun"><stop offset=".35" stop-color="#fff0c2"/><stop offset="1" stop-color="#fff0c2" stop-opacity="0"/></radialGradient>
    <linearGradient id="pj-tank" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4f5a33"/><stop offset=".45" stop-color="#8e9e62"/><stop offset="1" stop-color="#4a5530"/></linearGradient>
  </defs>
  <rect width="680" height="383" fill="url(#pj-sky)"/>
  <circle cx="560" cy="78" r="90" fill="url(#pj-sun)"/><circle cx="560" cy="78" r="34" fill="#fff0c2"/>
  <path d="M0 200 Q70 150 140 180 T280 165 T420 178 T560 160 T680 172 V320 H0Z" fill="#a8c48f"/>
  <path d="M0 240 Q90 205 180 232 T350 222 T520 230 T680 218 V320 H0Z" fill="#7fa86a"/>
  <g fill="#2f5a28"><rect x="78" y="130" width="9" height="190"/><path d="M82 132 Q50 118 32 140 Q60 126 82 138 Q70 108 52 102 Q76 110 84 134 Q96 104 118 106 Q96 118 86 136 Q114 124 132 142 Q106 130 84 138Z"/><rect x="430" y="118" width="9" height="200"/><path d="M434 120 Q402 106 384 128 Q412 114 434 126 Q422 96 404 90 Q428 98 436 122 Q448 92 470 94 Q448 106 438 124 Q466 112 484 130 Q458 118 436 126Z"/></g>
  <g transform="translate(600 170)" fill="#6b5a3e"><rect x="-4" y="0" width="6" height="150"/><rect x="34" y="0" width="6" height="150"/><rect x="-10" y="-30" width="56" height="34" rx="3"/><path d="M-16 -30 L18 -52 L52 -30Z" fill="#4e412c"/></g>
  <rect x="0" y="318" width="680" height="65" fill="#8a7350"/><rect x="0" y="318" width="680" height="6" fill="#5f8f4a"/>
  <g fill="#b39a6a" stroke="#6b5636" stroke-width="2"><rect x="520" y="300" width="44" height="20" rx="9"/><rect x="560" y="300" width="44" height="20" rx="9"/><rect x="540" y="284" width="44" height="20" rx="9"/></g>
  <g stroke-linecap="round"><path d="M330 92 L410 250" stroke="#ff3232" stroke-opacity=".3" stroke-width="18"/><path d="M330 92 L410 250" stroke="#ff5a5a" stroke-width="7"/><path d="M330 92 L410 250" stroke="#fff0f0" stroke-width="2.5"/></g>
  <g fill="#7f8994" stroke="#262b31" stroke-width="3"><circle cx="330" cy="92" r="13"/><circle cx="410" cy="250" r="13"/></g><g fill="#ff4040"><circle cx="330" cy="92" r="6"/><circle cx="410" cy="250" r="6"/></g>
  <g fill="#ffcf3a" stroke="#a86e00" stroke-width="2" stroke-linejoin="round">${[[470, 96], [502, 84], [534, 80], [566, 84], [470, 128], [502, 116], [534, 112], [566, 116]].map(([x, y]) => `<path d="M${x} ${y - 12} l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1z"/>`).join('')}</g>
  <g transform="translate(636 200)"><circle r="20" fill="#e84a3c" stroke="#fff" stroke-width="4"/><rect x="-3" y="-11" width="6" height="13" fill="#fff"/><rect x="-3" y="5" width="6" height="6" fill="#fff"/></g>
  <ellipse cx="190" cy="322" rx="40" ry="7" fill="#000" opacity=".22"/>
  <g transform="translate(190 168) scale(1.25) rotate(-6)">
    <g stroke="#ffe08a" stroke-width="3" stroke-linecap="round"><path d="M-34 60 L-38 84"/><path d="M-22 62 L-20 90"/><path d="M-28 64 L-30 100"/></g>
    <path d="M-42 44 L-36 82 L-30 44Z" fill="#ff8a2a"/><path d="M-26 44 L-20 86 L-14 44Z" fill="#ff8a2a"/><path d="M-39 44 L-36 66 L-33 44Z" fill="#ffe58a"/><path d="M-23 44 L-20 70 L-17 44Z" fill="#ffe58a"/>
    <rect x="-44" y="-8" width="16" height="46" rx="7" fill="url(#pj-tank)" stroke="#353d22" stroke-width="2"/><rect x="-28" y="-8" width="16" height="46" rx="7" fill="url(#pj-tank)" stroke="#353d22" stroke-width="2"/><rect x="-44" y="4" width="32" height="6" fill="#353d22"/>
    <path d="M-8 6 Q-30 14 -24 40 L-12 40 Q-14 22 -4 18Z" fill="#e2a37a" stroke="#7a4a2c" stroke-width="2"/>
    <g transform="translate(0 36) rotate(7)"><rect x="-6" y="-2" width="12" height="22" rx="4" fill="#4e5f2e" stroke="#353d22" stroke-width="2"/><rect x="-7" y="16" width="17" height="9" rx="3" fill="#2b2b2b"/></g>
    <g transform="translate(16 36) rotate(20)"><rect x="-6" y="-2" width="12" height="22" rx="4" fill="#4e5f2e" stroke="#353d22" stroke-width="2"/><rect x="-7" y="16" width="17" height="9" rx="3" fill="#2b2b2b"/></g>
    <path d="M-12 -6 Q6 -14 26 -6 L30 36 Q8 44 -12 36Z" fill="#7d8f4e" stroke="#353d22" stroke-width="2"/>
    <g fill="#4e5f2e"><circle cx="0" cy="6" r="5"/><circle cx="18" cy="18" r="6"/><circle cx="4" cy="28" r="4"/><circle cx="20" cy="2" r="3"/></g>
    <path d="M2 -6 Q10 4 18 -6" fill="none" stroke="#c0c6cc" stroke-width="1.5"/><rect x="7" y="1" width="6" height="8" rx="1" fill="#c0c6cc"/>
    <path d="M26 0 Q46 -4 52 12 L42 18 Q36 8 24 12Z" fill="#e2a37a" stroke="#7a4a2c" stroke-width="2"/>
    <rect x="2" y="-14" width="14" height="10" fill="#e2a37a"/>
    <ellipse cx="10" cy="-30" rx="20" ry="20" fill="#e2a37a" stroke="#7a4a2c" stroke-width="2"/>
    <path d="M-8 -26 Q10 -10 28 -26 Q28 -12 10 -11 Q-8 -12 -8 -26Z" fill="#c4683a" opacity=".8"/>
    <path d="M-10 -38 Q10 -60 30 -38 L30 -32 L-10 -32Z" fill="#3b2a1e"/>
    <rect x="-11" y="-40" width="42" height="9" rx="3" fill="#3f8f3a" stroke="#235a20" stroke-width="2"/>
    <path d="M-10 -36 L-28 -46 L-24 -34Z M-10 -34 L-26 -22 L-15 -30Z" fill="#3f8f3a" stroke="#235a20" stroke-width="1.5"/>
    <rect x="6" y="-31" width="26" height="8" rx="3" fill="#1e2328"/><rect x="9" y="-30" width="6" height="2" fill="#8fa0b0"/>
    <path d="M12 -16 Q20 -12 26 -17" fill="none" stroke="#7a4a2c" stroke-width="2" stroke-linecap="round"/>
  </g>
</svg>`,
  plane: (() => {
    const px = (rows, pal, ox, oy) => rows.map((row, y) => [...row].map((ch, x) => (pal[ch] ? `<rect x="${ox + x}" y="${oy + y}" width="1" height="1" fill="${pal[ch]}"/>` : '')).join('')).join('');
    const bird = BIRD_BODY.map((row, y) => {
      const w = BIRD_WINGS[1][y - 3];
      return w ? row.slice(0, 1) + [...w].map((c, i) => (c === '.' ? row[1 + i] : c)).join('') + row.slice(1 + w.length) : row;
    });
    const sky = BIRD_THEMES.day.sky.map((c, i) => `<rect x="0" y="${i * 5}" width="80" height="5" fill="${c}"/>`).join('');
    const tower = (x, top, bottom) => `<rect x="${x}" y="0" width="10" height="${top}" fill="url(#pp-brick)"/><rect x="${x - 1}" y="${top}" width="12" height="3" fill="#a3b0bf" stroke="#3d4652" stroke-width=".4"/><rect x="${x - 1}" y="${top}" width="12" height="1" fill="#cfd8e3"/>` +
      `<rect x="${x - 1}" y="${bottom - 3}" width="12" height="3" fill="#a3b0bf" stroke="#3d4652" stroke-width=".4"/><rect x="${x - 1}" y="${bottom - 3}" width="12" height="1" fill="#cfd8e3"/><rect x="${x}" y="${bottom}" width="10" height="${37 - bottom}" fill="url(#pp-brick)"/>`;
    const digit = (d, ox, oy, col) => PIXEL_DIGITS[d].map((row, y) => [...row].map((c, x) => (c === '#' ? `<rect x="${ox + x}" y="${oy + y}" width="1" height="1" fill="${col}"/>` : '')).join('')).join('');
    return `<svg viewBox="0 0 80 45" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
  <defs><pattern id="pp-brick" width="6" height="4" patternUnits="userSpaceOnUse"><rect width="6" height="4" fill="#c85f3d"/><rect y="1.5" width="6" height=".5" fill="#8f3a24"/><rect y="3.5" width="6" height=".5" fill="#8f3a24"/><rect x="2" width=".5" height="1.5" fill="#8f3a24"/><rect x="5" y="2" width=".5" height="1.5" fill="#8f3a24"/></pattern></defs>
  ${sky}
  <circle cx="66" cy="9" r="4" fill="#fff3b0"/>
  <g fill="#fff"><rect x="8" y="7" width="12" height="2"/><rect x="10" y="5" width="7" height="2"/><rect x="40" y="10" width="10" height="2"/><rect x="42" y="8" width="5" height="2"/></g>
  <path d="M0 30 L6 26 L14 28 L22 24 L30 27 L38 25 L48 28 L58 23 L68 27 L80 25 V37 H0Z" fill="#b8e3d0"/>
  <path d="M0 33 L8 31 L18 32 L28 30 L38 32 L50 31 L62 32 L72 30 L80 31 V37 H0Z" fill="#86c97a"/>
  <g fill="#3f8f45"><rect x="12" y="28" width="3" height="3"/><rect x="33" y="27" width="3" height="4"/><rect x="66" y="27" width="3" height="3"/></g>
  ${tower(46, 10, 27)}${tower(72, 16, 31)}
  <rect x="0" y="37" width="80" height="8" fill="#ded08a"/><rect x="0" y="37" width="80" height="2" fill="#6cc644"/><rect x="0" y="37" width="80" height=".5" fill="#9be36b"/><rect x="0" y="39" width="80" height=".5" fill="#3a7d25"/>
  <g fill="#4fa832">${Array.from({ length: 14 }, (_, i) => `<rect x="${i * 6}" y="38" width="3" height=".6"/>`).join('')}</g>
  <g transform="translate(17 13) rotate(-12 8 6)">${px(bird, BIRD_PAL, 0, 0)}</g>
  <g fill="none" stroke="#fff" stroke-width=".6" opacity=".8"><path d="M10 22 h4 M8 25 h5 M11 28 h3"/></g>
  <g transform="translate(29 2)">${digit(1, 1, 1, '#3b2b20')}${digit(2, 6, 1, '#3b2b20')}${digit(1, 0, 0, '#fff')}${digit(2, 5, 0, '#fff')}</g>
</svg>`;
  })(),

  merge: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="pm-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5f3dc4"/><stop offset="1" stop-color="#e64980"/></linearGradient>
    <radialGradient id="pm-glow"><stop offset="0" stop-color="#fff3bf"/><stop offset="1" stop-color="#fff3bf" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="320" height="180" fill="url(#pm-bg)"/>
  <g opacity=".15" fill="#fff"><rect x="10" y="12" width="36" height="36" rx="8"/><rect x="270" y="120" width="40" height="40" rx="8"/><rect x="240" y="14" width="24" height="24" rx="6"/></g>
  <g font-family="Arial Rounded MT Bold, Arial, sans-serif" font-weight="900" text-anchor="middle" stroke="#2b2b40" stroke-width="3">
    <g transform="translate(58 112) rotate(-14)"><rect x="-26" y="-26" width="52" height="52" rx="12" fill="#ffffff"/><text y="12" font-size="32" fill="#495057" stroke="none">2</text></g>
    <g transform="translate(104 58) rotate(10)"><rect x="-26" y="-26" width="52" height="52" rx="12" fill="#74c0fc"/><text y="12" font-size="32" fill="#fff" stroke="none">4</text></g>
    <g transform="translate(250 66) rotate(-8)"><rect x="-26" y="-26" width="52" height="52" rx="12" fill="#ffa94d"/><text y="12" font-size="32" fill="#fff" stroke="none">8</text></g>
    <g transform="translate(262 132) rotate(12)"><rect x="-24" y="-24" width="48" height="48" rx="12" fill="#63e6be"/><text y="10" font-size="24" fill="#fff" stroke="none">16</text></g>
    <circle cx="170" cy="98" r="70" fill="url(#pm-glow)" stroke="none"/>
    <g transform="translate(170 96) rotate(-4)"><rect x="-58" y="-40" width="116" height="80" rx="18" fill="#ffd43b"/><rect x="-50" y="-34" width="100" height="22" rx="10" fill="#fff" opacity=".35" stroke="none"/><text y="16" font-size="40" fill="#fff" stroke="#e67700" stroke-width="2">2048</text></g>
  </g>
  <g fill="#fff"><path d="M138 30 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z"/><path d="M226 150 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z"/><path d="M30 40 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z"/></g>
</svg>`,

  moto: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="po-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff922b"/><stop offset=".6" stop-color="#ffc9c9"/><stop offset="1" stop-color="#fff4e6"/></linearGradient></defs>
  <rect width="320" height="180" fill="url(#po-sky)"/>
  <circle cx="232" cy="74" r="30" fill="#fff3bf" opacity=".9"/>
  <path d="M0 120 L60 104 L110 120 L160 96 L220 124 L320 98 L320 180 L0 180 Z" fill="#ffd8a8" opacity=".6"/>
  <g fill="none" stroke="#2b2b40" stroke-width="3" stroke-linejoin="round">
    <path d="M0 150 C40 146 70 122 110 128 C140 132 150 158 190 156 C230 154 250 120 320 116"/>
    <path d="M14 134 C54 130 84 106 124 112 C154 116 164 142 204 140 C244 138 264 104 334 100" stroke-width="2"/>
    <path d="M0 150 l14 -16 M40 144 l14 -16 M80 130 l14 -16 M120 128 l14 -16 M160 146 l14 -16 M200 155 l14 -16 M240 140 l14 -16 M280 122 l14 -16" stroke-width="2"/>
  </g>
  <g fill="#fff" opacity=".85"><circle cx="96" cy="112" r="8"/><circle cx="84" cy="116" r="6"/><circle cx="106" cy="118" r="5"/></g>
  <g transform="translate(150 70) rotate(-16)">
    <circle cx="-30" cy="20" r="15" fill="#fff" stroke="#2b2b40" stroke-width="5"/><circle cx="34" cy="20" r="15" fill="#fff" stroke="#2b2b40" stroke-width="5"/>
    <path d="M-30 20 L-18 -2 L22 -4 L34 20" fill="none" stroke="#e03131" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M-18 -2 L0 12 L22 -4 Z" fill="#ff6b6b" stroke="#2b2b40" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M22 -4 L26 -16" stroke="#2b2b40" stroke-width="4" stroke-linecap="round"/>
    <path d="M-10 -6 L4 -34" stroke="#1c7ed6" stroke-width="9" stroke-linecap="round"/>
    <path d="M-10 -6 L2 6 L8 12" fill="none" stroke="#1c7ed6" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M2 -28 L24 -16" stroke="#1c7ed6" stroke-width="6" stroke-linecap="round"/>
    <circle cx="8" cy="-44" r="12" fill="#f03e3e" stroke="#2b2b40" stroke-width="3"/>
    <path d="M-3 -50 q11 -6 22 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <path d="M9 -45 h11 q2 6 -2 9 h-9 z" fill="#2b2b40"/><path d="M12 -43 h5" stroke="#74c0fc" stroke-width="2" stroke-linecap="round"/>
  </g>
  <g transform="translate(286 52)"><path d="M0 0 V64" stroke="#2b2b40" stroke-width="3"/>
    <path d="M0 0 h24 v16 h-24z" fill="#fff" stroke="#2b2b40" stroke-width="2"/>
    <path d="M0 0 h8 v8 h-8z M16 0 h8 v8 h-8z M8 8 h8 v8 h-8z" fill="#2b2b40"/></g>
  <g stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".9"><path d="M84 56 h-22"/><path d="M90 68 h-30"/><path d="M82 80 h-18"/></g>
</svg>`,

  sweets: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="ps-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb3da"/><stop offset=".5" stop-color="#f3b8f0"/><stop offset="1" stop-color="#cdb6ff"/></linearGradient>
    <linearGradient id="ps-gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <radialGradient id="ps-sun"><stop offset=".4" stop-color="#fff8c8"/><stop offset="1" stop-color="#fff4be" stop-opacity="0"/></radialGradient>
    <radialGradient id="ps-bomb" cx="38%" cy="32%" r="78%"><stop offset="0" stop-color="#ff3d5e"/><stop offset=".45" stop-color="#a8123a"/><stop offset="1" stop-color="#1d1030"/></radialGradient>
    ${SWEET_COLORS.map(([l, b, d], i) => `<radialGradient id="ps-g${i}" cx="38%" cy="34%" r="75%"><stop offset="0" stop-color="${l}"/><stop offset=".45" stop-color="${b}"/><stop offset="1" stop-color="${d}"/></radialGradient><clipPath id="ps-c${i}"><path d="${SWEET_SHAPES[i]}"/></clipPath>`).join('')}
  </defs>
  <rect width="320" height="180" fill="url(#ps-bg)"/>
  <g fill="#fff" opacity=".14">${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 40 - 60} 0 h20 l-70 180 h-20z"/>`).join('')}</g>
  <circle cx="276" cy="30" r="34" fill="url(#ps-sun)"/>
  <path d="M0 150 Q60 120 120 140 T250 132 T320 136 V180 H0Z" fill="#d6a3ff"/>
  <path d="M0 162 Q80 140 170 160 T320 158 V180 H0Z" fill="#ff8cc6"/>
  <path d="M0 162 Q80 140 170 160 T320 158 V166 Q305 172 292 164 Q276 174 260 164 Q242 174 226 164 Q208 174 192 164 Q174 172 158 162 Q140 170 122 158 Q104 168 88 156 Q70 166 52 156 Q34 166 18 160 Q8 168 0 166Z" fill="#fff" opacity=".9"/>
  <g stroke="#fff" stroke-width="4"><path d="M30 160 V128"/><path d="M296 160 V124"/></g>
  <circle cx="30" cy="120" r="13" fill="#ff5c8a" stroke="#fff" stroke-width="3"/><circle cx="296" cy="116" r="13" fill="#5cc8ff" stroke="#fff" stroke-width="3"/>
  ${[[0, 64, 96, 0.6, -14], [2, 124, 56, 0.62, 10], [4, 250, 84, 0.58, -6], [5, 196, 52, 0.56, 12], [3, 190, 118, 0.5, -10], [1, 96, 140, 0.5, 6]].map(([c, x, y, s, r]) =>
    `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-50 -50)">${c === 1 ? SWEET_WRAPS.map((d) => `<path d="${d}" fill="url(#ps-g1)" stroke="${SWEET_COLORS[1][2]}" stroke-width="4" stroke-linejoin="round"/>`).join('') : ''}<path d="${SWEET_SHAPES[c]}" fill="url(#ps-g${c})" stroke="${SWEET_COLORS[c][2]}" stroke-width="4" stroke-linejoin="round"/><g clip-path="url(#ps-c${c})"><ellipse cx="50" cy="24" rx="36" ry="20" fill="url(#ps-gloss)" opacity=".75"/>${c === 4 ? '<g fill="#fff" opacity=".9"><rect x="0" y="34" width="100" height="9"/><rect x="0" y="52" width="100" height="9"/><rect x="0" y="70" width="100" height="9"/></g>' : ''}</g><ellipse cx="34" cy="30" rx="9" ry="5" fill="#fff" transform="rotate(-32 34 30)"/></g>`).join('')}
  <g transform="translate(150 114)"><circle r="30" fill="#fff" opacity=".4"/><path d="M0 -22 Q4 -34 14 -32" stroke="#7a5230" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="${starPath(16, -32, 8, 3)}" fill="#fff3a0" stroke="#ffb020"/><circle r="22" fill="url(#ps-bomb)" stroke="#140a22" stroke-width="2.5"/>
    ${SPRINKLES.map(([x, y, a, col]) => `<rect x="${(x - 50) * 0.55 - 3}" y="${(y - 57) * 0.55 - 1}" width="6" height="2.2" rx="1.1" fill="${col}" transform="rotate(${a} ${(x - 50) * 0.55} ${(y - 57) * 0.55})"/>`).join('')}
    <ellipse cx="-8" cy="-10" rx="6" ry="3.5" fill="#fff" opacity=".8" transform="rotate(-35 -8 -10)"/></g>
  <g transform="translate(266 140)"><circle r="17" fill="#fff" opacity=".6"/>${['#ff3d5e', '#ff8a1f', '#ffd21f', '#2fd06b', '#2f9bff', '#a855ff'].map((c, i) => `<path d="M0 0 L${(Math.cos((i * Math.PI) / 3) * 15).toFixed(1)} ${(Math.sin((i * Math.PI) / 3) * 15).toFixed(1)} A15 15 0 0 1 ${(Math.cos(((i + 1) * Math.PI) / 3) * 15).toFixed(1)} ${(Math.sin(((i + 1) * Math.PI) / 3) * 15).toFixed(1)}Z" fill="${c}"/>`).join('')}<circle r="5" fill="#fff" opacity=".9"/><ellipse cx="-6" cy="-7" rx="4" ry="2.5" fill="#fff" opacity=".8" transform="rotate(-30 -6 -7)"/></g>
  <g fill="#fff"><path d="M84 30 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z"/><path d="M226 120 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z"/><path d="M160 20 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z"/></g>
</svg>`,

  quiz: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="pq-bg" cx="50%" cy="30%" r="85%"><stop offset="0" stop-color="#6a4bd8"/><stop offset="1" stop-color="#1b1440"/></radialGradient>
    <linearGradient id="pq-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <linearGradient id="pq-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3bf"/><stop offset=".5" stop-color="#fcc419"/><stop offset="1" stop-color="#e67700"/></linearGradient>
  </defs>
  <rect width="320" height="180" fill="url(#pq-bg)"/>
  <path d="M60 0 L110 0 L170 180 L40 180 Z" fill="url(#pq-beam)" opacity=".5"/>
  <path d="M210 0 L260 0 L280 180 L150 180 Z" fill="url(#pq-beam)" opacity=".5"/>
  <circle cx="160" cy="62" r="44" fill="#2f2378" stroke="url(#pq-gold)" stroke-width="6"/>
  <text x="160" y="86" text-anchor="middle" font-family="Georgia, serif" font-weight="900" font-size="66" fill="url(#pq-gold)" stroke="#7a4b00" stroke-width="2">?</text>
  <g font-family="Arial, sans-serif" font-weight="800" font-size="13">
    ${[['A', 38, 124], ['B', 168, 124], ['C', 38, 152], ['D', 168, 152]].map(([l, x, y], i) =>
      `<rect x="${x}" y="${y - 10}" width="114" height="20" rx="10" fill="${i === 3 ? '#f08c00' : '#2f2378'}" stroke="${i === 3 ? '#ffe066' : '#a08cff'}" stroke-width="2"/><text x="${x + 18}" y="${y + 5}" fill="#ffd43b">${l}:</text><rect x="${x + 36}" y="${y - 3}" width="${40 + i * 9}" height="6" rx="3" fill="#fff" opacity=".7"/>`).join('')}
  </g>
  <g>${[[34, 40], [284, 36], [292, 96], [22, 92]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="11" fill="url(#pq-gold)" stroke="#a65f00" stroke-width="2"/><circle r="6" fill="none" stroke="#a65f00" stroke-width="1.5"/></g>`).join('')}</g>
  <g fill="#fff"><path d="M100 26 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z"/><path d="M226 22 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2z"/></g>
</svg>`,
  flags: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="pf-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#74c0fc"/><stop offset="1" stop-color="#d0ebff"/></linearGradient>
    <radialGradient id="pf-sea" cx="38%" cy="35%" r="70%"><stop offset="0" stop-color="#4dabf7"/><stop offset="1" stop-color="#1864ab"/></radialGradient>
  </defs>
  <rect width="320" height="180" fill="url(#pf-sky)"/>
  <g fill="#fff" opacity=".9"><path d="M30 40 q0-12 14-12 q4-10 16-8 q10-6 18 4 q12 0 12 10 z"/><path d="M236 30 q0-10 12-10 q4-8 14-6 q8-5 15 3 q10 0 10 9 z"/></g>
  <ellipse cx="160" cy="172" rx="120" ry="14" fill="#8ce99a"/>
  <circle cx="160" cy="98" r="58" fill="url(#pf-sea)" stroke="#0b4f8a" stroke-width="3"/>
  <g fill="#69db7c" stroke="#2b8a3e" stroke-width="2" stroke-linejoin="round">
    <path d="M122 70 q10-14 26-10 q8 8 -2 16 q-6 10 -16 6 q-12 0 -8 -12z"/>
    <path d="M168 58 q14-4 26 6 q6 12 -6 14 q-10 -2 -14 6 q-10 4 -10 -8 q-2-12 4-18z"/>
    <path d="M140 104 q12-6 20 4 q6 14 -4 26 q-8 6 -12 -4 q-10-12 -4-26z"/>
    <path d="M188 104 q12 0 14 10 q-2 10 -14 8 q-8-8 0-18z"/>
  </g>
  <path d="M110 70 q50 -30 100 0" fill="none" stroke="#fff" stroke-width="2" opacity=".35"/>
  <g fill="#fff"><circle cx="146" cy="92" r="9"/><circle cx="176" cy="92" r="9"/></g>
  <g fill="#212529"><circle cx="148" cy="94" r="4.5"/><circle cx="178" cy="94" r="4.5"/></g>
  <path d="M150 116 q11 9 22 0" fill="none" stroke="#212529" stroke-width="3" stroke-linecap="round"/>
  <g stroke="#495057" stroke-width="3" stroke-linecap="round"><path d="M40 160 V70"/><path d="M84 162 V98"/><path d="M240 162 V92"/><path d="M286 160 V64"/></g>
  <g stroke="#2b2b40" stroke-width="1.5" stroke-linejoin="round">
    <g transform="translate(40 70)"><path d="M0 0 q12 -6 24 0 t24 0 v30 q-12 -6 -24 0 t-24 0z" fill="#fff"/><path d="M0 0 q12 -6 24 0 t24 0 v10 q-12 -6 -24 0 t-24 0z" fill="#e03131" stroke="none"/><path d="M0 20 q12 -6 24 0 t24 0 v10 q-12 -6 -24 0 t-24 0z" fill="#1971c2" stroke="none"/><path d="M0 0 q12 -6 24 0 t24 0 v30 q-12 -6 -24 0 t-24 0z" fill="none"/></g>
    <g transform="translate(84 98)"><path d="M0 0 q10 -5 20 0 t20 0 v24 q-10 -5 -20 0 t-20 0z" fill="#2f9e44"/><path d="M14 -2 q6 -3 12 0 v26 q-6 -3 -12 0z" fill="#fff" stroke="none"/><path d="M0 0 q10 -5 20 0 t20 0 v24 q-10 -5 -20 0 t-20 0z" fill="none"/></g>
    <g transform="translate(240 92)"><path d="M0 0 q10 -5 20 0 t20 0 v24 q-10 -5 -20 0 t-20 0z" fill="#fcc419"/><circle cx="20" cy="12" r="6" fill="#e03131" stroke="none"/><path d="M0 0 q10 -5 20 0 t20 0 v24 q-10 -5 -20 0 t-20 0z" fill="none"/></g>
    <g transform="translate(286 64)"><path d="M0 0 q-12 -6 -24 0 t-24 0 v30 q12 -6 24 0 t24 0z" fill="#1c7ed6"/><path d="M-30 10 l3 6 6 1 -5 4 1 6 -5 -3 -5 3 1 -6 -5 -4 6 -1z" fill="#fff" stroke="none"/><path d="M0 0 q-12 -6 -24 0 t-24 0 v30 q12 -6 24 0 t24 0z" fill="none"/></g>
  </g>
  <g transform="translate(206 26)"><path d="M0 0 h34 q8 0 8 8 v14 q0 8 -8 8 h-20 l-10 8 2 -8 h-6 q-8 0 -8 -8 v-14 q0 -8 8 -8z" fill="#fff" stroke="#2b2b40" stroke-width="2"/><text x="17" y="24" text-anchor="middle" font-family="Arial, sans-serif" font-weight="900" font-size="20" fill="#f76707">?</text></g>
</svg>`,
};

function posterEl(id, parent) {
  const box = el('div', 'mg-poster', parent);
  const src = POSTERS[id];
  if (!src) return box;
  const doc = new DOMParser().parseFromString(src, 'image/svg+xml');
  const svg = doc.documentElement;
  if (svg && svg.nodeName === 'svg') box.appendChild(document.importNode(svg, true));
  return box;
}

/* ---------- registry of games ---------- */

const GAMES = [
  { id: 'plane', create: (host, ctx) => new BirdGame(host, ctx) },
  { id: 'merge', create: (host, ctx) => new MergeGame(host, ctx) },
  {
    id: 'moto',
    formatBest: (n) => t('moto.progress', { n, m: MOTO_LEVELS.length }),
    create: (host, ctx) => new MotoGame(host, ctx),
  },
  {
    id: 'sweets',
    formatBest: (n) => t('sweets.stars', { n, m: SWEET_LEVELS.length * 3 }),
    create: (host, ctx) => new SweetsGame(host, ctx),
  },
  {
    id: 'quiz',
    formatBest: (n) => t('quiz.bestWin', { n: nf(n) }),
    create: (host, ctx) => new QuizGame(host, ctx),
  },
  {
    id: 'flags',
    formatBest: (n) => t('flags.record', { n: nf(n) }),
    create: (host, ctx) => new FlagsGame(host, ctx),
  },  {
    id: 'jetpack',
    formatBest: (n) => t('jetpack.best', { n: nf(n) }),
    create: (host, ctx) => new JetGame(host, ctx),
  },
];

function formatBest(game, n) {
  return game.formatBest ? game.formatBest(n) : t('app.best', { n: nf(n) });
}

/* ---------- view ---------- */

class MiniGamesView extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.game = null;
  }

  getViewType() {
    return VIEW_TYPE;
  }

  getDisplayText() {
    return t('app.title');
  }

  getIcon() {
    return 'gamepad-2';
  }

  async onOpen() {
    this.contentEl.classList.add('mg-view');
    this.showHome();
  }

  async onClose() {
    this.stopGame();
  }

  stopGame() {
    if (this.game) {
      this.game.destroy();
      this.game = null;
    }
  }

  showHome() {
    this.stopGame();
    const root = this.contentEl;
    root.classList.remove('mg-in-game');
    root.replaceChildren();

    const head = el('div', 'mg-head', root);
    const titles = el('div', 'mg-head-text', head);
    el('h2', 'mg-title', titles, t('app.title'));
    el('p', 'mg-sub', titles, t('app.sub'));
    const langBox = el('label', 'mg-lang', head);
    setIcon(el('span', 'mg-lang-icon', langBox), 'languages');
    const select = el('select', 'dropdown mg-lang-select', langBox);
    select.setAttribute('aria-label', t('app.lang'));
    for (const [code, label] of LANGS) {
      const o = el('option', null, select, label);
      o.value = code;
    }
    select.value = LANG;
    select.addEventListener('change', () => {
      LANG = select.value;
      this.plugin.setLang(LANG);
      if (this.leaf.updateHeader) this.leaf.updateHeader();
      this.showHome();
    });
    const grid = el('div', 'mg-grid', root);

    for (const game of GAMES) {
      const card = el('button', 'mg-card', grid);
      posterEl(game.id, card);
      const body = el('div', 'mg-card-body', card);
      el('div', 'mg-card-name', body, t(game.id + '.name'));
      el('div', 'mg-card-desc', body, t(game.id + '.desc'));
      const best = this.plugin.getBest(game.id);
      el('div', 'mg-card-best', body, best ? formatBest(game, best) : t('app.notPlayed'));
      card.addEventListener('click', () => this.showGame(game));
    }

    const soon = el('div', 'mg-card mg-card-soon', grid);
    const ph = el('div', 'mg-poster mg-poster-soon', soon);
    setIcon(ph, 'plus');
    const body = el('div', 'mg-card-body', soon);
    el('div', 'mg-card-name', body, t('app.soon'));
    el('div', 'mg-card-desc', body, t('app.soonDesc'));
  }

  showGame(game) {
    this.stopGame();
    const root = this.contentEl;
    root.classList.add('mg-in-game');
    root.replaceChildren();

    const bar = el('div', 'mg-bar', root);
    const back = el('button', 'mg-back', bar);
    setIcon(el('span', 'mg-back-icon', back), 'arrow-left');
    el('span', null, back, t('app.allGames'));
    back.addEventListener('click', () => this.showHome());
    el('div', 'mg-bar-title', bar, t(game.id + '.name'));
    const bestEl = el('div', 'mg-bar-best', bar);
    const showBest = (n) => (bestEl.textContent = n ? formatBest(game, n) : '');
    showBest(this.plugin.getBest(game.id));

    const host = el('div', 'mg-host', root);
    el('div', 'mg-hint', root, t(game.id + '.hint'));

    this.game = game.create(host, {
      best: this.plugin.getBest(game.id),
      saveBest: (n) => {
        this.plugin.setBest(game.id, n);
        showBest(n);
      },
      loadState: () => this.plugin.getState(game.id),
      saveState: (s) => this.plugin.setState(game.id, s),
      colors: () => themeColors(host),
      onExit: () => this.showHome(),
    });
  }
}

/* ---------- plugin ---------- */

class MiniGamesPlugin extends Plugin {
  async onload() {
    this.data = Object.assign({ best: {}, state: {} }, await this.loadData());
    LANG = this.data.lang || detectLang();
    this.registerView(VIEW_TYPE, (leaf) => new MiniGamesView(leaf, this));
    this.addRibbonIcon('gamepad-2', t('app.title'), () => this.openView());
    this.addCommand({
      id: 'open',
      name: t('app.open'),
      callback: () => this.openView(),
    });
  }

  getBest(id) {
    return this.data.best[id] || 0;
  }

  setLang(code) {
    this.data.lang = code;
    this.requestSave();
  }

  setBest(id, score) {
    this.data.best[id] = score;
    this.requestSave();
  }

  getState(id) {
    return this.data.state[id] || null;
  }

  setState(id, state) {
    if (state) this.data.state[id] = state;
    else delete this.data.state[id];
    this.requestSave();
  }

  /** Games save after every move; batch the writes so data.json isn't rewritten each time. */
  requestSave() {
    clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => {
      this.saveTimer = null;
      this.saveData(this.data);
    }, 500);
  }

  onunload() {
    if (this.saveTimer) {
      clearTimeout(this.saveTimer);
      this.saveData(this.data);
    }
  }

  async openView() {
    const ws = this.app.workspace;
    let leaf = ws.getLeavesOfType(VIEW_TYPE)[0];
    if (!leaf) {
      leaf = ws.getLeaf('tab');
      await leaf.setViewState({ type: VIEW_TYPE, active: true });
    }
    ws.revealLeaf(leaf);
  }
}

module.exports = MiniGamesPlugin;
module.exports.MiniGamesView = MiniGamesView;
module.exports._test = { Bike, buildTrack, groundAt, bikeLost, MOTO_LEVELS, M, Match3, SWEET_LEVELS, loadQuiz, I18N, flagData, flagQuestion, loadFlags, countryName };

/* ---------- flag data ---------- */

/*
 * Flag images: flag-icons 7.8.0 (https://github.com/lipis/flag-icons), 195 flags of the 4x3 set,
 * path coordinates rounded to half a pixel, gzipped and base64-encoded. Licence of flag-icons:
 *
 * The MIT License (MIT)
 *
 * Copyright (c) 2013 Panayiotis Lipiridis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy of
 * this software and associated documentation files (the "Software"), to deal in
 * the Software without restriction, including without limitation the rights to
 * use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies
 * of the Software, and to permit persons to whom the Software is furnished to do
 * so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

const FLAG_CONTINENTS = {
  europe: 'ad al at ba be bg by ch cz de dk ee es fi fr gb gr hr hu ie is it li lt lu lv mc md me mk mt nl no pl pt ro rs ru se si sk sm ua va',
  asia: 'ae af am az bd bh bn bt cn cy ge id il in iq ir jo jp kg kh kp kr kw kz la lb lk mm mn mv my np om ph pk ps qa sa sg sy th tj tl tm tr uz vn ye',
  africa: 'ao bf bi bj bw cd cf cg ci cm cv dj dz eg er et ga gh gm gn gq gw ke km lr ls ly ma mg ml mr mu mw mz na ne ng rw sc sd sl sn so ss st sz td tg tn tz ug za zm zw',
  namerica: 'ag bb bs bz ca cr cu dm do gd gt hn ht jm kn lc mx ni pa sv tt us vc',
  samerica: 'ar bo br cl co ec gy pe py sr uy ve',
  oceania: 'au fj fm ki mh nr nz pg pw sb to tv vu ws',
};

// For every flag: its code, then the six flags that look most like it (compared on small renders).
const FLAG_LOOKALIKES = 'afbdpgsakevudm alkgchcntntrvn dzfivausiecmcz adrotdmdmlbesn aopgvumabfbyly agmawsmvlivntn arfmnifjbwilso amgmlanovemamv aunznrtvissasb athunlegdklviq azuzrwsrommwgy bsgagysanrsebd bhqamtmacntows bdsadmtmnanris bbrovctdadmdnr byghbobfmavumw betdrosnmladmd bzlabbisnrmrnz bjcmcgsnmlrotd btmmvneccnesco boghbybfnevues baadbjcmmdrokm bwfmfjarpwsogt brtmsadmbdstga bnbtltmmvegwec bgrusksiczpllt bfvubobyghgwki bimmthlalblrat cvnrliishtkhhn khkpisnrszcvcu cmbjcglkptsnma capemxitmafrvn cfiruacmmzlssa tdroadmdbemlsn clczplrubgskws cnvntrmatnkgme coecveltmmgwbj kmbjczbapyzain cgbjmlsnkntdro cdsokzfmpwnamh crsrcukpthkhom cingpegngtcagy hrpynlyehuegiq cucrkpsrkhgytg cyjpkrgeilarsg czclplrubgsksi dklvatmatrvncn djuzarfmmglslc dmbdsaketmbrmw dolvatnlhunadk eccovemmltbtes egiqyehunlpysd svhnnisllsnluz gqirkwatetaesy ergysrstmagnkp eebwrsfimzthua szkpkhmasrgymn etirknligakwes fjfmtvarbwsopw fijpcyrubwrsdz frmxitpeierotd gaseslbsetgybr gmamthvumunoly gejpcykrgbsgfi demwmzkeugagma ghbobybfvueshu grfmarnisvgtfj gdmvmaltvnmrgn gtfmsopwngarlc gngwgygdvcbbst gwgnbfcovubogh gystgnersrtmbd htliwsphmaclag hnsvninllsslpy hunlpyatluegne issenrmhhnsvkh innehutjegiqpy idmcsgrskicylu irgqatsyetkwsl iqegyehunlpysd ieitmxfrngsnpe iluyarcynisvkr itmxiefrsnngpe jmsalyvutmbdzm jpcykrgefisgil jopsmwaekebygy kztvpwsofmgtni kemwssjosadmbd kibfmcsgidluby kpkhszcrsrcnma krcyjpgeilsmar kwgqaeirsyetkn kgalchtnvncntr lamvbznomaatgd lvdkatmahunlno lbattjirhudktr lsuzhnsvnihutj lrusmaclwskidk lyvuaobfpgmugm lihtwsmaphknag ltvemmcoecbggd lupynlhunehrsl mgqabfbhmtbydj mwkedejobypsbd mywsmausnottvn mvmavnlattnotr mlsnrotdbeadmd mtbhqamgdkphsg mhishnsvnrsbse mrgdtmsamvbzla muboghbfvugmly mxitfriesnpeng fmsoarfjgtbwpw mdadrotdmlsnbe mcsgidrskicylu mnmanomvvnttcn memavncntrtnkg mavncnmetrttws mzdeualignstgy mmltvecoecbtgd nabdvuscwstmby nrnzaucvissase npkeaopkjonrmw nlpyhuluhregiq nzaunrsaistvsb nisvhnsluzlsar neinhutjpynleg ngitiecigtmxfr mkvnmecnkgmatr nomamvwsatlvdk ombyazgwplsrcl pksaqatmnpnzmg pwfmsogtkzbwar pafrsghuiemxsc pgaotlvusdmaly pynlhuluhregiq pefrcaitmxtndk phhtliqabhmtir plclczskrubgsi pttlsnbekgmlbj qabhmtmgphlvma rotdadmdmlbesn rubgsksiczplve rwuaazsbmukzuz knzmlicgetwstz lcfmsopwargtfj vcbbrogntdadbr wslimahtcnttvn smcysofmargtkr stgytgbrsrgaer satmbddmnrzmsb snmlrotdbemxit rssgmcidkiamfi scnabydorokivu slnisvhnnluzlu sgmcidrskicylu skrubgsiplczcl siruskbgczplve sbsanrismhnztm sofmpwgtlcfjar zavusabfsdnotm sskemwsasblsbr esvnmamemkcnlv lkmemavnescntl sdiqegyepghunl srcrgykpkestaz seisganrbdhngy chkgtnaltrcnvn syegiqaeyehnsl tjhuyeegnlneiq tzknsatmbsbrdm thgmcrsrbigdru tlvnmatrmepgws tgstbdsresgngy tomametrcnvnws ttmacnvnwstrmv tntrkgchvncnal trtncnvnmakgal tmsabdbrdmmrgy tvkzfjfmnzsoau ugdegdagesvnma uarwmzhtlisbde aesypsjokwegiq gbgesrmauskpbw uslrmynowsgbfm uyilfmsmkrgtfj uzlsnihnsvslar vubflybyaoghpg veltcommecrula vncnmatrmekgtn yeegiqhutjnlpy zmsakntmdmkejm zwsrtgbhqapkby vacybtdzjpkrci psjoaemwkehunl';

const FLAG_PACK = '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';

/* QUIZ_PACK:start */
const QUIZ_PACK = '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';
/* QUIZ_PACK:end */
