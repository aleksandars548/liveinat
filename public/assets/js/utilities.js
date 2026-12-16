/**
 * LiveInAustria.com — Phase 5 Interactive Utilities Engine
 * 100% client-side (zero PII sent to any server), zero dependencies.
 * Powers:
 *  1. English-to-German Meldezettel Printable/PDF Form Helper
 *  2. Austrian Bureaucracy German Letter Generator (5 official-style templates)
 *  3. Interactive Austria Cost of Living Estimator (5 cities, 2026 rates + 14-salary net surplus)
 */
(function () {
  function track(eventName, params) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params || {});
    }
  }

  function esc(str) {
    return String(str || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function copyText(text, statusEl, msg) {
    var done = function () {
      if (!statusEl) return;
      statusEl.textContent = msg || 'Copied to clipboard';
      setTimeout(function () {
        if (statusEl.textContent === (msg || 'Copied to clipboard')) statusEl.textContent = '';
      }, 2800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () {});
    } else {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'absolute';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        done();
      } catch (e) {}
    }
  }

  function formatAustrianDate(iso) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return iso || '—';
    return m[3] + '.' + m[2] + '.' + m[1];
  }

  function formatGermanLongDate(d) {
    var months = ['Jänner', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
    return d.getDate() + '. ' + months[d.getMonth()] + ' ' + d.getFullYear();
  }

  // ---------------------------------------------------------------------------
  // 1. ENGLISH-TO-GERMAN MELDEZETTEL FORM HELPER
  // ---------------------------------------------------------------------------
  function setupMeldezettelHelper() {
    var root = document.querySelector('[data-meldezettel-helper]');
    if (!root) return;
    var form = root.querySelector('form');
    var preview = root.querySelector('[data-mz-preview]');
    var statusEl = root.querySelector('[data-mz-status]');
    if (!form || !preview) return;

    function val(name) {
      var el = form.elements[name];
      return el ? String(el.value || '').trim() : '';
    }

    function buildRows() {
      var addrParts = [val('street'), val('houseNo')].filter(Boolean).join(' ');
      if (val('stiege')) addrParts += ' / Stiege ' + val('stiege');
      if (val('door')) addrParts += ' / Top ' + val('door');
      var cityLine = [val('plz'), val('city')].filter(Boolean).join(' ');
      var isMain = val('resType') === 'haupt';
      var movingFromAbroad = val('fromAbroad') === 'yes';

      return [
        { section: '1. Persönliche Daten (Personal Details)', rows: [
          ['Familienname (Surname)', val('surname') || '—'],
          ['Vorname(n) (Given name/s)', val('givenName') || '—'],
          ['Geburtsdatum (Date of birth)', formatAustrianDate(val('dob'))],
          ['Geburtsort (Place of birth)', val('pob') || '—'],
          ['Geschlecht (Sex)', val('sex') || '—'],
          ['Familienstand (Marital status)', val('marital') || '—'],
          ['Staatsangehörigkeit (Citizenship)', val('citizenship') || '—'],
          ['Religionsbekenntnis (Religion, optional)', val('religion') || '(nicht angegeben / optional)']
        ]},
        { section: '2. Reisedokument (Foreign Passport / Travel Document)', rows: [
          ['Art des Dokuments (Document type)', val('docType') || 'Reisepass'],
          ['Dokumentennummer (Passport number)', val('docNumber') || '—'],
          ['Ausstellungsdatum (Date of issue)', formatAustrianDate(val('docDate'))],
          ['Ausstellende Behörde / Staat (Issuing authority)', val('docAuthority') || '—']
        ]},
        { section: '3. Anmeldung der Unterkunft (Austrian Address Registration)', rows: [
          ['Straße, Hausnummer, Stiege, Tür', addrParts || '—'],
          ['PLZ & Ort (Postcode & City)', cityLine || '—'],
          ['Art des Wohnsitzes (Residence type)', isMain ? 'Hauptwohnsitz (Main residence — tick JA)' : 'Nebenwohnsitz (Secondary residence — tick NEIN)'],
          ['Zuzug aus dem Ausland? (Moving from abroad?)', movingFromAbroad ? 'JA — Staat: ' + (val('prevCountry') || '—') : 'NEIN (Ummeldung innerhalb Österreichs)'],
          ['Einzugsdatum (Move-in date — 3-day rule starts here)', formatAustrianDate(val('moveInDate'))]
        ]},
        { section: '4. Unterkunftgeber (Accommodation Provider / Landlord)', rows: [
          ['Name Unterkunftgeber (Landlord / Main tenant)', val('landlordName') || '—'],
          ['Unterschrift Unterkunftgeber (Landlord signature)', 'Required in ink on the official paper Meldezettel'],
          ['Unterschrift Meldepflichtige/r (Your signature)', 'Sign & date before submitting at Meldeamt']
        ]}
      ];
    }

    function render() {
      var groups = buildRows();
      preview.innerHTML =
        '<div class="mz-sheet-head">' +
        '<div><strong>Meldezettel — German Transcription Sheet</strong><span>Prepared in Austrian field order (DD.MM.YYYY) for copying onto the official oesterreich.gv.at form</span></div>' +
        '<span class="mz-sheet-badge">Draft Helper · Not Official Form</span>' +
        '</div>' +
        groups.map(function (g) {
          return '<div class="mz-group"><h4>' + esc(g.section) + '</h4><table class="mz-table"><tbody>' +
            g.rows.map(function (r) {
              return '<tr><th>' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>';
            }).join('') +
            '</tbody></table></div>';
        }).join('') +
        '<p class="mz-sheet-foot">Bring this reference sheet, the official signed paper Meldezettel PDF (oesterreich.gv.at/formsearch/form/233), and your valid passport to your local Meldeamt within 3 days of moving in.</p>';
    }

    form.addEventListener('input', render);
    form.addEventListener('change', render);

    var copyBtn = root.querySelector('[data-mz-copy]');
    if (copyBtn) copyBtn.addEventListener('click', function () {
      var groups = buildRows();
      var lines = ['MELDEZETTEL GERMAN FIELD REFERENCE (LiveInAustria.com)'];
      groups.forEach(function (g) {
        lines.push('', g.section.toUpperCase());
        g.rows.forEach(function (r) { lines.push(r[0] + ': ' + r[1]); });
      });
      copyText(lines.join('\n'), statusEl, 'German field summary copied');
      track('meldezettel_helper_copy', { residence_type: val('resType') });
    });

    var printBtn = root.querySelector('[data-mz-print]');
    if (printBtn) printBtn.addEventListener('click', function () {
      track('meldezettel_helper_print', { residence_type: val('resType') });
      window.print();
    });

    var resetBtn = root.querySelector('[data-mz-reset]');
    if (resetBtn) resetBtn.addEventListener('click', function () {
      form.reset();
      render();
    });

    render();
  }

  // ---------------------------------------------------------------------------
  // 2. AUSTRIAN BUREAUCRACY GERMAN LETTER GENERATOR
  // ---------------------------------------------------------------------------
  function setupLetterGenerator() {
    var root = document.querySelector('[data-letter-generator]');
    if (!root) return;
    var tabs = Array.from(root.querySelectorAll('[data-letter-tpl]'));
    var form = root.querySelector('form');
    var preview = root.querySelector('[data-letter-preview]');
    var summaryEl = root.querySelector('[data-letter-english]');
    var statusEl = root.querySelector('[data-letter-status]');
    var extraFieldWrap = root.querySelector('[data-letter-extra-wrap]');
    if (!form || !preview) return;

    var activeTpl = 'meldezettel';

    var TEMPLATES = {
      meldezettel: {
        label: 'Landlord Meldezettel Signature Request',
        extraLabel: 'Move-in date (Einzugsdatum)',
        extraPlaceholder: '01.02.2027',
        english: 'Politely asks your landlord or main tenant (Unterkunftgeber) to sign your Meldezettel form so you can register your Austrian address within the mandatory 3-day statutory deadline (§ 8 MeldeG).',
        build: function (d) {
          return d.senderBlock + '\n\n' + d.recipientBlock + '\n\n' + d.cityDate + '\n\n' +
            'Betreff: Bitte um Unterfertigung des Meldezettels – ' + d.address + '\n\n' +
            'Sehr geehrte/r ' + d.recipientSalutation + ',\n\n' +
            'ich bin am ' + (d.extra || '[Einzugsdatum]') + ' in die oben genannte Unterkunft (' + d.address + ') eingezogen. Gemäß dem österreichischen Meldegesetz (§ 3 und § 8 MeldeG) bin ich verpflichtet, meinen Wohnsitz innerhalb von drei Tagen beim zuständigen Meldeamt anzumelden.\n\n' +
            'Dafür benötige ich Ihre Unterschrift als Unterkunftgeber/in auf dem beigefügten Meldezettel. Ich habe meine persönlichen Daten bereits vollständig ausgefüllt. Dürfte ich Sie bitten, das Formular zu unterzeichnen und mir unterschrieben zurückzusenden oder einen kurzen Übergabetermin vorzuschlagen?\n\n' +
            'Vielen Dank im Voraus für Ihre Unterstützung.\n\n' +
            'Mit freundlichen Grüßen\n' + d.senderName;
        }
      },
      termination: {
        label: 'Apartment Lease Termination (Kündigung)',
        extraLabel: 'Final lease end date (Kündigungstermin)',
        extraPlaceholder: '31.05.2027',
        english: 'Formally terminates your Austrian rental contract (Mietvertrag) effective on your specified end date, requests written confirmation, and asks to schedule the apartment handover (Wohnungsübergabe) and Kaution deposit refund.',
        build: function (d) {
          return d.senderBlock + '\n\n' + d.recipientBlock + '\n\n' + d.cityDate + '\n\n' +
            'Betreff: Kündigung des Mietvertrages – ' + d.address + '\n\n' +
            'Sehr geehrte/r ' + d.recipientSalutation + ',\n\n' +
            'hiermit kündige ich den bestehenden Mietvertrag für die Wohnung an der Adresse ' + d.address + ' fristgerecht zum ' + (d.extra || '[Kündigungstermin]') + '.\n\n' +
            'Ich ersuche Sie um eine kurze schriftliche Bestätigung des Erhalts dieser Kündigung sowie um Terminvorschläge für die ordnungsgemäße Wohnungsübergabe inklusive Übergabeprotokoll und Zählerstandsablesung.\n\n' +
            'Weiters bitte ich um fristgerechte Rücküberweisung der hinterlegten Kaution inklusive gesetzlicher Verzinsung nach erfolgter Rückstellung auf mein folgendes Konto:\n' +
            'IBAN: ' + (d.iban || '[Ihre IBAN]') + '\n\n' +
            'Mit freundlichen Grüßen\n' + d.senderName;
        }
      },
      kaution: {
        label: 'Rental Deposit (Kaution) Return Request',
        extraLabel: 'Apartment handover date (Übergabedatum)',
        extraPlaceholder: '31.01.2027',
        english: 'Requests prompt return of your rental security deposit (Kaution) plus statutory interest under § 16b MRG after returning the apartment, providing your IBAN and a polite 14-day payment window.',
        build: function (d) {
          return d.senderBlock + '\n\n' + d.recipientBlock + '\n\n' + d.cityDate + '\n\n' +
            'Betreff: Rückforderung der Mietkaution – ' + d.address + '\n\n' +
            'Sehr geehrte/r ' + d.recipientSalutation + ',\n\n' +
            'die Wohnung an der Adresse ' + d.address + ' wurde am ' + (d.extra || '[Übergabedatum]') + ' ordnungsgemäß an Sie zurückgestellt. Laut Übergabeprotokoll bestehen keine offenen Schäden oder Mietrückstände.\n\n' +
            'Gemäß § 16b MRG ersuche ich Sie daher um unverzügliche Rücküberweisung der hinterlegten Kaution samt aufgelaufener Zinsen binnen 14 Tagen auf mein Konto:\n' +
            'Kontoinhaber/in: ' + d.senderName + '\n' +
            'IBAN: ' + (d.iban || '[Ihre IBAN]') + '\n\n' +
            'Sollten noch Fragen offen sein, stehe ich Ihnen gerne zur Verfügung. Vielen Dank im Voraus.\n\n' +
            'Mit freundlichen Grüßen\n' + d.senderName;
        }
      },
      orf: {
        label: 'ORF-Beitrag Shared Flat (WG) Household Notice',
        extraLabel: 'Paying flatmate full name & OBS Beitragsnummer',
        extraPlaceholder: 'Max Mustermann (Beitragsnummer 12345678)',
        english: 'Confirms to OBS (ORF-Beitrags Service) that you live in a shared household (WG) where one resident already pays the mandatory ORF-Beitrag for the address, preventing duplicate billing.',
        build: function (d) {
          return d.senderBlock + '\n\n' + 'ORF-Beitrags Service GmbH (OBS)\nPostfach 1000\n1051 Wien\n\n' + d.cityDate + '\n\n' +
            'Betreff: Meldung gemeinsamer Haushalt (WG) – ' + d.address + '\n\n' +
            'Sehr geehrte Damen und Herren,\n\n' +
            'ich wohne seit kurzem an der Adresse ' + d.address + ' in einem gemeinsamen Haushalt (Wohngemeinschaft). Gemäß ORF-Beitrags-Gesetz ist der ORF-Beitrag pro Hauptwohnsitz-Adresse nur einmal zu entrichten.\n\n' +
            'Der ORF-Beitrag für unsere gemeinsame Adresse wird bereits ordnungsgemäß über folgende im Haushalt gemeldete Person entrichtet:\n' +
            'Zahlende Person / Beitragsnummer: ' + (d.extra || '[Name & OBS-Beitragsnummer]') + '\n\n' +
            'Ich ersuche Sie daher um entsprechende Zuordnung meines Hauptwohnsitzes zu diesem gemeinsamen Haushalt sowie um kurze schriftliche Bestätigung.\n\n' +
            'Mit freundlichen Grüßen\n' + d.senderName;
        }
      },
      ma35: {
        label: 'MA 35 / Residence Authority Status Inquiry',
        extraLabel: 'Application reference number (Aktenzahl / GZ)',
        extraPlaceholder: 'MA35-9/1234567-01',
        english: 'Sends a formal, respectful German status inquiry (Sachstandsanfrage) to MA 35 or your district residence authority regarding your Anmeldebescheinigung or Red-White-Red Card application.',
        build: function (d) {
          return d.senderBlock + '\n\n' + d.recipientBlock + '\n\n' + d.cityDate + '\n\n' +
            'Betreff: Sachstandsanfrage – Aktenzahl ' + (d.extra || '[Aktenzahl / GZ]') + '\n\n' +
            'Sehr geehrte Damen und Herren,\n\n' +
            'ich beziehe mich auf meinen laufenden Antrag unter der oben angeführten Aktenzahl (' + (d.extra || '[Aktenzahl]') + ') und ersuche höflich um eine kurze Auskunft zum aktuellen Bearbeitungsstand.\n\n' +
            'Sollten für die abschließende Bearbeitung noch Unterlagen oder Nachweise erforderlich sein, bitte ich um kurze Rückmeldung, damit ich diese umgehend nachreichen kann.\n\n' +
            'Vielen Dank für Ihre Mühe und Rückmeldung.\n\n' +
            'Mit freundlichen Grüßen\n' + d.senderName;
        }
      }
    };

    function getData() {
      var senderName = (form.elements.senderName.value || '').trim() || '[Ihr Vor- und Nachname]';
      var senderAddress = (form.elements.senderAddress.value || '').trim() || '[Straße Hausnummer/Top, PLZ Ort]';
      var senderEmail = (form.elements.senderEmail.value || '').trim();
      var recipientName = (form.elements.recipientName.value || '').trim() || 'Damen und Herren';
      var recipientAddress = (form.elements.recipientAddress.value || '').trim() || '[Empfängeradresse]';
      var city = (form.elements.city.value || '').trim() || 'Wien';
      var extra = (form.elements.extraField.value || '').trim();
      var iban = (form.elements.iban.value || '').trim();
      var senderBlock = senderName + '\n' + senderAddress + (senderEmail ? '\nE-Mail: ' + senderEmail : '');
      var recipientBlock = recipientName + '\n' + recipientAddress;
      var cityDate = city + ', am ' + formatGermanLongDate(new Date());
      var recipientSalutation = recipientName === 'Damen und Herren' ? 'Damen und Herren' : recipientName;
      return {
        senderName: senderName,
        address: senderAddress,
        senderBlock: senderBlock,
        recipientBlock: recipientBlock,
        recipientSalutation: recipientSalutation,
        cityDate: cityDate,
        extra: extra,
        iban: iban
      };
    }

    function updateExtraPrompt() {
      var tpl = TEMPLATES[activeTpl];
      if (extraFieldWrap) {
        var lbl = extraFieldWrap.querySelector('label');
        var inp = extraFieldWrap.querySelector('input');
        if (lbl) lbl.textContent = tpl.extraLabel;
        if (inp) inp.placeholder = tpl.extraPlaceholder;
      }
      if (summaryEl) summaryEl.textContent = tpl.english;
      tabs.forEach(function (t) {
        var active = t.getAttribute('data-letter-tpl') === activeTpl;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-pressed', String(active));
      });
    }

    function render() {
      var tpl = TEMPLATES[activeTpl];
      preview.textContent = tpl.build(getData());
    }

    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        activeTpl = t.getAttribute('data-letter-tpl') || 'meldezettel';
        updateExtraPrompt();
        render();
        track('letter_generator_template_select', { template: activeTpl });
      });
    });

    form.addEventListener('input', render);

    var copyBtn = root.querySelector('[data-letter-copy]');
    if (copyBtn) copyBtn.addEventListener('click', function () {
      copyText(preview.textContent, statusEl, 'German letter copied');
      track('letter_generator_copy', { template: activeTpl });
    });

    var printBtn = root.querySelector('[data-letter-print]');
    if (printBtn) printBtn.addEventListener('click', function () {
      track('letter_generator_print', { template: activeTpl });
      window.print();
    });

    updateExtraPrompt();
    render();
  }

  // ---------------------------------------------------------------------------
  // 3. INTERACTIVE AUSTRIA COST OF LIVING ESTIMATOR
  // ---------------------------------------------------------------------------
  function setupCostOfLivingCalculator() {
    var root = document.querySelector('[data-col-calculator]');
    if (!root) return;
    var cityEl = root.querySelector('#col-city');
    var houseEl = root.querySelector('#col-household');
    var housingEl = root.querySelector('#col-housing');
    var styleEl = root.querySelector('#col-lifestyle');
    var grossEl = root.querySelector('#col-gross');
    var outEl = root.querySelector('[data-col-output]');
    if (!cityEl || !outEl) return;

    // 2026 baseline monthly figures in EUR (Austria regional averages + actual ORF state levies)
    var CITIES = {
      vienna: { name: 'Vienna (Wien)', wg: 580, apt1: 1050, apt2: 1480, transit: 39, orf: 15.30, utilBase: 145 },
      graz: { name: 'Graz (Styria)', wg: 440, apt1: 790, apt2: 1120, transit: 42, orf: 19.80, utilBase: 130 },
      salzburg: { name: 'Salzburg', wg: 560, apt1: 1020, apt2: 1450, transit: 33, orf: 15.30, utilBase: 140 },
      innsbruck: { name: 'Innsbruck (Tyrol)', wg: 590, apt1: 1080, apt2: 1520, transit: 49, orf: 18.40, utilBase: 145 },
      linz: { name: 'Linz (Upper Austria)', wg: 450, apt1: 810, apt2: 1150, transit: 31, orf: 15.30, utilBase: 130 }
    };

    var HOUSE_MULT = {
      solo: { adults: 1, kids: 0, groceries: 330, leisure: 180, utilFactor: 1.0, telecom: 38 },
      couple: { adults: 2, kids: 0, groceries: 560, leisure: 310, utilFactor: 1.25, telecom: 48 },
      family: { adults: 2, kids: 1, groceries: 740, leisure: 380, utilFactor: 1.45, telecom: 58 }
    };

    var STYLE_MULT = {
      lean: 0.84,
      standard: 1.0,
      comfortable: 1.26
    };

    function euro(n) { return '€' + Math.round(n).toLocaleString('en-US'); }

    function estimateNetFromGross(grossMonthly) {
      // Lightweight 2026 Austria BMF/ÖGK 14-salary average monthly net helper
      var g = Math.max(0, Number(grossMonthly) || 0);
      if (!g) return 0;
      if (g <= 551.10) return g * 14 / 12;
      var svBase = Math.min(g, 6930);
      var regSv = svBase * 0.1807;
      var annualTaxable = Math.max(0, (g - regSv) * 12 - 132);
      var brackets = [[13539, 0], [21992, 0.20], [36458, 0.30], [70365, 0.40], [104859, 0.48], [1000000, 0.50], [Infinity, 0.55]];
      var annualTax = 0, prev = 0;
      for (var i = 0; i < brackets.length; i++) {
        if (annualTaxable > prev) {
          annualTax += (Math.min(annualTaxable, brackets[i][0]) - prev) * brackets[i][1];
          prev = brackets[i][0];
        }
      }
      annualTax = Math.max(0, annualTax - 496);
      var regAnnualNet = (g - regSv) * 12 - annualTax;
      var szSv = svBase * 0.1707;
      var szTaxable = Math.max(0, (g - szSv) * 2 - 620);
      var szTax = Math.min(szTaxable, 24380) * 0.06 + Math.max(0, szTaxable - 24380) * 0.27;
      var szAnnualNet = (g - szSv) * 2 - szTax;
      return (regAnnualNet + szAnnualNet) / 12; // 12-month smoothed equivalent including 13th/14th
    }

    var colTimer = null;

    function render(shouldTrack) {
      var city = CITIES[cityEl.value] || CITIES.vienna;
      var house = HOUSE_MULT[houseEl.value] || HOUSE_MULT.solo;
      var style = STYLE_MULT[styleEl.value] || 1.0;

      var rentBase = housingEl.value === 'wg' ? city.wg : (housingEl.value === 'apt2' ? city.apt2 : city.apt1);
      var rent = Math.round(rentBase * (styleEl.value === 'comfortable' ? 1.15 : styleEl.value === 'lean' ? 0.9 : 1.0));
      var utilities = Math.round(city.utilBase * house.utilFactor);
      var orf = Math.round(city.orf * 100) / 100;
      var groceries = Math.round(house.groceries * style);
      var transit = Math.round(city.transit * house.adults);
      var telecom = house.telecom;
      var leisure = Math.round(house.leisure * style);
      var misc = Math.round((95 * house.adults + 110 * house.kids) * style);

      var monthlyTotal = rent + utilities + orf + groceries + transit + telecom + leisure + misc;
      var annualTotal = monthlyTotal * 12;
      var moveInBuffer = rent * 4 + 450; // ~3 months Kaution + 1st month rent + setup

      var gross = Math.max(0, Number(grossEl ? grossEl.value : 0) || 0);
      var avgMonthlyNet = estimateNetFromGross(gross);
      var balance = gross > 0 ? Math.round(avgMonthlyNet - monthlyTotal) : null;

      var housingPct = Math.round(((rent + utilities + orf) / monthlyTotal) * 100);
      var foodPct = Math.round((groceries / monthlyTotal) * 100);
      var lifePct = Math.max(0, 100 - housingPct - foodPct);

      var balanceCard = balance !== null
        ? '<div class="salary-kpi ' + (balance >= 0 ? 'is-pass' : 'is-warn') + '"><span>Avg Monthly Balance (incl. 13/14)</span><strong>' + (balance >= 0 ? '+' : '−') + euro(Math.abs(balance)) + '</strong><small>Est. avg net ' + euro(avgMonthlyNet) + '/mo (14×/12)</small></div>'
        : '<div class="salary-kpi"><span>Move-In Cash Buffer</span><strong>' + euro(moveInBuffer) + '</strong><small>3× Kaution + 1st rent + setup</small></div>';

      outEl.innerHTML =
        '<div class="salary-breakdown">' +
        '<div class="salary-kpis">' +
        '<div class="salary-kpi"><span>Estimated Monthly Cost</span><strong>' + euro(monthlyTotal) + '</strong><small>' + esc(city.name) + ' · 2026 baseline</small></div>' +
        '<div class="salary-kpi"><span>Estimated Annual Cost</span><strong>' + euro(annualTotal) + '</strong><small>12 months recurring expenses</small></div>' +
        balanceCard +
        '</div>' +
        '<div class="salary-bar-wrap" aria-label="Monthly expense split">' +
        '<div class="salary-bar"><div class="salary-bar-sv" style="width:' + housingPct + '%"></div><div class="salary-bar-net" style="width:' + foodPct + '%"></div><div class="salary-bar-tax" style="width:' + lifePct + '%"></div></div>' +
        '<div class="salary-bar-legend">' +
        '<span><i style="background:#1B3B4B"></i>Housing &amp; utilities ' + housingPct + '%</span>' +
        '<span><i style="background:#1E6B45"></i>Groceries ' + foodPct + '%</span>' +
        '<span><i style="background:#B81D24"></i>Transit, telecom &amp; life ' + lifePct + '%</span>' +
        '</div></div>' +
        '<table class="salary-table"><thead><tr><th>Budget Category (' + esc(city.name) + ')</th><th>Monthly</th><th>Annual</th></tr></thead><tbody>' +
        '<tr><td>Rent incl. Betriebskosten (<em>Warmmiete</em> est.)</td><td>' + euro(rent) + '</td><td>' + euro(rent * 12) + '</td></tr>' +
        '<tr><td>Electricity, heating &amp; household insurance</td><td>' + euro(utilities) + '</td><td>' + euro(utilities * 12) + '</td></tr>' +
        '<tr><td>ORF-Beitrag (mandatory household fee incl. state levy)</td><td>€' + orf.toFixed(2) + '</td><td>' + euro(orf * 12) + '</td></tr>' +
        '<tr><td>Groceries &amp; household essentials</td><td>' + euro(groceries) + '</td><td>' + euro(groceries * 12) + '</td></tr>' +
        '<tr><td>Public transport passes (' + house.adults + ' adult' + (house.adults > 1 ? 's' : '') + ')</td><td>' + euro(transit) + '</td><td>' + euro(transit * 12) + '</td></tr>' +
        '<tr><td>Mobile SIM &amp; home internet</td><td>' + euro(telecom) + '</td><td>' + euro(telecom * 12) + '</td></tr>' +
        '<tr><td>Dining, cafés, sports &amp; leisure</td><td>' + euro(leisure) + '</td><td>' + euro(leisure * 12) + '</td></tr>' +
        '<tr><td>Personal care, clothing &amp; miscellaneous</td><td>' + euro(misc) + '</td><td>' + euro(misc * 12) + '</td></tr>' +
        '<tr><td><strong>Estimated Total Living Cost</strong></td><td><strong>' + euro(monthlyTotal) + '</strong></td><td><strong>' + euro(annualTotal) + '</strong></td></tr>' +
        '</tbody></table>' +
        '<div class="tool-action-bar no-print"><div class="tool-action-group">' +
        '<button type="button" class="button secondary" data-col-copy>Copy Budget Summary</button>' +
        '<button type="button" class="button secondary" data-col-print>Print / Save PDF</button>' +
        '<a class="button" href="articles/salary-calculator-austria.html' + (gross > 0 ? '?gross=' + Math.round(gross) + '&amp;year=2026' : '') + '">Open Full Salary Calculator</a>' +
        '</div><span class="tool-copy-status" data-col-status aria-live="polite"></span></div>' +
        '<p class="salary-note"><strong>Planning estimate:</strong> Reflects 2026 published transit tariffs, ORF-Beitrag federal state levies, and typical market rents for newcomers. Public health insurance (ÖGK) is deducted directly from gross employment salaries; self-employed or non-working residents should add separate SVS or self-insurance premiums.</p>' +
        '</div>';

      var statusEl = outEl.querySelector('[data-col-status]');
      var copyBtn = outEl.querySelector('[data-col-copy]');
      var printBtn = outEl.querySelector('[data-col-print]');
      if (copyBtn) copyBtn.addEventListener('click', function () {
        var text = 'Austria Cost of Living Estimate — ' + city.name + ' (LiveInAustria.com)\n' +
          'Monthly Total: ' + euro(monthlyTotal) + ' (' + euro(annualTotal) + '/year)\n' +
          'Rent: ' + euro(rent) + ' | Utilities: ' + euro(utilities) + ' | ORF: €' + orf.toFixed(2) + '\n' +
          'Groceries: ' + euro(groceries) + ' | Transit: ' + euro(transit) + ' | Telecom: ' + euro(telecom) + '\n' +
          'Leisure & Misc: ' + euro(leisure + misc) +
          (balance !== null ? '\nEstimated Monthly Balance vs. ' + euro(gross) + ' gross: ' + (balance >= 0 ? '+' : '-') + euro(Math.abs(balance)) : '');
        copyText(text, statusEl, 'Budget summary copied');
        track('col_estimator_copy', { city: cityEl.value, monthly_total: Math.round(monthlyTotal) });
      });
      if (printBtn) printBtn.addEventListener('click', function () {
        track('col_estimator_print', { city: cityEl.value });
        window.print();
      });

      if (shouldTrack) {
        clearTimeout(colTimer);
        colTimer = setTimeout(function () {
          track('col_estimator_update', {
            city: cityEl.value,
            household: houseEl.value,
            housing: housingEl.value,
            monthly_total: Math.round(monthlyTotal)
          });
        }, 700);
      }
    }

    [cityEl, houseEl, housingEl, styleEl].forEach(function (el) {
      el.addEventListener('change', function () { render(true); });
    });
    if (grossEl) grossEl.addEventListener('input', function () { render(true); });
    render(false);
  }

  setupMeldezettelHelper();
  setupLetterGenerator();
  setupCostOfLivingCalculator();
})();
