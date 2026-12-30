/* "Should I Buy This?" — Plain JavaScript (No TypeScript, No Build Step Required) */
(function () {
  'use strict';

  var WEEKS_PER_YEAR = 52;
  var MONTHS_PER_YEAR = 12;
  var HOURS_PER_WORKDAY = 8;

  var FRANKFURTER_URL = 'https://api.frankfurter.dev/v1/latest?base=EUR&symbols=USD,RON,HUF';
  var OPEN_ER_API_URL = 'https://open.er-api.com/v6/latest/EUR';

  var CURRENCIES = [
    { code: 'EUR', prefix: '€', defaultDecimals: 2 },
    { code: 'USD', prefix: '$', defaultDecimals: 2 },
    { code: 'RON', prefix: 'RON', defaultDecimals: 2 },
    { code: 'HUF', prefix: 'HUF', defaultDecimals: 0 },
  ];

  var LANGUAGES = [
    { code: 'en', shortLabel: 'EN', nativeName: 'English', locale: 'en-US' },
    { code: 'hu', shortLabel: 'HU', nativeName: 'Magyar', locale: 'hu-HU' },
    { code: 'ro', shortLabel: 'RO', nativeName: 'Română', locale: 'ro-RO' },
  ];

  var TRANSLATIONS = {
    en: {
      documentTitle: 'Should I Buy This? — Purchase Time-Cost Calculator',
      languageLabel: 'Language',
      brand: 'Should I Buy This?',
      navAria: 'Page sections',
      navCalculator: 'Calculator',
      navGuide: 'Decision Guide',
      navGuideShort: 'Guide',
      navSaved: function (n) { return 'Saved Items (' + n + ')'; },
      navSavedShort: function (n) { return 'Saved (' + n + ')'; },
      heroTitle: 'See how many hours of work a purchase really costs.',
      heroSubtitle: 'Follow the simple steps below: enter your numbers, check the answer, and compare items side by side.',
      untitledPurchase: 'Untitled purchase',
      defaultItemName: 'Noise-canceling headphones',
      seedChair: 'Ergonomic desk chair',
      seedCoffee: 'Daily café lunch & coffee (month)',
      hrs: 'hrs',
      days: 'days',
      perHour: '/hr',
      hrsPerWeek: 'hrs / week',
      perYearUnit: '/ year',
      perMonthUnit: '/ month',
      currencyNames: { EUR: 'Euro', USD: 'US Dollar', RON: 'Romanian Leu', HUF: 'Hungarian Forint' },
      step1Title: 'Enter your numbers',
      step1Subtitle: 'Fill in the item price and your take-home pay.',
      reset: 'Reset',
      itemNameLabel: 'Item or service name',
      optional: '(optional)',
      itemNamePlaceholder: 'e.g., Noise-canceling headphones',
      itemPriceLabel: 'Item price',
      itemCurrencyLabel: 'Item currency',
      itemCurrencyAria: 'Item price currency',
      salaryCurrencyLabel: 'Pay currency',
      salaryCurrencyAria: 'Salary and bills currency',
      rateLoading: 'Fetching live exchange rate...',
      rateError: 'Could not load the live exchange rate right now.',
      retryRate: 'Try again',
      refreshRate: 'Refresh rate',
      convertedHint: function (converted, from, rate, to) {
        return 'About ' + converted + ' in your pay currency (1 ' + from + ' = ' + rate + ' ' + to + ')';
      },
      rateDateNote: function (date, source) { return 'Live rate from ' + source + ' (' + date + ')'; },
      incomePeriodAria: 'Income period',
      monthly: 'Monthly',
      yearly: 'Yearly',
      monthlyIncomeLabel: 'Monthly take-home pay',
      yearlyIncomeLabel: 'Yearly take-home pay',
      equalsYearly: function (f) { return 'That equals ' + f + ' per year'; },
      equalsMonthly: function (f) { return 'That equals ' + f + ' per month'; },
      hoursPerWeekLabel: 'Hours you work per week',
      expensesToggleLabel: 'Subtract fixed monthly bills',
      expensesToggleHint: 'Optional: rent, utilities, and groceries.',
      monthlyExpensesLabel: 'Estimated monthly fixed bills',
      step2Title: 'Your result',
      step2Subtitle: 'Calculated automatically as you type.',
      saveToCompare: 'Save to compare',
      saved: 'Saved!',
      discretionaryBasis: 'After fixed bills',
      rawBasis: 'Based on full take-home pay',
      alertRateLoading: 'Loading live exchange rate to compare both currencies...',
      alertRateUnavailable: 'Live exchange rate is unavailable right now. Please try again, or set both currencies to match.',
      alertZeroHours: 'Please enter working hours greater than <strong>0</strong> to see your hourly rate and time cost.',
      alertZeroIncome: function (zero) { return 'Please enter pay greater than <strong>' + escapeHtml(zero) + '</strong> to calculate the time cost.'; },
      alertExpensesExceedTitle: 'Your fixed monthly bills are equal to or higher than your pay.',
      alertExpensesExceedDetail: function (rate, hrs) {
        return 'There is no money left over for this calculation (before bills, your pay is ' + rate + ', or ' + hrs + ' of work).';
      },
      timeCostLabel: 'Work time needed',
      workdaysSuffix: function (d) { return d + ' (8h workdays)'; },
      plainSentence: function (name, h, d) {
        return 'To pay for "' + name + '", you need to work ' + h + ' (about ' + d + ').';
      },
      workweekShare: function (pct, hpw) { return 'That is ' + pct + ' of a ' + hpw + '-hour workweek.'; },
      adjustWageHint: 'Enter your pay and weekly hours to see your workweek share.',
      hourlyRateLabel: 'Your hourly rate',
      grossRateHint: 'Full take-home pay',
      workdaysNeededLabel: 'Workdays needed',
      workdaysHint: '8 hours per day',
      shareOfMonthLabel: 'Share of 1 month',
      ofMonthlyIncome: function (f) { return 'of ' + f + '/mo'; },
      monthlyBasisHint: 'Monthly pay',
      comparisonStripTitle: 'Before vs. after fixed monthly bills',
      beforeFixedExpenses: 'Before fixed bills',
      afterFixedExpenses: 'After fixed bills',
      step3Title: 'Think it over',
      step3Subtitle: 'Optional questions to help you decide for yourself — no scores or lectures.',
      checkedCount: function (c, t) { return c + ' of ' + t + ' checked'; },
      needLevelLabel: 'Is this a need or a want?',
      needLevelAria: 'Purchase need level',
      essential: 'Essential',
      discretionary: 'Optional / Want',
      essentialShort: 'Essential',
      discretionaryShort: 'Optional',
      essentialDesc: 'Something necessary for daily life, health, or work.',
      discretionaryDesc: 'A comfort, upgrade, or nice-to-have item.',
      cadenceLabel: 'How often do you pay?',
      cadenceAria: 'Purchase frequency',
      oneTime: 'One-time',
      everyMonth: 'Every month',
      monthlyShort: 'Monthly',
      oneTimeDesc: 'You pay once with no ongoing bill.',
      recurringTotal: function (cost, hrs) {
        return '12-month total: ' + cost + (hrs ? ' (' + hrs + '/year)' : '');
      },
      checklistHeading: 'Check any statement that is true for you:',
      checklistNote: 'Checking boxes does not change the math above. It simply updates your summary below.',
      summaryLabel: 'Your summary:',
      guideLabel: 'What the checked count means:',
      guideTiers: {
        low: { range: '0–1 checked', text: 'You may want to wait a day or two before buying.' },
        mid: { range: '2–3 checked', text: 'Worth comparing prices or checking if it fits your budget.' },
        high: { range: '4 of 4 checked', text: 'You have thought the purchase through carefully.' },
      },
      prompts: [
        { id: 'want-in-30-days', question: 'Will I still want or use this in 30 days?', detail: 'Helps avoid quick impulse purchases.' },
        { id: 'replaces-existing', question: 'Does this replace something broken or missing?', detail: 'Avoids buying duplicates of things that still work.' },
        { id: 'wait-48-hours', question: 'Have I waited 48 hours to think about it?', detail: 'A short pause often makes the right choice clear.' },
        { id: 'worth-the-hours', question: 'Knowing the work hours needed, is it worth trading that time?', detail: 'Compares the price directly with your time.' },
      ],
      buildSummary: function (nec, freq, checked, total, hrsText) {
        var workText = hrsText ? hrsText + ' of work' : 'your work time';
        if (nec === 'essential' && checked >= 2) {
          return 'Essential ' + freq + ' purchase — ' + checked + ' of ' + total + ' checked. Costs ' + workText + '. Check if a lower-cost option covers the same need.';
        }
        if (nec === 'discretionary' && checked === total) {
          return 'Optional ' + freq + ' purchase — all ' + total + ' checked. You have carefully weighed the ' + workText + ' cost.';
        }
        if (nec === 'discretionary' && checked <= 1) {
          return 'Optional ' + freq + ' purchase — ' + checked + ' of ' + total + ' checked. Consider waiting 48 hours before trading ' + workText + '.';
        }
        return (nec === 'essential' ? 'Essential' : 'Optional') + ' ' + freq + ' purchase — ' + checked + ' of ' + total + ' checked (' + workText + ').';
      },
      step4Title: 'Saved items to compare',
      itemCount: function (n) { return n + ' ' + (n === 1 ? 'item' : 'items'); },
      liveSubtitle: 'All numbers update automatically if you change your pay above.',
      clearAll: 'Clear all',
      emptyMessage: 'No saved items yet. Click "Save to compare" above to add an item here.',
      saveCurrentItem: 'Save current item',
      colItem: 'Item',
      colPrice: 'Price',
      colHours: 'Work Hours',
      colDays: 'Workdays (8h)',
      colPct: '% of Month',
      colActions: 'Actions',
      mobHours: 'Work hours',
      mobDays: 'Workdays',
      mobPct: '% of month',
      edit: 'Edit',
      remove: 'Remove',
      editAria: function (name) { return "Edit '" + name + "' in calculator"; },
      removeAria: function (name) { return "Remove '" + name + "'"; },
    },

    hu: {
      documentTitle: 'Megvegyem ezt? — Munkaidő-költség kalkulátor',
      languageLabel: 'Nyelv',
      brand: 'Megvegyem ezt?',
      navAria: 'Oldal részei',
      navCalculator: 'Kalkulátor',
      navGuide: 'Döntési segédlet',
      navGuideShort: 'Segédlet',
      navSaved: function (n) { return 'Mentett tételek (' + n + ')'; },
      navSavedShort: function (n) { return 'Mentett (' + n + ')'; },
      heroTitle: 'Nézd meg, hány munkaórádba kerül egy vásárlás.',
      heroSubtitle: 'Haladj egyszerűen lépésről lépésre: add meg az adatokat, nézd meg az eredményt, és hasonlítsd össze a tételeket.',
      untitledPurchase: 'Névtelen tétel',
      defaultItemName: 'Zajszűrős fejhallgató',
      seedChair: 'Ergonomikus irodai szék',
      seedCoffee: 'Napi kávé és ebéd (havi)',
      hrs: 'óra',
      days: 'nap',
      perHour: '/óra',
      hrsPerWeek: 'óra / hét',
      perYearUnit: '/ év',
      perMonthUnit: '/ hónap',
      currencyNames: { EUR: 'Euró', USD: 'Amerikai dollár', RON: 'Román lej', HUF: 'Magyar forint' },
      step1Title: 'Add meg az adatokat',
      step1Subtitle: 'Írd be a termék árát és a nettó jövedelmedet.',
      reset: 'Alapértékek',
      itemNameLabel: 'Termék vagy szolgáltatás neve',
      optional: '(opcionális)',
      itemNamePlaceholder: 'pl. Zajszűrős fejhallgató',
      itemPriceLabel: 'Termék ára',
      itemCurrencyLabel: 'Ár pénzneme',
      itemCurrencyAria: 'Termék árának pénzneme',
      salaryCurrencyLabel: 'Fizetés pénzneme',
      salaryCurrencyAria: 'Fizetés és kiadások pénzneme',
      rateLoading: 'Élő árfolyam lekérése...',
      rateError: 'Nem sikerült betölteni az élő árfolyamot.',
      retryRate: 'Újra',
      refreshRate: 'Árfolyam frissítése',
      convertedHint: function (converted, from, rate, to) {
        return 'Kb. ' + converted + ' a fizetésed pénznemében (1 ' + from + ' = ' + rate + ' ' + to + ')';
      },
      rateDateNote: function (date, source) { return 'Élő árfolyam: ' + source + ' (' + date + ')'; },
      incomePeriodAria: 'Jövedelem időszaka',
      monthly: 'Havi',
      yearly: 'Éves',
      monthlyIncomeLabel: 'Havi nettó jövedelem',
      yearlyIncomeLabel: 'Éves nettó jövedelem',
      equalsYearly: function (f) { return 'Ez évente ' + f; },
      equalsMonthly: function (f) { return 'Ez havonta ' + f; },
      hoursPerWeekLabel: 'Heti munkaórák száma',
      expensesToggleLabel: 'Fix havi kiadások levonása',
      expensesToggleHint: 'Opcionális: lakhatás, rezsi, élelmiszer.',
      monthlyExpensesLabel: 'Becsült fix havi kiadások',
      step2Title: 'Az eredmény',
      step2Subtitle: 'Gépelés közben azonnal frissül.',
      saveToCompare: 'Mentés összehasonlításra',
      saved: 'Elmentve!',
      discretionaryBasis: 'Fix kiadások után',
      rawBasis: 'Teljes nettó jövedelem alapján',
      alertRateLoading: 'Élő árfolyam betöltése a két pénznem összehasonlításához...',
      alertRateUnavailable: 'Az élő árfolyam jelenleg nem érhető el. Próbáld újra, vagy válassz azonos pénznemet.',
      alertZeroHours: 'Adj meg <strong>0</strong>-nál nagyobb heti munkaórát az órabér és a munkaidő kiszámításához.',
      alertZeroIncome: function (zero) { return 'Adj meg <strong>' + escapeHtml(zero) + '</strong>-nál nagyobb jövedelmet a számításhoz.'; },
      alertExpensesExceedTitle: 'A fix havi kiadások elérik vagy meghaladják a havi jövedelmedet.',
      alertExpensesExceedDetail: function (rate, hrs) {
        return 'Nem marad szabad keret ehhez a számításhoz (kiadások előtt az órabéred ' + rate + ', a termék ára ' + hrs + ' munkaidő lenne).';
      },
      timeCostLabel: 'Szükséges munkaidő',
      workdaysSuffix: function (d) { return d + ' (8 órás nap)'; },
      plainSentence: function (name, h, d) {
        return 'A(z) „' + name + '” áráért ' + h + ' munkára van szükség (kb. ' + d + ').';
      },
      workweekShare: function (pct, hpw) { return 'Ez egy ' + hpw + ' órás munkahét ' + pct + '-a.'; },
      adjustWageHint: 'Add meg a jövedelmedet és a heti óraszámot a munkahét arányához.',
      hourlyRateLabel: 'Órabéred',
      grossRateHint: 'Teljes nettó bér',
      workdaysNeededLabel: 'Munkanapok',
      workdaysHint: '8 órás munkanappal',
      shareOfMonthLabel: 'Havi arány',
      ofMonthlyIncome: function (f) { return f + '/hó-ból'; },
      monthlyBasisHint: 'Havi bér',
      comparisonStripTitle: 'Fix havi kiadások előtt vs. után',
      beforeFixedExpenses: 'Fix kiadások előtt',
      afterFixedExpenses: 'Fix kiadások után',
      step3Title: 'Gondold át nyugodtan',
      step3Subtitle: 'Opcionális kérdések a saját döntésedhez — pontszámok és prédikáció nélkül.',
      checkedCount: function (c, t) { return c + ' / ' + t + ' kipipálva'; },
      needLevelLabel: 'Szükséglet vagy vágy?',
      needLevelAria: 'Vásárlás szükségessége',
      essential: 'Alapvető',
      discretionary: 'Opcionális',
      essentialShort: 'Alapvető',
      discretionaryShort: 'Opcionális',
      essentialDesc: 'Fontos a mindennapi élethez, egészséghez vagy munkához.',
      discretionaryDesc: 'Kényelmi dolog, fejlesztés vagy extra vágy.',
      cadenceLabel: 'Milyen gyakran fizetsz érte?',
      cadenceAria: 'Fizetés gyakorisága',
      oneTime: 'Egyszeri',
      everyMonth: 'Havonta ismétlődő',
      monthlyShort: 'Havonta',
      oneTimeDesc: 'Egyszer fizetsz, nincs későbbi díj.',
      recurringTotal: function (cost, hrs) {
        return '12 havi összköltség: ' + cost + (hrs ? ' (' + hrs + '/év)' : '');
      },
      checklistHeading: 'Pipáld ki, ami igaz rád:',
      checklistNote: 'A négyzetek bejelölése nem változtatja meg a fenti számítást — csak az alábbi összegzést frissíti.',
      summaryLabel: 'Összegzés:',
      guideLabel: 'Mit jelent a kipipált szempontok száma:',
      guideTiers: {
        low: { range: '0–1 kipipálva', text: 'Érdemes lehet 1–2 napot várni a vásárlás előtt.' },
        mid: { range: '2–3 kipipálva', text: 'Nézd meg, van-e olcsóbb opció, és belefér-e a keretbe.' },
        high: { range: '4 / 4 kipipálva', text: 'Alaposan átgondoltad ezt a vásárlást.' },
      },
      prompts: [
        { id: 'want-in-30-days', question: '30 nap múlva is szeretném vagy használnám ezt?', detail: 'Segít elkerülni a hirtelen impulzusvásárlást.' },
        { id: 'replaces-existing', question: 'Valami elromlott vagy hiányzó dolgot pótol?', detail: 'Nem dupláz meg olyasmit, ami még jól működik.' },
        { id: 'wait-48-hours', question: 'Vártam legalább 48 órát a döntéssel?', detail: 'Egy rövid szünet után gyakran tisztábban látni.' },
        { id: 'worth-the-hours', question: 'A munkaórákat látva megéri ennyi időt rászánni?', detail: 'Közvetlenül az idődhöz méri az árat.' },
      ],
      buildSummary: function (nec, freq, checked, total, hrsText) {
        var nLabel = nec === 'essential' ? 'Alapvető' : 'Opcionális';
        var fLabel = freq === 'recurring' ? 'havi ismétlődő' : 'egyszeri';
        var workText = hrsText ? hrsText + ' munka' : 'a munkaidőd';
        if (nec === 'essential' && checked >= 2) {
          return nLabel + ' ' + fLabel + ' vásárlás — ' + checked + '/' + total + ' kipipálva. Költség: ' + workText + '. Érdemes megnézni, van-e olcsóbb megoldás.';
        }
        if (nec === 'discretionary' && checked === total) {
          return nLabel + ' ' + fLabel + ' vásárlás — mind a ' + total + ' kipipálva. Alaposan átgondoltad a ' + workText + ' költségét.';
        }
        if (nec === 'discretionary' && checked <= 1) {
          var waitText = hrsText ? hrsText + ' munkát' : 'a munkaidődet';
          return nLabel + ' ' + fLabel + ' vásárlás — ' + checked + '/' + total + ' kipipálva. Érdemes lehet 48 órát várni, mielőtt ' + waitText + ' szánsz rá.';
        }
        return nLabel + ' ' + fLabel + ' vásárlás — ' + checked + '/' + total + ' kipipálva (' + workText + ').';
      },
      step4Title: 'Mentett tételek összehasonlítása',
      itemCount: function (n) { return n + ' tétel'; },
      liveSubtitle: 'Minden szám automatikusan frissül, ha fent módosítod a béredet.',
      clearAll: 'Összes törlése',
      emptyMessage: 'Még nincsenek mentett tételek. Kattints fent a „Mentés összehasonlításra” gombra.',
      saveCurrentItem: 'Jelenlegi tétel mentése',
      colItem: 'Tétel',
      colPrice: 'Ár',
      colHours: 'Munkaóra',
      colDays: 'Munkanap (8 óra)',
      colPct: 'Havi %',
      colActions: 'Műveletek',
      mobHours: 'Munkaóra',
      mobDays: 'Munkanap',
      mobPct: 'Havi %',
      edit: 'Szerkesztés',
      remove: 'Törlés',
      editAria: function (name) { return '„' + name + '” szerkesztése a kalkulátorban'; },
      removeAria: function (name) { return '„' + name + '” törlése'; },
    },

    ro: {
      documentTitle: 'Să cumpăr asta? — Calculator timp de muncă',
      languageLabel: 'Limbă',
      brand: 'Să cumpăr asta?',
      navAria: 'Secțiunile paginii',
      navCalculator: 'Calculator',
      navGuide: 'Ghid de decizie',
      navGuideShort: 'Ghid',
      navSaved: function (n) { return 'Salvate (' + n + ')'; },
      navSavedShort: function (n) { return 'Salvate (' + n + ')'; },
      heroTitle: 'Vezi câte ore de muncă te costă o achiziție.',
      heroSubtitle: 'Urmează pașii simpli de mai jos: introdu datele, vezi rezultatul și compară produsele între ele.',
      untitledPurchase: 'Achiziție fără nume',
      defaultItemName: 'Căști cu anulare a zgomotului',
      seedChair: 'Scaun ergonomic de birou',
      seedCoffee: 'Prânz și cafea zilnică (lună)',
      hrs: 'ore',
      days: 'zile',
      perHour: '/oră',
      hrsPerWeek: 'ore / săpt.',
      perYearUnit: '/ an',
      perMonthUnit: '/ lună',
      currencyNames: { EUR: 'Euro', USD: 'Dolar american', RON: 'Leu românesc', HUF: 'Forint maghiar' },
      step1Title: 'Introdu datele tale',
      step1Subtitle: 'Completează prețul și venitul tău net.',
      reset: 'Resetare',
      itemNameLabel: 'Numele produsului sau serviciului',
      optional: '(opțional)',
      itemNamePlaceholder: 'ex., Căști cu anulare a zgomotului',
      itemPriceLabel: 'Prețul produsului',
      itemCurrencyLabel: 'Moneda prețului',
      itemCurrencyAria: 'Moneda prețului produsului',
      salaryCurrencyLabel: 'Moneda salariului',
      salaryCurrencyAria: 'Moneda salariului și a cheltuielilor',
      rateLoading: 'Se preia cursul valutar live...',
      rateError: 'Nu s-a putut încărca cursul valutar acum.',
      retryRate: 'Încearcă din nou',
      refreshRate: 'Actualizează cursul',
      convertedHint: function (converted, from, rate, to) {
        return 'Aprox. ' + converted + ' în moneda salariului (1 ' + from + ' = ' + rate + ' ' + to + ')';
      },
      rateDateNote: function (date, source) { return 'Curs live: ' + source + ' (' + date + ')'; },
      incomePeriodAria: 'Perioada venitului',
      monthly: 'Lunar',
      yearly: 'Anual',
      monthlyIncomeLabel: 'Venit net lunar',
      yearlyIncomeLabel: 'Venit net anual',
      equalsYearly: function (f) { return 'Înseamnă ' + f + ' pe an'; },
      equalsMonthly: function (f) { return 'Înseamnă ' + f + ' pe lună'; },
      hoursPerWeekLabel: 'Ore lucrate pe săptămână',
      expensesToggleLabel: 'Scade cheltuielile fixe lunare',
      expensesToggleHint: 'Opțional: chirie, facturi, mâncare.',
      monthlyExpensesLabel: 'Cheltuieli fixe lunare estimate',
      step2Title: 'Rezultatul tău',
      step2Subtitle: 'Se calculează automat pe măsură ce scrii.',
      saveToCompare: 'Salvează pentru comparare',
      saved: 'Salvat!',
      discretionaryBasis: 'După cheltuieli fixe',
      rawBasis: 'Pe baza venitului net total',
      alertRateLoading: 'Se încarcă cursul valutar live pentru comparare...',
      alertRateUnavailable: 'Cursul valutar live nu este disponibil acum. Încearcă din nou sau alege aceeași monedă.',
      alertZeroHours: 'Introdu un număr de ore lucrate mai mare decât <strong>0</strong> pentru a vedea tariful orar și timpul de muncă.',
      alertZeroIncome: function (zero) { return 'Introdu un venit mai mare decât <strong>' + escapeHtml(zero) + '</strong> pentru a calcula timpul de muncă.'; },
      alertExpensesExceedTitle: 'Cheltuielile fixe lunare egalează sau depășesc venitul tău.',
      alertExpensesExceedDetail: function (rate, hrs) {
        return 'Nu rămân bani disponibili pentru acest calcul (înainte de cheltuieli, tariful tău este ' + rate + ', adică ' + hrs + ' de muncă).';
      },
      timeCostLabel: 'Timp de muncă necesar',
      workdaysSuffix: function (d) { return d + ' (zile de 8h)'; },
      plainSentence: function (name, h, d) {
        return 'Pentru „' + name + '”, trebuie să muncești ' + h + ' (aprox. ' + d + ').';
      },
      workweekShare: function (pct, hpw) { return 'Asta înseamnă ' + pct + ' dintr-o săptămână de ' + hpw + ' ore.'; },
      adjustWageHint: 'Introdu salariul și orele săptămânale pentru a vedea ponderea.',
      hourlyRateLabel: 'Tariful tău orar',
      grossRateHint: 'Venit net total',
      workdaysNeededLabel: 'Zile de muncă',
      workdaysHint: '8 ore pe zi',
      shareOfMonthLabel: 'Pondere din 1 lună',
      ofMonthlyIncome: function (f) { return 'din ' + f + '/lună'; },
      monthlyBasisHint: 'Venit lunar',
      comparisonStripTitle: 'Înainte vs. după cheltuieli fixe lunare',
      beforeFixedExpenses: 'Înainte de cheltuieli',
      afterFixedExpenses: 'După cheltuieli',
      step3Title: 'Gândește-te înainte să cumperi',
      step3Subtitle: 'Întrebări opționale ca să decizi singur — fără scoruri sau morală.',
      checkedCount: function (c, t) { return c + ' din ' + t + ' bifate'; },
      needLevelLabel: 'Este o nevoie sau o dorință?',
      needLevelAria: 'Nivelul de nevoie al achiziției',
      essential: 'Esențial',
      discretionary: 'Opțional',
      essentialShort: 'Esențial',
      discretionaryShort: 'Opțional',
      essentialDesc: 'Necesar pentru traiul zilnic, sănătate sau muncă.',
      discretionaryDesc: 'Un confort, o îmbunătățire sau o dorință.',
      cadenceLabel: 'Cât de des plătești?',
      cadenceAria: 'Frecvența plății',
      oneTime: 'O singură dată',
      everyMonth: 'În fiecare lună',
      monthlyShort: 'Lunar',
      oneTimeDesc: 'Plătești o singură dată, fără alte costuri.',
      recurringTotal: function (cost, hrs) {
        return 'Total pe 12 luni: ' + cost + (hrs ? ' (' + hrs + '/an)' : '');
      },
      checklistHeading: 'Bifează ce este adevărat pentru tine:',
      checklistNote: 'Bifarea căsuțelor nu schimbă calculul de mai sus — doar actualizează rezumatul de mai jos.',
      summaryLabel: 'Rezumatul tău:',
      guideLabel: 'Ce înseamnă numărul de bife:',
      guideTiers: {
        low: { range: '0–1 bifate', text: 'Poți aștepta 1–2 zile înainte să cumperi.' },
        mid: { range: '2–3 bifate', text: 'Compară prețurile și verifică dacă intră în buget.' },
        high: { range: '4 din 4 bifate', text: 'Ai analizat atent această achiziție.' },
      },
      prompts: [
        { id: 'want-in-30-days', question: 'Îmi voi mai dori sau voi folosi asta peste 30 de zile?', detail: 'Ajută să eviți cumpărăturile din impuls.' },
        { id: 'replaces-existing', question: 'Înlocuiește ceva stricat sau care lipsește?', detail: 'Evită să cumperi dubluri pentru ce merge deja.' },
        { id: 'wait-48-hours', question: 'Am așteptat 48 de ore să mă gândesc?', detail: 'O scurtă pauză clarifică adesea alegerea.' },
        { id: 'worth-the-hours', question: 'Știind orele de muncă, merită să schimb acest timp?', detail: 'Compară prețul direct cu timpul tău.' },
      ],
      buildSummary: function (nec, freq, checked, total, hrsText) {
        var nLabel = nec === 'essential' ? 'esențială' : 'opțională';
        var fLabel = freq === 'recurring' ? 'lunară' : 'unică';
        var workText = hrsText ? hrsText + ' de muncă' : 'timpul tău de muncă';
        if (nec === 'essential' && checked >= 2) {
          return 'Achiziție ' + nLabel + ' ' + fLabel + ' — ' + checked + ' din ' + total + ' bifate. Costă ' + workText + '. Verifică dacă există o variantă mai ieftină.';
        }
        if (nec === 'discretionary' && checked === total) {
          return 'Achiziție ' + nLabel + ' ' + fLabel + ' — toate ' + total + ' bifate. Ai cântărit atent costul de ' + workText + '.';
        }
        if (nec === 'discretionary' && checked <= 1) {
          return 'Achiziție ' + nLabel + ' ' + fLabel + ' — ' + checked + ' din ' + total + ' bifate. Poți aștepta 48 de ore înainte să investești ' + workText + '.';
        }
        return 'Achiziție ' + nLabel + ' ' + fLabel + ' — ' + checked + ' din ' + total + ' bifate (' + workText + ').';
      },
      step4Title: 'Produse salvate pentru comparare',
      itemCount: function (n) { return n + ' ' + (n === 1 ? 'articol' : 'articole'); },
      liveSubtitle: 'Toate valorile se actualizează automat dacă schimbi salariul mai sus.',
      clearAll: 'Șterge tot',
      emptyMessage: 'Niciun articol salvat încă. Apasă „Salvează pentru comparare” mai sus.',
      saveCurrentItem: 'Salvează articolul curent',
      colItem: 'Articol',
      colPrice: 'Preț',
      colHours: 'Ore lucrate',
      colDays: 'Zile (8h)',
      colPct: '% din lună',
      colActions: 'Acțiuni',
      mobHours: 'Ore lucrate',
      mobDays: 'Zile',
      mobPct: '% din lună',
      edit: 'Editează',
      remove: 'Șterge',
      editAria: function (name) { return 'Editează „' + name + '” în calculator'; },
      removeAria: function (name) { return 'Șterge „' + name + '”'; },
    },
  };

  /* Small Inline SVG Icons (no external icon library needed) */
  var ICONS = {
    clock: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    globe: '<svg class="lang-globe" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
    reset: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>',
    refresh: function (spin) {
      return '<svg class="' + (spin ? 'spin' : '') + '" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>';
    },
    bookmark: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/><line x1="12" x2="12" y1="7" y2="13"/><line x1="15" x2="9" y1="10" y2="10"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    alert: '<svg class="alert-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;margin-top:2px"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>',
    pencil: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></svg>',
    trash: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>',
  };

  /* App State */
  var state = {
    language: 'en',
    inputs: {
      itemCurrency: 'USD',
      salaryCurrency: 'USD',
      itemName: TRANSLATIONS.en.defaultItemName,
      itemPrice: '299',
      incomeAmount: '5200',
      incomePeriod: 'monthly',
      hoursPerWeek: '40',
      useExpenses: false,
      monthlyExpenses: '0',
    },
    criteria: {
      necessity: 'discretionary',
      frequency: 'one-time',
      checkedPrompts: ['want-in-30-days'],
    },
    savedItems: [
      { id: 'seed-chair', name: TRANSLATIONS.en.seedChair, price: 540, currency: 'USD', necessity: 'essential', frequency: 'one-time' },
      { id: 'seed-coffee', name: TRANSLATIONS.en.seedCoffee, price: 180, currency: 'USD', necessity: 'discretionary', frequency: 'recurring' },
    ],
    justSaved: false,
    rateData: null,
    rateLoading: true,
    rateError: false,
  };

  var savedTimer = null;
  var appEl = document.getElementById('app');

  /* Helpers */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getLocale() {
    var found = LANGUAGES.find(function (l) { return l.code === state.language; });
    return found ? found.locale : 'en-US';
  }

  function getCurrencyMeta(code) {
    return CURRENCIES.find(function (c) { return c.code === code; }) || CURRENCIES[1];
  }

  function parsePositive(raw) {
    var trimmed = String(raw || '').trim();
    if (!trimmed) return 0;
    var num = Number(trimmed);
    return Number.isFinite(num) && num >= 0 ? num : 0;
  }

  function getMonthlyIncome(amount, period) {
    if (!Number.isFinite(amount) || amount <= 0) return 0;
    return period === 'yearly' ? amount / MONTHS_PER_YEAR : amount;
  }

  function getMonthlyHours(hpw) {
    if (!Number.isFinite(hpw) || hpw <= 0) return 0;
    return (hpw * WEEKS_PER_YEAR) / MONTHS_PER_YEAR;
  }

  function calculateCost(price, incomeAmount, period, hpw, useExpenses, monthlyExpenses) {
    var safePrice = Number.isFinite(price) && price >= 0 ? price : 0;
    var monthlyGross = getMonthlyIncome(incomeAmount, period);
    var expensesApplied = useExpenses ? Math.max(0, monthlyExpenses) : 0;
    var monthlyEffective = Math.max(0, monthlyGross - expensesApplied);
    var monthlyHours = getMonthlyHours(hpw);
    var isValidHours = monthlyHours > 0;
    var isValidIncome = monthlyGross > 0;
    var hasDiscretionaryMargin = !useExpenses || monthlyEffective > 0;

    var rawHourlyRate = isValidHours && isValidIncome ? monthlyGross / monthlyHours : 0;
    var effectiveHourlyRate = isValidHours && monthlyEffective > 0 ? monthlyEffective / monthlyHours : 0;

    var rawHoursRequired = rawHourlyRate > 0 ? safePrice / rawHourlyRate : (safePrice === 0 && isValidHours && isValidIncome ? 0 : null);
    var hoursRequired = effectiveHourlyRate > 0 ? safePrice / effectiveHourlyRate : (safePrice === 0 && isValidHours && monthlyEffective > 0 ? 0 : null);
    var workdaysRequired = hoursRequired !== null ? hoursRequired / HOURS_PER_WORKDAY : null;
    var percentOfMonth = monthlyEffective > 0 ? (safePrice / monthlyEffective) * 100 : null;

    return {
      isValidHours: isValidHours,
      isValidIncome: isValidIncome,
      hasDiscretionaryMargin: hasDiscretionaryMargin,
      itemPrice: safePrice,
      monthlyGross: monthlyGross,
      monthlyExpensesApplied: expensesApplied,
      monthlyEffective: monthlyEffective,
      rawHourlyRate: rawHourlyRate,
      effectiveHourlyRate: effectiveHourlyRate,
      rawHoursRequired: rawHoursRequired,
      hoursRequired: hoursRequired,
      workdaysRequired: workdaysRequired,
      percentOfMonth: percentOfMonth,
    };
  }

  function formatCurrency(val, decimals, code) {
    var meta = getCurrencyMeta(code);
    var dec = decimals !== undefined ? (code === 'HUF' ? Math.min(decimals, 0) : decimals) : meta.defaultDecimals;
    var safe = Number.isFinite(val) ? val : 0;
    return new Intl.NumberFormat(getLocale(), {
      style: 'currency',
      currency: meta.code,
      minimumFractionDigits: dec,
      maximumFractionDigits: dec,
    }).format(safe);
  }

  function formatNum(val, frac) {
    return new Intl.NumberFormat(getLocale(), {
      minimumFractionDigits: frac,
      maximumFractionDigits: frac,
    }).format(val);
  }

  function formatUnitValue(val, unit) {
    if (val === null || !Number.isFinite(val)) return '—';
    if (val === 0) return formatNum(0, 1) + ' ' + unit;
    if (val < 0.1) return formatNum(val, 2) + ' ' + unit;
    if (val < 100) return formatNum(val, 1) + ' ' + unit;
    return formatNum(Math.round(val), 0) + ' ' + unit;
  }

  function formatPercent(pct) {
    if (pct === null || !Number.isFinite(pct)) return '—';
    if (pct === 0) return formatNum(0, 1) + '%';
    if (pct < 0.1) return '<' + formatNum(0.1, 1) + '%';
    if (pct < 100) return formatNum(pct, 1) + '%';
    return formatNum(Math.round(pct), 0) + '%';
  }

  function formatRate(rate) {
    var maxD = rate >= 100 ? 2 : rate >= 1 ? 4 : 6;
    var minD = rate >= 100 ? 2 : rate >= 1 ? 2 : 4;
    return new Intl.NumberFormat(getLocale(), {
      minimumFractionDigits: minD,
      maximumFractionDigits: maxD,
    }).format(rate);
  }

  function getExchangeRate(from, to) {
    if (from === to) return 1;
    if (!state.rateData || !state.rateData.rates) return null;
    var f = state.rateData.rates[from];
    var t = state.rateData.rates[to];
    return f > 0 && t > 0 ? t / f : null;
  }

  function convertCurrency(amount, from, to) {
    if (!Number.isFinite(amount)) return null;
    if (from === to) return amount;
    var rate = getExchangeRate(from, to);
    return rate === null ? null : amount * rate;
  }

  function buildRateMap(raw) {
    var map = { EUR: 1 };
    var keys = ['USD', 'RON', 'HUF'];
    for (var i = 0; i < keys.length; i++) {
      var v = raw[keys[i]];
      if (typeof v !== 'number' || !Number.isFinite(v) || v <= 0) return null;
      map[keys[i]] = v;
    }
    return map;
  }

  function fetchRates() {
    state.rateLoading = true;
    state.rateError = false;
    render();

    fetch(FRANKFURTER_URL)
      .then(function (res) {
        if (!res.ok) throw new Error('Primary FX failed');
        return res.json();
      })
      .then(function (json) {
        var rates = json && json.rates ? buildRateMap(json.rates) : null;
        if (!rates) throw new Error('Invalid primary FX payload');
        state.rateData = {
          rates: rates,
          date: typeof json.date === 'string' ? json.date : new Date().toISOString().slice(0, 10),
          source: 'ECB',
        };
        state.rateLoading = false;
        render();
      })
      .catch(function () {
        fetch(OPEN_ER_API_URL)
          .then(function (res) {
            if (!res.ok) throw new Error('Fallback FX failed');
            return res.json();
          })
          .then(function (json) {
            var rates = json && json.rates ? buildRateMap(json.rates) : null;
            if (!rates) throw new Error('Invalid fallback FX payload');
            var parsed = json.time_last_update_utc ? new Date(json.time_last_update_utc) : null;
            var dateStr = parsed && !isNaN(parsed.getTime()) ? parsed.toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10);
            state.rateData = { rates: rates, date: dateStr, source: 'ExchangeRate-API' };
            state.rateLoading = false;
            render();
          })
          .catch(function () {
            state.rateError = true;
            state.rateLoading = false;
            render();
          });
      });
  }

  /* Actions */
  function changeLanguage(nextCode) {
    var nextT = TRANSLATIONS[nextCode];
    var defaults = ['en', 'hu', 'ro'].map(function (c) { return TRANSLATIONS[c].defaultItemName; });
    var chairs = ['en', 'hu', 'ro'].map(function (c) { return TRANSLATIONS[c].seedChair; });
    var coffees = ['en', 'hu', 'ro'].map(function (c) { return TRANSLATIONS[c].seedCoffee; });

    if (defaults.indexOf(state.inputs.itemName) !== -1) state.inputs.itemName = nextT.defaultItemName;
    else if (chairs.indexOf(state.inputs.itemName) !== -1) state.inputs.itemName = nextT.seedChair;
    else if (coffees.indexOf(state.inputs.itemName) !== -1) state.inputs.itemName = nextT.seedCoffee;

    state.savedItems = state.savedItems.map(function (item) {
      if (item.id === 'seed-chair') return Object.assign({}, item, { name: nextT.seedChair });
      if (item.id === 'seed-coffee') return Object.assign({}, item, { name: nextT.seedCoffee });
      return item;
    });

    state.language = nextCode;
    render();
  }

  function saveCurrentItem() {
    var t = TRANSLATIONS[state.language];
    var cleanName = state.inputs.itemName.trim() || t.untitledPurchase;
    var price = parsePositive(state.inputs.itemPrice);
    state.savedItems.unshift({
      id: Date.now() + '-' + Math.random().toString(36).slice(2, 7),
      name: cleanName,
      price: price,
      currency: state.inputs.itemCurrency,
      necessity: state.criteria.necessity,
      frequency: state.criteria.frequency,
    });
    state.justSaved = true;
    if (savedTimer) clearTimeout(savedTimer);
    savedTimer = setTimeout(function () {
      state.justSaved = false;
      render();
    }, 1800);
    render();
  }

  function resetAll() {
    var t = TRANSLATIONS[state.language];
    state.inputs = {
      itemCurrency: 'USD',
      salaryCurrency: 'USD',
      itemName: t.defaultItemName,
      itemPrice: '299',
      incomeAmount: '5200',
      incomePeriod: 'monthly',
      hoursPerWeek: '40',
      useExpenses: false,
      monthlyExpenses: '0',
    };
    state.criteria = {
      necessity: 'discretionary',
      frequency: 'one-time',
      checkedPrompts: ['want-in-30-days'],
    };
    state.justSaved = false;
    render();
  }

  /* Render helper that keeps focus & caret when typing */
  function render() {
    var activeEl = document.activeElement;
    var activeId = activeEl && activeEl.id ? activeEl.id : null;
    var selStart = null;
    var selEnd = null;
    if (activeEl && activeEl.tagName === 'INPUT' && activeEl.type === 'text') {
      try {
        selStart = activeEl.selectionStart;
        selEnd = activeEl.selectionEnd;
      } catch (e) {}
    }

    var t = TRANSLATIONS[state.language];
    document.documentElement.lang = state.language;
    document.title = t.documentTitle;

    var inp = state.inputs;
    var crit = state.criteria;
    var rawPrice = parsePositive(inp.itemPrice);
    var incomeNum = parsePositive(inp.incomeAmount);
    var hpwNum = parsePositive(inp.hoursPerWeek);
    var expNum = parsePositive(inp.monthlyExpenses);

    var itemMeta = getCurrencyMeta(inp.itemCurrency);
    var salaryMeta = getCurrencyMeta(inp.salaryCurrency);
    var currenciesDiffer = inp.itemCurrency !== inp.salaryCurrency;
    var activeRate = currenciesDiffer ? getExchangeRate(inp.itemCurrency, inp.salaryCurrency) : 1;
    var convertedPrice = convertCurrency(rawPrice, inp.itemCurrency, inp.salaryCurrency);
    var conversionUnavailable = currenciesDiffer && convertedPrice === null;

    var res = calculateCost(convertedPrice !== null ? convertedPrice : 0, incomeNum, inp.incomePeriod, hpwNum, inp.useExpenses, expNum);
    var canCalc = !conversionUnavailable && res.isValidHours && res.isValidIncome && res.hasDiscretionaryMargin;
    var expensesApplied = inp.useExpenses && res.monthlyExpensesApplied > 0;

    var monthlyEq = getMonthlyIncome(incomeNum, inp.incomePeriod);
    var yearlyEq = monthlyEq * MONTHS_PER_YEAR;

    var formattedHours = conversionUnavailable ? '—' : formatUnitValue(res.hoursRequired, t.hrs);
    var formattedDays = conversionUnavailable ? '—' : formatUnitValue(res.workdaysRequired, t.days);
    var formattedRate = res.effectiveHourlyRate > 0 ? formatCurrency(res.effectiveHourlyRate, undefined, inp.salaryCurrency) : '';
    var displayTitle = inp.itemName.trim() || t.untitledPurchase;

    var weekPct = canCalc && res.hoursRequired !== null && hpwNum > 0 ? Math.min(100, (res.hoursRequired / hpwNum) * 100) : 0;
    var weekPctText = canCalc && res.hoursRequired !== null && hpwNum > 0 ? formatPercent((res.hoursRequired / hpwNum) * 100) : '';

    var checkedCount = crit.checkedPrompts.length;
    var totalCount = t.prompts.length;
    var activeTier = checkedCount === totalCount ? 'high' : checkedCount >= 2 ? 'mid' : 'low';
    var freqLabel = crit.frequency === 'recurring' ? (state.language === 'en' ? 'recurring' : crit.frequency) : 'one-time';
    var annualCost = res.itemPrice * 12;
    var annualHours = res.hoursRequired !== null ? res.hoursRequired * 12 : null;

    function renderCurrencyButtons(kind, selected, ariaLabel) {
      return '<div role="group" aria-label="' + escapeHtml(ariaLabel) + '" class="currency-grid">' +
        CURRENCIES.map(function (c) {
          var isSel = selected === c.code;
          return '<button type="button" class="currency-btn' + (isSel ? ' active' : '') + '" data-action="currency" data-kind="' + kind + '" data-code="' + c.code + '" aria-pressed="' + isSel + '" aria-label="' + escapeHtml(ariaLabel + ': ' + c.code + ' (' + t.currencyNames[c.code] + ')') + '">' + c.code + '</button>';
        }).join('') +
        '</div>';
    }

    var fxHtml = '';
    if (currenciesDiffer) {
      if (state.rateLoading && !state.rateData) {
        fxHtml = '<div class="fx-box"><p class="fx-converted">' + escapeHtml(t.rateLoading) + '</p></div>';
      } else if (state.rateError && !state.rateData) {
        fxHtml = '<div class="fx-box"><div class="fx-error"><span>' + escapeHtml(t.rateError) + '</span><button type="button" class="btn-retry-sm" data-action="retry-rates">' + ICONS.refresh(false) + '<span>' + escapeHtml(t.retryRate) + '</span></button></div></div>';
      } else if (convertedPrice !== null && activeRate !== null && state.rateData) {
        fxHtml = '<div class="fx-box">' +
          '<p class="fx-converted tabular-nums">' + escapeHtml(t.convertedHint(formatCurrency(convertedPrice, undefined, inp.salaryCurrency), inp.itemCurrency, formatRate(activeRate), inp.salaryCurrency)) + '</p>' +
          '<div class="fx-meta"><span>' + escapeHtml(t.rateDateNote(state.rateData.date, state.rateData.source)) + '</span>' +
          '<button type="button" class="fx-refresh-btn" data-action="retry-rates"' + (state.rateLoading ? ' disabled' : '') + '>' + ICONS.refresh(state.rateLoading) + '<span>' + escapeHtml(t.refreshRate) + '</span></button></div></div>';
      }
    }

    var alertHtml = '';
    if (conversionUnavailable) {
      alertHtml = '<div role="status" class="alert alert-amber"><div class="alert-content">' + ICONS.alert + '<p>' + escapeHtml(state.rateLoading ? t.alertRateLoading : t.alertRateUnavailable) + '</p></div>' +
        (!state.rateLoading ? '<button type="button" class="btn-retry-amber" data-action="retry-rates">' + ICONS.refresh(false) + '<span>' + escapeHtml(t.retryRate) + '</span></button>' : '') + '</div>';
    } else if (!res.isValidHours) {
      alertHtml = '<div role="status" class="alert alert-amber"><div class="alert-content">' + ICONS.alert + '<p>' + t.alertZeroHours + '</p></div></div>';
    } else if (!res.isValidIncome) {
      alertHtml = '<div role="status" class="alert alert-amber"><div class="alert-content">' + ICONS.alert + '<p>' + t.alertZeroIncome(formatCurrency(0, 0, inp.salaryCurrency)) + '</p></div></div>';
    } else if (!res.hasDiscretionaryMargin) {
      alertHtml = '<div role="status" class="alert alert-danger"><div class="alert-content">' + ICONS.alert + '<div><p><strong>' + escapeHtml(t.alertExpensesExceedTitle) + '</strong></p><p class="alert-danger-detail">' + escapeHtml(t.alertExpensesExceedDetail(formatCurrency(res.rawHourlyRate, undefined, inp.salaryCurrency) + t.perHour, formatUnitValue(res.rawHoursRequired, t.hrs))) + '</p></div></div></div>';
    }

    var stripHtml = '';
    if (!conversionUnavailable && expensesApplied && res.hasDiscretionaryMargin) {
      var beforeStr = res.rawHoursRequired !== null && res.rawHourlyRate > 0 ? formatUnitValue(res.rawHoursRequired, t.hrs) + ' · ' + formatCurrency(res.rawHourlyRate, undefined, inp.salaryCurrency) + t.perHour : '—';
      var afterStr = res.hoursRequired !== null && res.effectiveHourlyRate > 0 ? formattedHours + ' · ' + formatCurrency(res.effectiveHourlyRate, undefined, inp.salaryCurrency) + t.perHour : '—';
      stripHtml = '<div class="divider-top stack-2"><p class="field-label-inline">' + escapeHtml(t.comparisonStripTitle) + '</p>' +
        '<div class="comparison-strip-grid">' +
        '<div class="strip-box"><span class="strip-label">' + escapeHtml(t.beforeFixedExpenses) + '</span><span class="strip-val tabular-nums">' + escapeHtml(beforeStr) + '</span></div>' +
        '<div class="strip-box strip-box-after"><span class="strip-label">' + escapeHtml(t.afterFixedExpenses) + '</span><span class="strip-val tabular-nums">' + escapeHtml(afterStr) + '</span></div>' +
        '</div></div>';
    }

    var savedHtml = '';
    if (state.savedItems.length === 0) {
      savedHtml = '<div class="empty-state"><p>' + escapeHtml(t.emptyMessage) + '</p><button type="button" class="btn-primary" data-action="save-item">' + escapeHtml(t.saveCurrentItem) + '</button></div>';
    } else {
      var tableRows = state.savedItems.map(function (item) {
        var conv = convertCurrency(item.price, item.currency, inp.salaryCurrency);
        var calc = conv !== null ? calculateCost(conv, incomeNum, inp.incomePeriod, hpwNum, inp.useExpenses, expNum) : null;
        var differs = item.currency !== inp.salaryCurrency;
        var necText = item.necessity === 'essential' ? t.essentialShort : t.discretionaryShort;
        var fText = item.frequency === 'recurring' ? t.monthlyShort : t.oneTime;
        return '<tr>' +
          '<td><div class="row-item-name">' + escapeHtml(item.name) + '</div><div class="row-item-meta">' + escapeHtml(necText + ' · ' + fText) + '</div></td>' +
          '<td class="text-right tabular-nums nowrap"><div>' + escapeHtml(formatCurrency(item.price, undefined, item.currency)) + '</div>' + (differs && conv !== null ? '<div class="row-converted">≈ ' + escapeHtml(formatCurrency(conv, undefined, inp.salaryCurrency)) + '</div>' : '') + '</td>' +
          '<td class="text-right tabular-nums nowrap row-hours">' + escapeHtml(calc ? formatUnitValue(calc.hoursRequired, t.hrs) : '—') + '</td>' +
          '<td class="text-right tabular-nums nowrap">' + escapeHtml(calc ? formatUnitValue(calc.workdaysRequired, t.days) : '—') + '</td>' +
          '<td class="text-right tabular-nums nowrap">' + escapeHtml(calc ? formatPercent(calc.percentOfMonth) : '—') + '</td>' +
          '<td class="text-right"><div class="row-actions">' +
          '<button type="button" class="btn-edit" data-action="edit-item" data-id="' + escapeHtml(item.id) + '" aria-label="' + escapeHtml(t.editAria(item.name)) + '"><span>' + escapeHtml(t.edit) + '</span>' + ICONS.pencil + '</button>' +
          '<button type="button" class="btn-remove" data-action="remove-item" data-id="' + escapeHtml(item.id) + '" aria-label="' + escapeHtml(t.removeAria(item.name)) + '">' + ICONS.trash + '<span>' + escapeHtml(t.remove) + '</span></button>' +
          '</div></td></tr>';
      }).join('');

      var mobileCards = state.savedItems.map(function (item) {
        var conv = convertCurrency(item.price, item.currency, inp.salaryCurrency);
        var calc = conv !== null ? calculateCost(conv, incomeNum, inp.incomePeriod, hpwNum, inp.useExpenses, expNum) : null;
        var differs = item.currency !== inp.salaryCurrency;
        var necText = item.necessity === 'essential' ? t.essentialShort : t.discretionaryShort;
        var fText = item.frequency === 'recurring' ? t.monthlyShort : t.oneTime;
        return '<div class="mobile-item-card">' +
          '<div class="mobile-item-top"><div><p class="row-item-name">' + escapeHtml(item.name) + '</p><p class="row-item-meta">' + escapeHtml(necText + ' · ' + fText) + '</p></div>' +
          '<div class="text-right tabular-nums nowrap"><strong>' + escapeHtml(formatCurrency(item.price, undefined, item.currency)) + '</strong>' + (differs && conv !== null ? '<div class="row-converted">≈ ' + escapeHtml(formatCurrency(conv, undefined, inp.salaryCurrency)) + '</div>' : '') + '</div></div>' +
          '<div class="mobile-item-stats tabular-nums">' +
          '<div><span class="mobile-stat-label">' + escapeHtml(t.mobHours) + '</span><strong class="row-hours">' + escapeHtml(calc ? formatUnitValue(calc.hoursRequired, t.hrs) : '—') + '</strong></div>' +
          '<div><span class="mobile-stat-label">' + escapeHtml(t.mobDays) + '</span><strong>' + escapeHtml(calc ? formatUnitValue(calc.workdaysRequired, t.days) : '—') + '</strong></div>' +
          '<div><span class="mobile-stat-label">' + escapeHtml(t.mobPct) + '</span><strong>' + escapeHtml(calc ? formatPercent(calc.percentOfMonth) : '—') + '</strong></div></div>' +
          '<div class="mobile-item-actions">' +
          '<button type="button" class="btn-edit" data-action="edit-item" data-id="' + escapeHtml(item.id) + '" aria-label="' + escapeHtml(t.editAria(item.name)) + '"><span>' + escapeHtml(t.edit) + '</span>' + ICONS.pencil + '</button>' +
          '<button type="button" class="btn-remove" data-action="remove-item" data-id="' + escapeHtml(item.id) + '" aria-label="' + escapeHtml(t.removeAria(item.name)) + '">' + ICONS.trash + '<span>' + escapeHtml(t.remove) + '</span></button>' +
          '</div></div>';
      }).join('');

      savedHtml = '<div class="desktop-table-wrap"><table class="compare-table"><thead><tr>' +
        '<th scope="col">' + escapeHtml(t.colItem) + '</th>' +
        '<th scope="col" class="text-right">' + escapeHtml(t.colPrice) + '</th>' +
        '<th scope="col" class="text-right">' + escapeHtml(t.colHours) + '</th>' +
        '<th scope="col" class="text-right">' + escapeHtml(t.colDays) + '</th>' +
        '<th scope="col" class="text-right">' + escapeHtml(t.colPct) + '</th>' +
        '<th scope="col" class="text-right">' + escapeHtml(t.colActions) + '</th>' +
        '</tr></thead><tbody>' + tableRows + '</tbody></table></div>' +
        '<div class="mobile-cards">' + mobileCards + '</div>';
    }

    var itemWide = itemMeta.prefix.length > 1;
    var salWide = salaryMeta.prefix.length > 1;

    appEl.innerHTML =
      '<header class="site-header"><div class="header-inner">' +
      '<a href="#calculator" class="brand-link"><span class="brand-badge">' + ICONS.clock + '</span><span>' + escapeHtml(t.brand) + '</span></a>' +
      '<nav class="desktop-nav" aria-label="' + escapeHtml(t.navAria) + '">' +
      '<a href="#calculator">' + escapeHtml(t.navCalculator) + '</a>' +
      '<a href="#decision-guide">' + escapeHtml(t.navGuide) + '</a>' +
      '<a href="#compare">' + escapeHtml(t.navSaved(state.savedItems.length)) + '</a></nav>' +
      '<div class="lang-wrap">' + ICONS.globe + '<div role="group" aria-label="' + escapeHtml(t.languageLabel) + '" class="lang-group">' +
      LANGUAGES.map(function (l) {
        var sel = state.language === l.code;
        return '<button type="button" class="lang-btn' + (sel ? ' active' : '') + '" data-action="lang" data-code="' + l.code + '" aria-pressed="' + sel + '" aria-label="' + escapeHtml(l.nativeName) + '">' + l.shortLabel + '</button>';
      }).join('') +
      '</div></div></div></header>' +

      '<main id="calculator" class="page-main">' +
      '<div class="hero"><h1>' + escapeHtml(t.heroTitle) + '</h1><p>' + escapeHtml(t.heroSubtitle) + '</p></div>' +

      '<nav class="mobile-nav" aria-label="' + escapeHtml(t.navAria) + '">' +
      '<a href="#inputs-section">' + escapeHtml(t.navCalculator) + '</a>' +
      '<a href="#decision-guide">' + escapeHtml(t.navGuideShort) + '</a>' +
      '<a href="#compare">' + escapeHtml(t.navSavedShort(state.savedItems.length)) + '</a></nav>' +

      '<div class="workspace-grid">' +
      /* Step 1 */
      '<section id="inputs-section" class="card card-inputs" aria-labelledby="inputs-heading">' +
      '<div class="stack-5">' +
      '<div class="card-header card-header-nowrap">' +
      '<div class="step-heading-group"><span class="step-badge" aria-hidden="true">1</span>' +
      '<div><h2 id="inputs-heading" class="card-title">' + escapeHtml(t.step1Title) + '</h2><p class="card-subtitle">' + escapeHtml(t.step1Subtitle) + '</p></div></div>' +
      '<button type="button" class="btn-reset" data-action="reset">' + ICONS.reset + '<span>' + escapeHtml(t.reset) + '</span></button></div>' +

      '<div><label for="item-name" class="field-label">' + escapeHtml(t.itemNameLabel) + ' <span class="field-optional">' + escapeHtml(t.optional) + '</span></label>' +
      '<input id="item-name" type="text" class="text-input" value="' + escapeHtml(inp.itemName) + '" placeholder="' + escapeHtml(t.itemNamePlaceholder) + '" /></div>' +

      '<div class="stack-2"><div class="row-between"><label for="item-price" class="field-label-inline">' + escapeHtml(t.itemPriceLabel) + '</label><span class="field-hint-top">' + escapeHtml(t.itemCurrencyLabel) + '</span></div>' +
      renderCurrencyButtons('item', inp.itemCurrency, t.itemCurrencyAria) +
      '<div class="input-wrap"><span class="input-prefix' + (itemWide ? ' wide' : '') + '" aria-hidden="true">' + escapeHtml(itemMeta.prefix) + '</span>' +
      '<input id="item-price" type="number" inputmode="decimal" min="0" step="' + (itemMeta.defaultDecimals === 0 ? '1' : '0.01') + '" class="text-input num ' + (itemWide ? 'pad-prefix-lg' : 'pad-prefix-sm') + '" value="' + escapeHtml(inp.itemPrice) + '" placeholder="' + (itemMeta.defaultDecimals === 0 ? '0' : '0.00') + '" /></div>' +
      fxHtml + '</div>' +

      '<div class="stack-2 divider-top"><div class="row-between"><label for="income-amount" class="field-label-inline">' + escapeHtml(inp.incomePeriod === 'monthly' ? t.monthlyIncomeLabel : t.yearlyIncomeLabel) + '</label>' +
      '<div role="group" aria-label="' + escapeHtml(t.incomePeriodAria) + '" class="segmented-group">' +
      '<button type="button" class="seg-btn' + (inp.incomePeriod === 'monthly' ? ' active' : '') + '" data-action="period" data-val="monthly" aria-pressed="' + (inp.incomePeriod === 'monthly') + '">' + escapeHtml(t.monthly) + '</button>' +
      '<button type="button" class="seg-btn' + (inp.incomePeriod === 'yearly' ? ' active' : '') + '" data-action="period" data-val="yearly" aria-pressed="' + (inp.incomePeriod === 'yearly') + '">' + escapeHtml(t.yearly) + '</button>' +
      '</div></div>' +
      '<span class="field-hint-top">' + escapeHtml(t.salaryCurrencyLabel) + '</span>' +
      renderCurrencyButtons('salary', inp.salaryCurrency, t.salaryCurrencyAria) +
      '<div class="input-wrap"><span class="input-prefix' + (salWide ? ' wide' : '') + '" aria-hidden="true">' + escapeHtml(salaryMeta.prefix) + '</span>' +
      '<input id="income-amount" type="number" inputmode="decimal" min="0" step="100" class="text-input num pad-suffix-md ' + (salWide ? 'pad-prefix-lg' : 'pad-prefix-sm') + '" value="' + escapeHtml(inp.incomeAmount) + '" placeholder="' + (inp.incomePeriod === 'monthly' ? '5200' : '62400') + '" />' +
      '<span class="input-suffix" aria-hidden="true">' + escapeHtml(inp.incomePeriod === 'monthly' ? t.perMonthUnit : t.perYearUnit) + '</span></div>' +
      '<p class="helper-text tabular-nums">' + escapeHtml(inp.incomePeriod === 'monthly' ? t.equalsYearly(formatCurrency(yearlyEq, 0, inp.salaryCurrency)) : t.equalsMonthly(formatCurrency(monthlyEq, undefined, inp.salaryCurrency))) + '</p></div>' +

      '<div><label for="hours-per-week" class="field-label">' + escapeHtml(t.hoursPerWeekLabel) + '</label>' +
      '<div class="input-wrap"><input id="hours-per-week" type="number" inputmode="decimal" min="0" max="168" step="1" class="text-input num pad-suffix-lg" value="' + escapeHtml(inp.hoursPerWeek) + '" placeholder="40" />' +
      '<span class="input-suffix" aria-hidden="true">' + escapeHtml(t.hrsPerWeek) + '</span></div></div>' +
      '</div>' +

      '<div class="expenses-box"><div class="expenses-head"><div><label for="toggle-expenses" class="field-label-inline" style="cursor:pointer">' + escapeHtml(t.expensesToggleLabel) + '</label><p class="card-subtitle">' + escapeHtml(t.expensesToggleHint) + '</p></div>' +
      '<button id="toggle-expenses" type="button" role="switch" aria-checked="' + inp.useExpenses + '" aria-label="' + escapeHtml(t.expensesToggleLabel) + '" class="switch-btn' + (inp.useExpenses ? ' checked' : '') + '" data-action="toggle-expenses"><span class="switch-knob"></span></button></div>' +
      (inp.useExpenses
        ? '<div><label for="monthly-expenses" class="field-label">' + escapeHtml(t.monthlyExpensesLabel) + ' (' + inp.salaryCurrency + ')</label>' +
          '<div class="input-wrap"><span class="input-prefix' + (salWide ? ' wide' : '') + '" aria-hidden="true">' + escapeHtml(salaryMeta.prefix) + '</span>' +
          '<input id="monthly-expenses" type="number" inputmode="decimal" min="0" step="50" class="text-input num pad-suffix-md ' + (salWide ? 'pad-prefix-lg' : 'pad-prefix-sm') + '" value="' + escapeHtml(inp.monthlyExpenses) + '" placeholder="0" />' +
          '<span class="input-suffix" aria-hidden="true">' + escapeHtml(t.perMonthUnit) + '</span></div></div>'
        : '') +
      '</div></section>' +

      /* Step 2 */
      '<section id="result-section" class="card card-result" aria-labelledby="breakdown-heading">' +
      '<div class="card-header"><div class="step-heading-group"><span class="step-badge step-badge-aqua" aria-hidden="true">2</span>' +
      '<div><h2 id="breakdown-heading" class="card-title">' + escapeHtml(t.step2Title) + '</h2><p class="card-subtitle">' + escapeHtml(t.step2Subtitle) + '</p></div></div>' +
      '<button type="button" class="btn-primary' + (state.justSaved ? ' is-saved' : '') + '" data-action="save-item">' + (state.justSaved ? ICONS.check + '<span>' + escapeHtml(t.saved) + '</span>' : ICONS.bookmark + '<span>' + escapeHtml(t.saveToCompare) + '</span>') + '</button></div>' +

      '<div class="row-baseline"><p class="result-item-name">' + escapeHtml(displayTitle) + '</p>' +
      '<p class="result-price-meta tabular-nums"><span class="result-price-strong">' + escapeHtml(formatCurrency(rawPrice, undefined, inp.itemCurrency)) + '</span>' +
      (currenciesDiffer && convertedPrice !== null ? '<span class="result-converted">(≈ ' + escapeHtml(formatCurrency(convertedPrice, undefined, inp.salaryCurrency)) + ')</span>' : '') +
      '<span aria-hidden="true" style="margin:0 6px;color:var(--border-input)">·</span>' + escapeHtml(expensesApplied ? t.discretionaryBasis : t.rawBasis) + '</p></div>' +

      alertHtml +

      '<div class="hero-answer-box"><div><p class="answer-label">' + escapeHtml(t.timeCostLabel) + '</p>' +
      '<div class="answer-numbers tabular-nums"><span data-testid="hours-required" class="answer-hours">' + escapeHtml(formattedHours) + '</span>' +
      '<span data-testid="workdays-required" class="answer-days">' + escapeHtml(!conversionUnavailable && res.workdaysRequired !== null ? t.workdaysSuffix(formattedDays) : '—') + '</span></div></div>' +
      (canCalc ? '<p class="answer-sentence">' + escapeHtml(t.plainSentence(displayTitle, formattedHours, formattedDays)) + '</p>' : '') +
      '<div><div class="progress-track"><div class="progress-fill" style="width:' + weekPct + '%"></div></div>' +
      '<p class="progress-caption tabular-nums">' + escapeHtml(canCalc && hpwNum > 0 ? t.workweekShare(weekPctText, hpwNum) : t.adjustWageHint) + '</p></div></div>' +

      '<div class="metrics-grid">' +
      '<div class="metric-card"><p class="metric-label">' + escapeHtml(t.hourlyRateLabel) + '</p><p data-testid="effective-hourly-rate" class="metric-value tabular-nums">' + (formattedRate ? '<span>' + escapeHtml(formattedRate) + '</span><span class="metric-unit">' + escapeHtml(t.perHour) + '</span>' : '—') + '</p><p class="metric-hint">' + escapeHtml(expensesApplied ? t.discretionaryBasis : t.grossRateHint) + '</p></div>' +
      '<div class="metric-card"><p class="metric-label">' + escapeHtml(t.workdaysNeededLabel) + '</p><p class="metric-value tabular-nums">' + escapeHtml(formattedDays) + '</p><p class="metric-hint">' + escapeHtml(t.workdaysHint) + '</p></div>' +
      '<div class="metric-card"><p class="metric-label">' + escapeHtml(t.shareOfMonthLabel) + '</p><p data-testid="percent-of-month" class="metric-value tabular-nums">' + escapeHtml(conversionUnavailable ? '—' : formatPercent(res.percentOfMonth)) + '</p><p class="metric-hint tabular-nums">' + escapeHtml(res.monthlyEffective > 0 ? t.ofMonthlyIncome(formatCurrency(res.monthlyEffective, 0, inp.salaryCurrency)) : t.monthlyBasisHint) + '</p></div>' +
      '</div>' + stripHtml + '</section>' +
      '</div>' +

      /* Step 3 */
      '<section id="decision-guide" class="card" aria-labelledby="decision-heading">' +
      '<div class="card-header"><div class="step-heading-group"><span class="step-badge" aria-hidden="true">3</span>' +
      '<div><h2 id="decision-heading" class="card-title">' + escapeHtml(t.step3Title) + '</h2><p class="card-subtitle">' + escapeHtml(t.step3Subtitle) + '</p></div></div>' +
      '<span class="checked-badge tabular-nums">' + escapeHtml(t.checkedCount(checkedCount, totalCount)) + '</span></div>' +

      '<div class="decision-toggles">' +
      '<div class="stack-2"><span class="field-label-inline">' + escapeHtml(t.needLevelLabel) + '</span>' +
      '<div role="group" aria-label="' + escapeHtml(t.needLevelAria) + '" class="toggle-pair">' +
      '<button type="button" class="choice-btn' + (crit.necessity === 'essential' ? ' active' : '') + '" data-action="necessity" data-val="essential" aria-pressed="' + (crit.necessity === 'essential') + '">' + escapeHtml(t.essential) + '</button>' +
      '<button type="button" class="choice-btn' + (crit.necessity === 'discretionary' ? ' active' : '') + '" data-action="necessity" data-val="discretionary" aria-pressed="' + (crit.necessity === 'discretionary') + '">' + escapeHtml(t.discretionary) + '</button></div>' +
      '<p class="helper-text">' + escapeHtml(crit.necessity === 'essential' ? t.essentialDesc : t.discretionaryDesc) + '</p></div>' +

      '<div class="stack-2"><span class="field-label-inline">' + escapeHtml(t.cadenceLabel) + '</span>' +
      '<div role="group" aria-label="' + escapeHtml(t.cadenceAria) + '" class="toggle-pair">' +
      '<button type="button" class="choice-btn' + (crit.frequency === 'one-time' ? ' active' : '') + '" data-action="frequency" data-val="one-time" aria-pressed="' + (crit.frequency === 'one-time') + '">' + escapeHtml(t.oneTime) + '</button>' +
      '<button type="button" class="choice-btn' + (crit.frequency === 'recurring' ? ' active' : '') + '" data-action="frequency" data-val="recurring" aria-pressed="' + (crit.frequency === 'recurring') + '">' + escapeHtml(t.everyMonth) + '</button></div>' +
      '<p class="helper-text tabular-nums">' + escapeHtml(crit.frequency === 'recurring' ? t.recurringTotal(formatCurrency(annualCost, undefined, inp.salaryCurrency), annualHours !== null ? formatUnitValue(annualHours, t.hrs) : null) : t.oneTimeDesc) + '</p></div>' +
      '</div>' +

      '<div class="divider-top stack-4"><div><p class="field-label-inline">' + escapeHtml(t.checklistHeading) + '</p><p class="card-subtitle">' + escapeHtml(t.checklistNote) + '</p></div>' +
      '<div class="checklist-grid">' +
      t.prompts.map(function (p) {
        var isChecked = crit.checkedPrompts.indexOf(p.id) !== -1;
        return '<label for="prompt-' + p.id + '" class="check-card' + (isChecked ? ' checked' : '') + '">' +
          '<input id="prompt-' + p.id + '" type="checkbox" data-prompt="' + p.id + '"' + (isChecked ? ' checked' : '') + ' />' +
          '<span><span class="check-title">' + escapeHtml(p.question) + '</span><span class="check-detail">' + escapeHtml(p.detail) + '</span></span></label>';
      }).join('') +
      '</div></div>' +

      '<div class="summary-box"><p data-testid="decision-summary" class="summary-text"><strong style="margin-right:6px">' + escapeHtml(t.summaryLabel) + '</strong>' + escapeHtml(t.buildSummary(crit.necessity, freqLabel, checkedCount, totalCount, res.hoursRequired !== null ? formattedHours : null)) + '</p>' +
      '<div class="guide-section"><p class="field-label-inline">' + escapeHtml(t.guideLabel) + '</p>' +
      '<div class="guide-grid">' +
      ['low', 'mid', 'high'].map(function (tierKey) {
        var tier = t.guideTiers[tierKey];
        var isCurr = activeTier === tierKey;
        return '<div class="guide-tier' + (isCurr ? ' active' : '') + '"' + (isCurr ? ' aria-current="true"' : '') + '><span class="guide-tier-range">' + escapeHtml(tier.range) + '</span><span class="guide-tier-text">' + escapeHtml(tier.text) + '</span></div>';
      }).join('') +
      '</div></div></div></section>' +

      /* Step 4 */
      '<section id="compare" class="card" aria-labelledby="compare-heading">' +
      '<div class="card-header"><div class="step-heading-group"><span class="step-badge" aria-hidden="true">4</span>' +
      '<div><h2 id="compare-heading" class="card-title">' + escapeHtml(t.step4Title) + '</h2>' +
      '<p class="card-subtitle card-subtitle-flex"><span data-testid="compare-count" style="font-weight:600;color:var(--ink)" class="tabular-nums">' + escapeHtml(t.itemCount(state.savedItems.length)) + '</span><span class="dot-sep" aria-hidden="true">·</span><span>' + escapeHtml(t.liveSubtitle) + '</span></p></div></div>' +
      (state.savedItems.length > 0 ? '<button type="button" class="btn-clear" data-action="clear-all">' + escapeHtml(t.clearAll) + '</button>' : '') + '</div>' +
      savedHtml + '</section>' +
      '</main>';

    if (activeId) {
      var restored = document.getElementById(activeId);
      if (restored) {
        restored.focus();
        if (selStart !== null && restored.type === 'text') {
          try { restored.setSelectionRange(selStart, selEnd); } catch (e) {}
        }
      }
    }
  }

  /* Event Delegation */
  appEl.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-action]');
    if (!btn) return;
    var action = btn.getAttribute('data-action');
    if (action === 'lang') {
      changeLanguage(btn.getAttribute('data-code'));
    } else if (action === 'currency') {
      var kind = btn.getAttribute('data-kind');
      var code = btn.getAttribute('data-code');
      if (kind === 'item') state.inputs.itemCurrency = code;
      else state.inputs.salaryCurrency = code;
      state.justSaved = false;
      render();
    } else if (action === 'period') {
      state.inputs.incomePeriod = btn.getAttribute('data-val');
      state.justSaved = false;
      render();
    } else if (action === 'toggle-expenses') {
      state.inputs.useExpenses = !state.inputs.useExpenses;
      state.justSaved = false;
      render();
    } else if (action === 'retry-rates') {
      fetchRates();
    } else if (action === 'reset') {
      resetAll();
    } else if (action === 'save-item') {
      saveCurrentItem();
    } else if (action === 'necessity') {
      state.criteria.necessity = btn.getAttribute('data-val');
      render();
    } else if (action === 'frequency') {
      state.criteria.frequency = btn.getAttribute('data-val');
      render();
    } else if (action === 'clear-all') {
      state.savedItems = [];
      render();
    } else if (action === 'remove-item') {
      var remId = btn.getAttribute('data-id');
      state.savedItems = state.savedItems.filter(function (i) { return i.id !== remId; });
      render();
    } else if (action === 'edit-item') {
      var editId = btn.getAttribute('data-id');
      var found = state.savedItems.find(function (i) { return i.id === editId; });
      if (found) {
        state.inputs.itemName = found.name;
        state.inputs.itemPrice = String(found.price);
        state.inputs.itemCurrency = found.currency;
        state.criteria.necessity = found.necessity;
        state.criteria.frequency = found.frequency;
        state.justSaved = false;
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  });

  appEl.addEventListener('input', function (e) {
    var el = e.target;
    if (el.id === 'item-name') state.inputs.itemName = el.value;
    else if (el.id === 'item-price') state.inputs.itemPrice = el.value;
    else if (el.id === 'income-amount') state.inputs.incomeAmount = el.value;
    else if (el.id === 'hours-per-week') state.inputs.hoursPerWeek = el.value;
    else if (el.id === 'monthly-expenses') state.inputs.monthlyExpenses = el.value;
    else return;
    state.justSaved = false;
    render();
  });

  appEl.addEventListener('change', function (e) {
    var el = e.target;
    if (el.matches('input[type="checkbox"][data-prompt]')) {
      var id = el.getAttribute('data-prompt');
      var idx = state.criteria.checkedPrompts.indexOf(id);
      if (el.checked && idx === -1) state.criteria.checkedPrompts.push(id);
      else if (!el.checked && idx !== -1) state.criteria.checkedPrompts.splice(idx, 1);
      render();
    }
  });

  /* Init */
  render();
  fetchRates();
})();
