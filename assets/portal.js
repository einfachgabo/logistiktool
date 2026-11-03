/* ============================================================
   Lernportal Fachwirt Logistiksysteme – Engine
   Eine Datei für alle Seiten.

   Eine Kapitelseite braucht nur:
     <script>window.KAPITEL = {id:'kroul-0', fach:'kroul', nummer:'Kapitel 0',
                               titel:'Einführung in die Logistik', farbe:'amber'};</script>
     <script src="assets/portal.js" defer></script>
   Alles Weitere (Navigation, Status, Notizen, Fortschritt, Quiz,
   Karteikarten, Druck) baut die Engine selbst aus dem Markup.
   ============================================================ */
(function () {
  'use strict';

  /* ───────────────────────── Speicher ───────────────────────── */
  var S = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} },
    keys: function () {
      var out = [];
      try { for (var i = 0; i < localStorage.length; i++) out.push(localStorage.key(i)); } catch (e) {}
      return out;
    },
    json: function (k, fallback) {
      var v = S.get(k); if (!v) return fallback;
      try { return JSON.parse(v); } catch (e) { return fallback; }
    },
    setJson: function (k, o) { return S.set(k, JSON.stringify(o)); }
  };

  var STATUS = [
    { wert: 'behandelt',  label: 'im Unterricht dran' },
    { wert: 'verstanden', label: 'verstanden' },
    { wert: 'nochmal',    label: 'nochmal ansehen' }
  ];

  /* ─────────────────── Fächer- und Kapitelregister ─────────────────── */
  var FAECHER = {
    plab:     { name: 'Benedikt Plab',   farbe: 'blue',   thema: 'Logistische Anforderungen ermitteln, analysieren und bewerten', punkte: '30 / 20' },
    gruber:   { name: 'Christian Gruber', farbe: 'green',  thema: 'Logistische Lösungen entwickeln und planen',                    punkte: '35 / 35' },
    kroul:    { name: 'Raphael Kroul',    farbe: 'amber',  thema: 'Logistische Lösungen umsetzen, bewerten und weiterentwickeln',  punkte: '20 / 30' },
    gruchala: { name: 'Kerstin Gruchala', farbe: 'purple', thema: 'Kommunikation, Führung und Zusammenarbeit',                     punkte: '15 / 15' },
    werkzeug: { name: 'Werkzeuge',        farbe: 'teal',   thema: 'Rechnen, Formeln, Üben',                                        punkte: '' }
  };

  /* Alle Kapitel des Portals. Neue Kapitel hier ergänzen – die Startseite
     und die Kapitel-Navigation lesen ausschließlich diese Liste. */
  var KAPITEL_LISTE = [
    { id: 'plab-1',      datei: 'plab-1-logistikstruktur.html',    fach: 'plab',     nummer: '1.1',   titel: 'Logistikstruktur & Grundlagen',        desc: 'Begriff, Ziele, Wertschöpfung, Prozessmanagement, SCM, Bullwhip, Umfeld- und Systemfaktoren, Organisation.', heft: 'assets/hefte/grundlagen-und-kapitel-1-1.pdf', audios: [
      { titel: 'Gespräch · Kapitelüberblick', datei: 'assets/audio/gespraech-plab-1-logistikstruktur-elevenlabs.mp3', dauer: '13:20', gesamt: true, stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Kurzcheck · Grundlagen', datei: 'assets/audio/gespraech-plab-1-kurzcheck-elevenlabs.mp3', dauer: '1:38', kurzcheck: true, stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Bisherige Gesprächsfolge', datei: 'assets/audio/gespraech-plab-1-logistikstruktur.mp3', dauer: '14:06', gesamt: true, gespraech: true },
      { titel: 'Grundlagen und Zielkonflikte', datei: 'assets/audio/plab-1-a-grundlagen.mp3', dauer: '3:15' },
      { titel: 'Prozesse und Leistung', datei: 'assets/audio/plab-1-b-prozesse.mp3', dauer: '3:06' },
      { titel: 'Lieferkette, Umfeld und Organisation', datei: 'assets/audio/plab-1-c-lieferkette.mp3', dauer: '4:04' },
      { titel: 'Bisherige Gesamtfolge', datei: 'assets/audio/plab-1-logistikstruktur.mp3', dauer: '10:13', gesamt: true }
    ] },
    { id: 'plab-2',      datei: 'plab-2-logistiksysteme.html',     fach: 'plab',     nummer: '1.2',   titel: 'Logistiksysteme',                      desc: 'I&K-Systeme, Transport & Umschlag, Fördermittel, Verkehrsträger, Lager & Kommissionierung, Incoterms.', heft: 'assets/hefte/plab-2-logistiksysteme.pdf', audios: [
      { titel: 'Gespräch · Vom Auftrag bis zur Lieferung', datei: 'assets/audio/gespraech-plab-2-logistiksysteme-elevenlabs.mp3', dauer: '8:58', gesamt: true, stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Vertiefung · Auftrag und Information', datei: 'assets/audio/gespraech-plab-2-vertiefung-info-elevenlabs.mp3', dauer: '4:14', stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Vertiefung · Fördertechnik', datei: 'assets/audio/gespraech-plab-2-vertiefung-foerdertechnik-elevenlabs.mp3', dauer: '3:04', stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Vertiefung · Externer Transport', datei: 'assets/audio/gespraech-plab-2-vertiefung-transport-elevenlabs.mp3', dauer: '3:23', stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Vertiefung · Lager und Kommissionierung', datei: 'assets/audio/gespraech-plab-2-vertiefung-lager-elevenlabs.mp3', dauer: '3:17', stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Vertiefung · Die ganze Kette', datei: 'assets/audio/gespraech-plab-2-vertiefung-kette-elevenlabs.mp3', dauer: '2:45', stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Kurzcheck · System, Transport und Lager', datei: 'assets/audio/gespraech-plab-2-kurzcheck-elevenlabs.mp3', dauer: '1:50', kurzcheck: true, stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Logistiksysteme und Informationsfluss', datei: 'assets/audio/plab-2-a-informationssysteme.mp3', dauer: '4:28' },
      { titel: 'Transport und Umschlag', datei: 'assets/audio/plab-2-b-transport.mp3', dauer: '4:13' },
      { titel: 'Lager und Materialfluss', datei: 'assets/audio/plab-2-c-lager.mp3', dauer: '4:01' }
    ] },
    { id: 'plab-3',      datei: 'plab-3-logistische-ablaeufe.html', fach: 'plab',    nummer: '1.3',   titel: 'Logistische Abläufe',                  desc: 'Zielbildung (SMART), Kennzahlen, Leistungsfähigkeit, Bewertungssysteme, Entwicklung.', heft: 'assets/hefte/plab-3-logistische-ablaeufe.pdf', audios: [
      { titel: 'Gespräch · Zahlen, die Entscheidungen tragen', datei: 'assets/audio/gespraech-plab-3-kennzahlen-elevenlabs.mp3', dauer: '7:36', gesamt: true, stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Vertiefung · Kennzahlen rechnen', datei: 'assets/audio/gespraech-plab-3-vertiefung-kennzahlen-elevenlabs.mp3', dauer: '3:01', stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Vertiefung · Analyseverfahren wählen', datei: 'assets/audio/gespraech-plab-3-vertiefung-entscheidungen-elevenlabs.mp3', dauer: '3:24', stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Kurzcheck · Ziele und Kennzahlen', datei: 'assets/audio/gespraech-plab-3-kurzcheck-elevenlabs.mp3', dauer: '2:03', kurzcheck: true, stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Ziele und Kennzahlen', datei: 'assets/audio/plab-3-a-ziele-kennzahlen.mp3', dauer: '3:51' },
      { titel: 'Analysieren und bewerten', datei: 'assets/audio/plab-3-b-bewerten.mp3', dauer: '4:14' }
    ] },
    { id: 'plab-4',      datei: 'plab-4-strategie.html',           fach: 'plab',     nummer: '2.1',   titel: 'Leistungsfähigkeit & Strategie',       desc: 'Strategiebildung, Stakeholderanalyse, SWOT-Matrix, Ethik & Leitbild, Corporate Identity, Porter, Entwicklungsstufen, VARIO, Logistikportfolio, Lebenszyklus, Distribution.', heft: 'assets/hefte/plab-4-strategie.pdf', audios: [
      { titel: 'Gespräch · Logistikstrategie im Alltag', datei: 'assets/audio/gespraech-plab-4-strategie-elevenlabs.mp3', dauer: '6:53', gesamt: true, stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Vertiefung · Strategie aus dem Fall ableiten', datei: 'assets/audio/gespraech-plab-4-vertiefung-strategie-elevenlabs.mp3', dauer: '3:36', stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Von der Lage zur Strategie', datei: 'assets/audio/plab-4-a-strategieprozess.mp3', dauer: '4:01' },
      { titel: 'Strategie im Alltag umsetzen', datei: 'assets/audio/plab-4-b-umsetzung.mp3', dauer: '3:52' }
    ] },
    { id: 'plab-5',      datei: 'plab-5-optionen-entwicklungsauftrag.html', fach: 'plab', nummer: '2.2–2.3', titel: 'Optionen & Entwicklungsauftrag', desc: 'Logistik-BSC, Frühindikatoren, ABC-XYZ-Strategien, Benchmarking, Wertaktivitäten, ECR und CPFR, Outsourcing und Projektmanagement.', heft: 'assets/hefte/plab-5-optionen-entwicklungsauftrag.pdf' },
    { id: 'gruber-1',    datei: 'gruber-1-konzepte.html',          fach: 'gruber',   nummer: '1.1–1.11', titel: 'Logistikkonzepte & Analysemethoden', desc: 'Logistikbereiche, Konzept, Wertschöpfung, Belieferung, Benchmarking, SWOT/GAP, Ishikawa, ABC, XYZ, Nachhaltigkeit.', heft: 'assets/hefte/gruber-1-konzepte.pdf', audios: [
      { titel: 'Gespräch · Erst verstehen, dann bauen', datei: 'assets/audio/gespraech-gruber-1-konzept-elevenlabs.mp3', dauer: '6:13', gesamt: true, stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Ein Logistikkonzept bauen', datei: 'assets/audio/gruber-1-a-konzept.mp3', dauer: '3:40' },
      { titel: 'Analysemethoden passend wählen', datei: 'assets/audio/gruber-1-b-analyse.mp3', dauer: '3:44' }
    ] },
    { id: 'gruber-2',    datei: 'gruber-2-beschaffung.html',       fach: 'gruber',   nummer: '1.12–1.23', titel: 'Beschaffung & Bedarfsermittlung',  desc: 'Beschaffungsarten, Kanban, Bedarfsarten, deterministisch/stochastisch, Mittelwerte, Glättung, Bestellverfahren, Andler.', heft: 'assets/hefte/gruber-2-beschaffung.pdf', audios: [
      { titel: 'Gespräch · Erst rechnen, dann bestellen', datei: 'assets/audio/gespraech-gruber-2-beschaffung-elevenlabs.mp3', dauer: '6:12', gesamt: true, stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Vertiefung · Bedarf und Bestellmenge', datei: 'assets/audio/gespraech-gruber-2-vertiefung-bedarf-elevenlabs.mp3', dauer: '2:52', stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Bedarf und Beschaffungsart', datei: 'assets/audio/gruber-2-a-beschaffung.mp3', dauer: '3:42' },
      { titel: 'Prognosen und Bestellentscheidungen', datei: 'assets/audio/gruber-2-b-prognose.mp3', dauer: '3:43' }
    ] },
    { id: 'gruber-3',    datei: 'gruber-3-lager-transport.html',   fach: 'gruber',   nummer: '1.24–1.36', titel: 'Produktion, Lager & Distribution', desc: 'Produktions-, Distributions- und Transportlogistik, Lagerarten, FIFO/LIFO, Kennzahlen, Kommissionierung, Verpackung, Entsorgung.', heft: 'assets/hefte/gruber-3-lager-transport.pdf', audios: [
      { titel: 'Gespräch · Folge der Ware', datei: 'assets/audio/gespraech-gruber-3-lager-elevenlabs.mp3', dauer: '6:23', gesamt: true, stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Der Weg der Ware', datei: 'assets/audio/gruber-3-a-logistikkette.mp3', dauer: '3:30' },
      { titel: 'Lagerkennzahlen und Kundenauftrag', datei: 'assets/audio/gruber-3-b-lagerkennzahlen.mp3', dauer: '3:39' }
    ] },
    { id: 'gruber-4',    datei: 'gruber-4-strategie.html',         fach: 'gruber',   nummer: '2.1–2.3', titel: 'Strategie, IT & Projekte',           desc: 'Visionen & Ziele, FMEA, QFD, Audits, Ausschreibung, ERP/APS, Organisationsformen, Kultur, Projektmanagement.', heft: 'assets/hefte/gruber-4-strategie.pdf', audios: [
      { titel: 'Gespräch · Ein Projekt, das wirklich funktioniert', datei: 'assets/audio/gespraech-gruber-4-projekt-elevenlabs.mp3', dauer: '4:46', gesamt: true, stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Kurzcheck · Ziel, Daten und Risiko', datei: 'assets/audio/gespraech-gruber-4-kurzcheck-elevenlabs.mp3', dauer: '1:13', kurzcheck: true, stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Anforderungen, Risiken und IT', datei: 'assets/audio/gruber-4-a-planung-it.mp3', dauer: '3:34' },
      { titel: 'Ein Logistikprojekt planen', datei: 'assets/audio/gruber-4-b-projekt.mp3', dauer: '3:34' }
    ] },
    { id: 'gruber-5',    datei: 'gruber-5-vergabe.html',           fach: 'gruber',   nummer: '3–3.4.5', titel: 'Vergabe von Dienstleistungen & Verträge', desc: 'Outsourcing & Make or Buy, Outsourcing-Phasen, Standardisierung, Internetauktion, Ausschreibung, öffentliches Vergaberecht, Vertragsarten, Liefervertrag, Dienstleisterkompetenzen, Lastenheft, TCO, Nutzwertanalyse, Vergütung, Implementierung und Risikomanagement.', heft: 'assets/hefte/gruber-5-vergabe.pdf', audios: [
      { titel: 'Gespräch · Dienstleister auswählen', datei: 'assets/audio/gespraech-gruber-5-vergabe-elevenlabs.mp3', dauer: '4:56', gesamt: true, stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Kurzcheck · Dienstleistung vergeben', datei: 'assets/audio/gespraech-gruber-5-kurzcheck-elevenlabs.mp3', dauer: '1:13', kurzcheck: true, stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Make or Buy und Ausschreibung', datei: 'assets/audio/gruber-5-a-outsourcing-elevenlabs.mp3', dauer: '2:56', stimmen: 'Christian Plasa' },
      { titel: 'Vertragsarten und öffentliche Vergabe', datei: 'assets/audio/gruber-5-b-vertraege-elevenlabs.mp3', dauer: '3:08', stimmen: 'Christian Plasa' }
    ] },
    { id: 'kroul-0',     datei: 'kroul-0-einfuehrung.html',        fach: 'kroul',    nummer: 'Kapitel 0', titel: 'Einführung in die Logistik',       desc: 'Prüfungsstruktur, Entwicklung der Logistik, Definition, 7 R, Fachdisziplinen, xPL, OPP, SCM, Bullwhip.', heft: 'assets/hefte/kroul-0-einfuehrung.pdf', audios: [
      { titel: 'Gespräch · Logistik als System', datei: 'assets/audio/gespraech-kroul-0-einfuehrung-elevenlabs.mp3', dauer: '3:36', gesamt: true, stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Grundbegriffe und logistische Kette', datei: 'assets/audio/kroul-0-einfuehrung.mp3', dauer: '3:37' }
    ] },
    { id: 'kroul-1',     datei: 'kroul-1-changemanagement.html',   fach: 'kroul',    nummer: '1.1–1.2',  titel: 'Veränderungsprozesse gestalten',   desc: 'Changemanagement, Kondratieff, PDCA, Arten des Wandels, Kotter, Lewin, Streich, Krüger, Widerstände.', heft: 'assets/hefte/kroul-1-changemanagement.pdf', audios: [
      { titel: 'Gespräch · Veränderungen zum Laufen bringen', datei: 'assets/audio/gespraech-kroul-1-wandel-elevenlabs.mp3', dauer: '4:17', gesamt: true, stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Vertiefung · Ein neues Verfahren einführen', datei: 'assets/audio/gespraech-kroul-1-vertiefung-wandel-elevenlabs.mp3', dauer: '2:39', stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Kurzcheck · Veränderung umsetzen', datei: 'assets/audio/gespraech-kroul-1-kurzcheck-elevenlabs.mp3', dauer: '1:08', kurzcheck: true, stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Wandel gestalten', datei: 'assets/audio/kroul-1-a-wandel.mp3', dauer: '3:34' },
      { titel: 'Widerstand verstehen', datei: 'assets/audio/kroul-1-b-widerstand.mp3', dauer: '3:17' }
    ] },
    { id: 'kroul-2',     datei: 'kroul-2-zweck-und-ziel.html',      fach: 'kroul',    nummer: '1.3',     titel: 'Zweck und Ziel der Veränderung vermitteln', desc: 'Warum Changeprojekte scheitern, Kotters typische Fehler, der 7-Stufen-Fahrplan, Mitarbeiterbeteiligung, Widerstände erkennen und überwinden, Top-down und Bottom-up.', heft: 'assets/hefte/kroul-2-zweck-und-ziel.pdf', audios: [
      { titel: 'Gespräch · Menschen beim Wandel mitnehmen', datei: 'assets/audio/gespraech-kroul-2-beteiligung-elevenlabs.mp3', dauer: '2:34', gesamt: true, stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Beteiligung und klare Ziele', datei: 'assets/audio/kroul-2-beteiligung.mp3', dauer: '3:44' }
    ] },
    { id: 'gruchala-1',  datei: 'gruchala-1-kommunikation.html',   fach: 'gruchala', nummer: 'Kap. 1',  titel: 'Kommunikation',                      desc: 'Watzlawick, Schulz von Thun, Feedback, Moderation, Konflikte, Mobbing, Präsentation, interkulturell.', heft: 'assets/hefte/gruchala-1-kommunikation.pdf', audios: [
      { titel: 'Gespräch · Reden, ohne aneinander vorbeizureden', datei: 'assets/audio/gespraech-gruchala-1-kommunikation-elevenlabs.mp3', dauer: '2:11', gesamt: true, stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Eine Nachricht, mehrere Deutungen', datei: 'assets/audio/gruchala-1-a-kommunikation.mp3', dauer: '3:13' },
      { titel: 'Konflikte moderieren und Ergebnisse zeigen', datei: 'assets/audio/gruchala-1-b-konflikt.mp3', dauer: '3:32' }
    ] },
    { id: 'gruchala-2',  datei: 'gruchala-2-personal.html',        fach: 'gruchala', nummer: 'Kap. 2',  titel: 'Personal & Planung',                 desc: 'Handlungskompetenzen, Personalbedarf, Beschaffung, Auswahl, Personalmarketing, Employer Branding.', heft: 'assets/hefte/gruchala-2-personal.pdf', audios: [
      { titel: 'Gespräch · Personalbedarf und Auswahl', datei: 'assets/audio/gespraech-gruchala-2-personal-elevenlabs.mp3', dauer: '2:06', gesamt: true, stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Personalbedarf bestimmen', datei: 'assets/audio/gruchala-2-a-personalbedarf.mp3', dauer: '3:29' },
      { titel: 'Die passende Person auswählen', datei: 'assets/audio/gruchala-2-b-auswahl.mp3', dauer: '3:26' }
    ] },
    { id: 'gruchala-3',  datei: 'gruchala-3-arbeitsrecht.html',    fach: 'gruchala', nummer: 'Kap. 3',  titel: 'Arbeitszeit & Mitbestimmung',        desc: 'Arbeitszeitgesetz, Arbeitszeitmodelle, Betriebsverfassungsgesetz, Betriebsrat.', heft: 'assets/hefte/gruchala-3-arbeitsrecht.pdf', audios: [
      { titel: 'Gespräch · Einen Schichtplan prüfen', datei: 'assets/audio/gespraech-gruchala-3-arbeitszeit-elevenlabs.mp3', dauer: '2:06', gesamt: true, stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Kurzcheck · Schichtplan', datei: 'assets/audio/gespraech-gruchala-3-kurzcheck-elevenlabs.mp3', dauer: '1:12', kurzcheck: true, stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Einen Schichtplan prüfen', datei: 'assets/audio/gruchala-3-arbeitszeit.mp3', dauer: '3:23' }
    ] },
    { id: 'gruchala-4',  datei: 'gruchala-4-fuehrung.html',        fach: 'gruchala', nummer: 'Kap. 4',  titel: 'Führung & Motivation',               desc: 'Führungsstile, Blake & Mouton, Hersey & Blanchard, Maslow & Co., Führungsinstrumente, Management-by, Tuckman.', heft: 'assets/hefte/gruchala-4-fuehrung.pdf', audios: [
      { titel: 'Gespräch · Führung im Lageralltag', datei: 'assets/audio/gespraech-gruchala-4-fuehrung-elevenlabs.mp3', dauer: '2:11', gesamt: true, stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Vertiefung · Durch eine schwierige Schicht führen', datei: 'assets/audio/gespraech-gruchala-4-vertiefung-fuehrung-elevenlabs.mp3', dauer: '2:56', stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Führen passend zur Situation', datei: 'assets/audio/gruchala-4-a-fuehrung.mp3', dauer: '3:17' },
      { titel: 'Teams, Ziele und Gespräche', datei: 'assets/audio/gruchala-4-b-team.mp3', dauer: '3:29' }
    ] },
    { id: 'gruchala-5',  datei: 'gruchala-5-ausbildung.html',      fach: 'gruchala', nummer: 'Kap. 5–7', titel: 'Ausbildung & Arbeitsschutz',        desc: 'BBiG, Lehrmethoden, Prüfung, berufliche Entwicklung, Arbeitsschutz, Gefährdungsbeurteilung, STOP-Prinzip.', heft: 'assets/hefte/gruchala-5-ausbildung.pdf', audios: [
      { titel: 'Gespräch · Ausbildung und Arbeitsschutz', datei: 'assets/audio/gespraech-gruchala-5-ausbildung-elevenlabs.mp3', dauer: '2:14', gesamt: true, stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Lernen im Betrieb begleiten', datei: 'assets/audio/gruchala-5-a-ausbildung.mp3', dauer: '3:23' },
      { titel: 'Arbeitsschutz im Lager', datei: 'assets/audio/gruchala-5-b-arbeitsschutz.mp3', dauer: '3:24' }
    ] },
    { id: 'mathe',       datei: 'mathe-grundlagen.html',           fach: 'werkzeug', nummer: 'Basis',   titel: 'Mathe-Grundlagen',                   desc: 'Rechenreihenfolge, Brüche, Prozent, Wurzeln, Gleichungen umstellen – von Null an erklärt.', heft: 'assets/hefte/mathe-grundlagen.pdf', audios: [
      { titel: 'Gespräch · Zahlen verstehen', datei: 'assets/audio/gespraech-mathe-grundlagen-elevenlabs.mp3', dauer: '2:08', gesamt: true, stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Kurzcheck · Prozent und Einheiten', datei: 'assets/audio/gespraech-mathe-kurzcheck-elevenlabs.mp3', dauer: '1:04', kurzcheck: true, stimmen: 'Mara und Jonas · Susi und Christian Plasa' },
      { titel: 'Rechenaufgaben ruhig sortieren', datei: 'assets/audio/mathe-grundlagen.mp3', dauer: '3:45' }
    ] },
    { id: 'formeln',     datei: 'formelsammlung.html',             fach: 'werkzeug', nummer: 'Referenz', titel: 'Formelsammlung',                    desc: 'Alle prüfungsrelevanten Formeln mit Bedeutung, Einheiten und Rechenbeispiel.' },
    { id: 'aufgaben',    datei: 'aufgaben.html',                   fach: 'werkzeug', nummer: 'Übung',   titel: 'Aufgaben & Lösungen',                desc: 'Prüfungstypische Rechen- und Theorieaufgaben mit vollständigem Lösungsweg.' }
  ];

  /* ───────────────────────── Helfer ───────────────────────── */
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function heute() { var d = new Date(); return d.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' }); }
  function kapById(id) { for (var i = 0; i < KAPITEL_LISTE.length; i++) if (KAPITEL_LISTE[i].id === id) return KAPITEL_LISTE[i]; return null; }
  function tagesDatum(d) {
    var x = d || new Date();
    return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
  }
  function inTagen(tage) { var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + tage); return tagesDatum(d); }
  function faelligeKarten() {
    var n = 0, heuteKey = tagesDatum();
    S.keys().forEach(function (key) {
      if (key.indexOf('lp.review.') !== 0) return;
      var stand = S.json(key, null);
      if (stand && stand.faellig <= heuteKey) n++;
    });
    return n;
  }

  /* ───────────────────────── Theme ───────────────────────── */
  function themeAnwenden() {
    var t = S.get('lp.theme');
    if (t === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');
  }
  function themeUmschalten() {
    S.set('lp.theme', S.get('lp.theme') === 'dark' ? 'light' : 'dark');
    themeAnwenden();
  }
  themeAnwenden();

  /* ═══════════════ Fortschritt (seitenübergreifend) ═══════════════ */
  function kapitelFortschritt(kapId) {
    var idx = S.json('lp.index.' + kapId, null);
    if (!idx || !idx.sections || !idx.sections.length) return null;
    var gesamt = idx.sections.length, behandelt = 0, verstanden = 0, nochmal = 0;
    idx.sections.forEach(function (s) {
      var st = S.get('lp.status.' + kapId + '.' + s.id);
      if (st === 'verstanden') { verstanden++; behandelt++; }
      else if (st === 'behandelt') behandelt++;
      else if (st === 'nochmal') { nochmal++; behandelt++; }
    });
    return {
      gesamt: gesamt, behandelt: behandelt, verstanden: verstanden, nochmal: nochmal,
      pctBehandelt: Math.round(behandelt / gesamt * 100),
      pctVerstanden: Math.round(verstanden / gesamt * 100),
      titel: idx.titel, datei: idx.datei, sections: idx.sections
    };
  }

  function notizenZaehlen(kapId) {
    var p = 'lp.notiz.' + (kapId ? kapId + '.' : ''), n = 0;
    S.keys().forEach(function (k) { if (k.indexOf(p) === 0 && (S.get(k) || '').trim()) n++; });
    return n;
  }

  /* ═══════════════ Notizen an einen Block hängen ═══════════════ */
  function notizHook(host, kapId, slug) {
    if (!slug || host.querySelector(':scope > .notiz-hook')) return;
    var key = 'lp.notiz.' + kapId + '.' + slug;
    var metaKey = 'lp.notizmeta.' + kapId + '.' + slug;

    var wrap = el('div', 'notiz-hook');
    var btn = el('button', 'notiz-btn');
    var feld = el('textarea', 'notiz-feld');
    var meta = el('div', 'notiz-meta');
    feld.placeholder = 'Was hat der Dozent dazu gesagt? Eigenes Beispiel? Prüfungshinweis?';
    feld.setAttribute('aria-label', 'Notiz zu diesem Block');

    var vorhanden = S.get(key) || '';
    function btnText() {
      var hat = (feld.value || '').trim().length > 0;
      btn.classList.toggle('hat-inhalt', hat);
      btn.textContent = feld.classList.contains('auf')
        ? '✕ Notiz zuklappen'
        : (hat ? '📝 Notiz (' + feld.value.trim().split(/\s+/).length + ' Wörter)' : '✏ Notiz');
    }
    function metaText() {
      var t = S.get(metaKey);
      meta.textContent = t ? 'zuletzt geändert: ' + t : '';
      meta.classList.toggle('auf', !!t && feld.classList.contains('auf'));
    }

    if (vorhanden.trim()) { feld.value = vorhanden; feld.classList.add('auf'); }
    btnText(); metaText();

    btn.addEventListener('click', function () {
      feld.classList.toggle('auf');
      if (feld.classList.contains('auf')) feld.focus();
      btnText(); metaText();
    });

    var timer = null;
    feld.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        if (feld.value.trim()) { S.set(key, feld.value); S.set(metaKey, heute()); }
        else { S.del(key); S.del(metaKey); }
        btnText(); metaText();
      }, 350);
    });

    wrap.appendChild(btn); wrap.appendChild(feld); wrap.appendChild(meta);
    host.appendChild(wrap);
  }

  /* ═══════════════ Hören und Unterrichtsansicht ═══════════════ */
  function kapitelWerkzeuge(K) {
    var intro = document.querySelector('main.inhalt .kopf-sub');
    if (!intro) return;
    var eintrag = kapById(K.id);
    var leiste = el('div', 'lernleiste');
    var kartenDruck = el('button', 'lernleiste-knopf', 'Karteikarten drucken / als PDF');
    kartenDruck.type = 'button';
    kartenDruck.addEventListener('click', function () { karteikartenDrucken(K); });
    leiste.appendChild(kartenDruck);
    document.querySelectorAll('section.abschnitt').forEach(function (sec) {
      if (!sec.querySelector('details.abfrage')) return;
      var knopf = el('button', 'lernleiste-knopf', 'Karten zu diesem Thema drucken');
      knopf.type = 'button';
      knopf.addEventListener('click', function () { karteikartenDrucken(K, sec.id); });
      sec.appendChild(knopf);
    });
    var modus = el('button', 'lernleiste-knopf');
    modus.type = 'button';
    function modusText() {
      var an = document.body.classList.contains('unterrichtsmodus');
      modus.textContent = an ? 'Volltext anzeigen' : 'Unterrichtsansicht: nur Abschnitte und Notizen';
      modus.setAttribute('aria-pressed', an ? 'true' : 'false');
    }
    if (S.get('lp.unterrichtsmodus') === 'an') document.body.classList.add('unterrichtsmodus');
    modusText();
    modus.addEventListener('click', function () {
      var an = document.body.classList.toggle('unterrichtsmodus');
      S.set('lp.unterrichtsmodus', an ? 'an' : 'aus');
      modusText();
    });
    leiste.appendChild(modus);
    leiste.appendChild(el('span', 'lernleiste-hinweis', 'Im Unterricht mitschreiben. Danach den Volltext lesen und Fragen ohne Vorlage beantworten.'));
    intro.insertAdjacentElement('afterend', leiste);

    if (!eintrag) return;
    if (eintrag.heft) {
      var heft = el('div', 'lernheft-box');
      heft.appendChild(el('strong', '', eintrag.id === 'plab-1' ? 'Ausfüllbares Lernheft · Grundlagen und Kapitel 1.1' : 'Ausfüllbares Unterrichtsheft · ' + K.titel));
      heft.appendChild(el('span', '', eintrag.id === 'plab-1' ? 'Kurze Erklärungen, 28 Notizfelder und freie Seiten für den Unterricht. Zum Bearbeiten die PDF herunterladen und in einer PDF-App öffnen.' : 'Eine Notizseite pro Abschnitt mit Kernaussage und Abruffragen. Lade die PDF herunter, fülle sie in einer PDF-App aus und speichere sie lokal.'));
      var heftLink = el('a', '', 'PDF herunterladen');
      heftLink.href = eintrag.heft;
      heftLink.download = '';
      heft.appendChild(heftLink);
      var volltextPdf = el('button', '', 'Volltext drucken / als PDF');
      volltextPdf.type = 'button';
      volltextPdf.addEventListener('click', function () { window.print(); });
      heft.appendChild(volltextPdf);
      leiste.insertAdjacentElement('afterend', heft);
    }
    var folgen = eintrag.audios || (eintrag.audio ? [{ titel: 'Kapitelüberblick', datei: eintrag.audio, dauer: eintrag.audioDauer }] : []);
    if (!folgen.length) return;
    var box = el('section', 'podcast-box');
    box.setAttribute('aria-label', 'Podcast zu diesem Kapitel');
    box.appendChild(el('div', 'podcast-kicker', 'HÖRFOLGEN ZU DIESEM KAPITEL'));
    box.appendChild(el('h2', 'podcast-titel', K.titel));
    box.appendChild(el('p', 'podcast-hinweis', 'Überblick und Wiederholung mit Praxisbeispielen und Denkfragen · KI-generierte Stimmen. Die Folgen behandeln ausgewählte Inhalte. Erarbeite den vollständigen Stoff im Kapiteltext und prüfe dich anschließend mit Karteikarten und Aufgaben.'));
    var teilNr = 0;
    folgen.forEach(function (folge) {
      if (!folge.gesamt && !folge.kurzcheck) teilNr += 1;
      var reihe = el('div', 'podcast-folge');
      reihe.appendChild(el('h3', '', (folgen.length > 1 && !folge.gesamt && !folge.kurzcheck ? 'Teil ' + teilNr + ' · ' : '') + folge.titel));
      reihe.appendChild(el('span', 'podcast-dauer', folge.dauer + ' Min.'));
      if (folge.stimmen) reihe.appendChild(el('p', 'podcast-stimmen', folge.stimmen + ' · KI-generiert'));
      else if (folge.gespraech) reihe.appendChild(el('p', 'podcast-stimmen', 'Mit Mara und Jonas · KI-Stimmen Seraphina und Florian'));
      else reihe.appendChild(el('p', 'podcast-stimmen', 'Sprecherin: Microsoft Katja Neural · KI-generiert'));
      var player = el('audio', 'podcast-player');
      player.controls = true;
      player.preload = 'none';
      player.src = folge.datei;
      player.setAttribute('aria-label', 'Podcast ' + folge.titel + ' abspielen');
      reihe.appendChild(player);
      var download = el('a', 'podcast-download', 'MP3 herunterladen');
      download.href = folge.datei;
      download.download = '';
      reihe.appendChild(download);
      var lesetext = el('a', 'podcast-leselink', 'Text lesen / als PDF sichern');
      var dateiname = folge.datei.split('/').pop().replace(/\.mp3$/, '').replace(/-elevenlabs$/, '');
      lesetext.href = 'podcasts/lesen.html?folge=' + encodeURIComponent(dateiname) + '&kapitel=' + encodeURIComponent(location.pathname.split('/').pop());
      reihe.appendChild(lesetext);
      box.appendChild(reihe);
    });
    (document.querySelector('.lernheft-box') || leiste).insertAdjacentElement('afterend', box);
  }

  /* ═══════════════ Kapitelseite aufbauen ═══════════════ */
  function kapitelSeite() {
    var K = window.KAPITEL;
    var abschnitte = Array.prototype.slice.call(document.querySelectorAll('section.abschnitt'));
    if (!abschnitte.length) return;

    var fach = FAECHER[K.fach] || FAECHER.werkzeug;
    var indexEintrag = { titel: K.titel, datei: location.pathname.split('/').pop() || (kapById(K.id) || {}).datei, fach: K.fach, nummer: K.nummer, sections: [] };
    kapitelWerkzeuge(K);

    /* ---- 1. Abschnitte: Status + Notiz + Index ---- */
    abschnitte.forEach(function (sec, i) {
      if (!sec.id) sec.id = 'abschnitt-' + (i + 1);
      var h2 = sec.querySelector('.ab-kopf h2');
      var nr = sec.querySelector('.ab-nr');
      var titel = sec.dataset.titel;
      if (!titel && h2) {
        var klon = h2.cloneNode(true);
        var weg = klon.querySelector('.ab-nr');
        if (weg) weg.remove();
        titel = klon.textContent.trim();
      }
      if (!titel) titel = 'Abschnitt ' + (i + 1);
      indexEintrag.sections.push({ id: sec.id, titel: titel, nr: nr ? nr.textContent.trim() : '', gruppe: sec.dataset.gruppe || '' });

      var kopf = sec.querySelector('.ab-kopf');
      if (!kopf) return;

      var leiste = el('div', 'ab-status');
      var statusKey = 'lp.status.' + K.id + '.' + sec.id;

      STATUS.forEach(function (s) {
        var b = el('button', 'st-btn', s.label);
        b.dataset.wert = s.wert;
        if (S.get(statusKey) === s.wert) b.classList.add('an');
        b.addEventListener('click', function () {
          var neu = S.get(statusKey) === s.wert ? null : s.wert;
          if (neu) S.set(statusKey, neu); else S.del(statusKey);
          leiste.querySelectorAll('.st-btn').forEach(function (x) { x.classList.toggle('an', x.dataset.wert === neu); });
          S.setJson('lp.index.' + K.id, indexEintrag);
          navPunkteAktualisieren();
          seitenFortschritt();
        });
        leiste.appendChild(b);
      });

      var hier = el('button', 'st-hier', '📍 wir sind hier');
      hier.addEventListener('click', function () {
        var aktuell = S.get('lp.hier.' + K.id);
        if (aktuell === sec.id) { S.del('lp.hier.' + K.id); S.del('lp.hier'); }
        else {
          S.set('lp.hier.' + K.id, sec.id);
          S.setJson('lp.hier', { kapId: K.id, kapTitel: K.titel, nummer: K.nummer, sectId: sec.id, sectTitel: titel, datei: indexEintrag.datei, datum: heute() });
        }
        hierMarkieren();
        navPunkteAktualisieren();
      });
      leiste.appendChild(hier);

      kopf.insertAdjacentElement('afterend', leiste);
      notizHook(sec, K.id, 'abschnitt-' + sec.id);
    });

    S.setJson('lp.index.' + K.id, indexEintrag);

    /* ---- 2. Notizen an alle markierten Blöcke ---- */
    document.querySelectorAll('[data-notiz]').forEach(function (b) { notizHook(b, K.id, b.dataset.notiz); });

    /* ---- 3. Sidebar bauen ---- */
    sidebarBauen(K, fach, indexEintrag);

    /* ---- 4. „Wir sind hier"-Markierung ---- */
    hierMarkieren();

    /* ---- 5. Werkzeugleiste ---- */
    werkzeugleiste(K);

    /* ---- 6. Scroll-Fortschritt + aktiver Navigationspunkt ---- */
    scrollBalken();
    navBeobachten();
    seitenFortschritt();

    /* ---- 7. Interaktionen ---- */
    quizAktivieren();
    aufgabenAktivieren();
    abfragenAktivieren(K);
    if (new URLSearchParams(location.search).has('karten')) karteikartenStarten(K);

    function hierMarkieren() {
      var aktiv = S.get('lp.hier.' + K.id);
      abschnitte.forEach(function (sec) {
        var ist = sec.id === aktiv;
        sec.classList.toggle('ist-hier', ist);
        var b = sec.querySelector('.st-hier');
        if (b) { b.classList.toggle('an', ist); b.textContent = ist ? '📍 hier stehen wir' : '📍 wir sind hier'; }
      });
    }

    function seitenFortschritt() {
      var f = kapitelFortschritt(K.id); if (!f) return;
      var box = document.getElementById('sb-fortschritt'); if (!box) return;
      box.querySelector('.sb-track .done').style.width = (f.pctBehandelt - f.pctVerstanden) + '%';
      box.querySelector('.sb-track .got').style.width = f.pctVerstanden + '%';
      box.querySelector('.sb-zahl').textContent = f.verstanden + ' / ' + f.gesamt + ' verstanden';
    }

    function navPunkteAktualisieren() {
      var aktiv = S.get('lp.hier.' + K.id);
      document.querySelectorAll('.sb-nav a[data-sect]').forEach(function (a) {
        var st = S.get('lp.status.' + K.id + '.' + a.dataset.sect) || '';
        var d = a.querySelector('.dot');
        d.className = 'dot ' + (a.dataset.sect === aktiv ? 'hier' : st);
      });
    }
    window.__navPunkte = navPunkteAktualisieren;
    navPunkteAktualisieren();
  }

  /* ═══════════════ Sidebar ═══════════════ */
  function sidebarBauen(K, fach, idx) {
    var aside = document.querySelector('aside.sidebar');
    if (!aside) {
      aside = el('aside', 'sidebar');
      document.body.insertBefore(aside, document.body.firstChild);
      document.body.classList.add('mit-sidebar');
    }
    aside.innerHTML = '';

    var kopf = el('div', 'sb-head');
    var back = el('a', 'sb-back', '← Alle Kapitel');
    back.href = 'index.html';
    kopf.appendChild(back);
    kopf.appendChild(el('div', 'sb-fach', K.nummer + ' · ' + K.titel));
    kopf.appendChild(el('div', 'sb-dozent', fach.name + ' · ' + fach.thema));
    aside.appendChild(kopf);

    var fort = el('div', 'sb-progress'); fort.id = 'sb-fortschritt';
    var reihe = el('div', 'sb-progress-row');
    reihe.appendChild(el('span', null, 'Fortschritt'));
    reihe.appendChild(el('span', 'sb-zahl', '0 / 0'));
    var track = el('div', 'sb-track');
    track.appendChild(el('div', 'done')); track.appendChild(el('div', 'got'));
    track.querySelector('.done').style.width = '0%'; track.querySelector('.got').style.width = '0%';
    fort.appendChild(reihe); fort.appendChild(track);
    aside.appendChild(fort);

    var letzteGruppe = null, nav = null;
    idx.sections.forEach(function (s) {
      if (s.gruppe && s.gruppe !== letzteGruppe) {
        aside.appendChild(el('div', 'sb-gruppe', s.gruppe));
        nav = el('nav', 'sb-nav'); aside.appendChild(nav);
        letzteGruppe = s.gruppe;
      }
      if (!nav) { nav = el('nav', 'sb-nav'); aside.appendChild(nav); }
      var a = el('a'); a.href = '#' + s.id; a.dataset.sect = s.id;
      a.appendChild(el('span', 'dot'));
      a.appendChild(el('span', null, (s.nr && /^[\d.]+$/.test(s.nr) ? s.nr + ' ' : '') + s.titel));
      nav.appendChild(a);
    });

    var foot = el('div', 'sb-foot');
    var nz = notizenZaehlen(K.id);
    var l1 = el('a', null, '📝 Meine Notizen' + (nz ? ' (' + nz + ')' : '')); l1.href = 'notizen.html';
    var l2 = el('a', null, '🧮 Formelsammlung'); l2.href = 'formelsammlung.html';
    var l3 = el('a', null, '✍️ Aufgaben'); l3.href = 'aufgaben.html';
    foot.appendChild(l1); foot.appendChild(l2); foot.appendChild(l3);
    aside.appendChild(foot);
  }

  /* ═══════════════ Werkzeugleiste ═══════════════ */
  function werkzeugleiste(K) {
    if (document.querySelector('.werkzeuge')) return;
    var box = el('div', 'werkzeuge');

    var kk = el('button', 'wz-btn', '🃏'); kk.title = 'Karteikarten aus diesem Kapitel (Taste K)';
    kk.addEventListener('click', function () { karteikartenStarten(K); });

    var top = el('button', 'wz-btn', '↑'); top.title = 'Nach oben';
    top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

    var th = el('button', 'wz-btn', '🌓'); th.title = 'Hell / Dunkel';
    th.addEventListener('click', themeUmschalten);

    var pr = el('button', 'wz-btn', '🖨'); pr.title = 'Drucken / als PDF sichern (inkl. Notizen & Lösungen)';
    pr.addEventListener('click', function () { window.print(); });

    box.appendChild(kk); box.appendChild(th); box.appendChild(pr); box.appendChild(top);
    document.body.appendChild(box);

    document.addEventListener('keydown', function (e) {
      if (e.target.matches('textarea, input')) return;
      if (e.key === 'k' || e.key === 'K') karteikartenStarten(K);
    });
  }

  /* ═══════════════ Scrollbalken & Navigation ═══════════════ */
  function scrollBalken() {
    if (document.querySelector('.scroll-bar')) return;
    var bar = el('div', 'scroll-bar'); var fill = el('div', 'scroll-fill');
    bar.appendChild(fill); document.body.appendChild(bar);
    window.addEventListener('scroll', function () {
      var t = document.documentElement.scrollHeight - window.innerHeight;
      fill.style.width = (t > 0 ? (window.scrollY / t) * 100 : 0) + '%';
    }, { passive: true });
  }

  function navBeobachten() {
    var links = document.querySelectorAll('.sb-nav a[data-sect]');
    if (!links.length || !('IntersectionObserver' in window)) return;
    var beob = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (l) { l.classList.toggle('active', l.dataset.sect === e.target.id); });
      });
    }, { rootMargin: '-10% 0px -70% 0px' });
    document.querySelectorAll('section.abschnitt').forEach(function (s) { beob.observe(s); });
  }

  /* ═══════════════ Quiz ═══════════════ */
  function quizAktivieren() {
    document.querySelectorAll('.quiz').forEach(function (quiz) {
      var bloecke = quiz.querySelectorAll('.q-block');
      var punkte = 0, beantwortet = 0, gesamt = bloecke.length;
      bloecke.forEach(function (b, i) {
        var nr = b.querySelector('.q-nr');
        if (nr && !nr.textContent.trim()) nr.textContent = 'Frage ' + (i + 1) + ' von ' + gesamt;
        b.querySelectorAll('.q-opt').forEach(function (opt) {
          opt.addEventListener('click', function () {
            var richtig = opt.dataset.richtig === 'true';
            b.querySelectorAll('.q-opt').forEach(function (o) {
              o.disabled = true;
              if (o.dataset.richtig === 'true') o.classList.add('richtig');
            });
            if (!richtig) opt.classList.add('falsch');
            var fb = b.querySelector('.q-fb');
            if (fb) {
              fb.textContent = (richtig ? '✓ Richtig. ' : '✗ Leider falsch. ') + (fb.dataset.erklaerung || '');
              fb.className = 'q-fb zeig ' + (richtig ? 'ok' : 'nope');
            }
            if (richtig) punkte++;
            beantwortet++;
            if (beantwortet === gesamt) {
              var score = quiz.querySelector('.q-score');
              if (score) {
                score.querySelector('.z').textContent = punkte + ' / ' + gesamt;
                var t = score.querySelector('.t');
                var msg = ['Nochmal von vorn lesen – das sitzt noch nicht.', 'Grundlage steht, jetzt die Lücken schließen.', 'Solide. Ein paar Details fehlen noch.', 'Sehr gut – das kannst du.', 'Prüfungsreif.'];
                if (t) t.textContent = msg[Math.min(Math.floor(punkte / gesamt * 5), 4)];
                score.classList.add('zeig');
              }
            }
          });
        });
      });
    });
  }

  /* ═══════════════ Aufgaben/Lösungen ═══════════════ */
  function aufgabenAktivieren() {
    document.querySelectorAll('.aufgabe').forEach(function (a) {
      var btn = a.querySelector('.loesung-btn'), loesung = a.querySelector('.loesung');
      if (!btn || !loesung) return;
      btn.addEventListener('click', function () {
        var auf = loesung.classList.toggle('auf');
        btn.textContent = auf ? '▲ Lösung ausblenden' : '▼ Lösung anzeigen';
      });
      if (!btn.textContent.trim()) btn.textContent = '▼ Lösung anzeigen';
    });
  }

  /* ═══════════════ Selbstabfragen ═══════════════ */
  function abfragenAktivieren(K) {
    document.querySelectorAll('.abfrage-liste').forEach(function (liste) {
      var kopf = liste.querySelector('.abfrage-kopf');
      if (!kopf) return;
      if (!kopf.querySelector('button')) {
        var b = el('button', null, 'alle aufklappen');
        b.addEventListener('click', function () {
          var offen = liste.querySelectorAll('details.abfrage[open]').length > 0;
          liste.querySelectorAll('details.abfrage').forEach(function (d) { d.open = !offen; });
          b.textContent = offen ? 'alle aufklappen' : 'alle zuklappen';
        });
        kopf.appendChild(b);
      }
    });
  }

  /* ═══════════════ Karteikarten ═══════════════ */
  function karteikartenSammeln() {
    var karten = [];
    document.querySelectorAll('details.abfrage').forEach(function (d) {
      var s = d.querySelector('summary'), a = d.querySelector('.antwort');
      if (!s || !a) return;
      var sec = d.closest('section.abschnitt');
      var slug = d.dataset.kk || s.textContent.trim().slice(0, 60);
      karten.push({ frage: s.textContent.trim(), antwort: a.innerHTML, sect: sec ? sec.id : '', slug: slug, reviewSlug: (sec ? sec.id : 'allgemein') + '.' + slug });
    });
    return karten;
  }

  function karteikartenDrucken(K, abschnitt) {
    var karten = karteikartenSammeln().filter(function (k) { return !abschnitt || k.sect === abschnitt; });
    if (!karten.length) { alert('Hier sind noch keine Selbstabfragen vorhanden.'); return; }
    var alt = document.getElementById('kk-druck');
    if (alt) alt.remove();
    var druck = el('section', '', '');
    druck.id = 'kk-druck';
    druck.appendChild(el('h1', '', K.titel + ' · Karteikarten'));
    druck.appendChild(el('p', '', 'Einseitig auf A4 bei 100 % drucken. An den Außenlinien ausschneiden, in der Mitte falten: Frage vorne, Antwort hinten. Erst selbst antworten, dann kontrollieren.'));
    karten.forEach(function (k, i) {
      var karte = el('article', 'kk-druck-karte');
      var frage = el('div', 'kk-druck-haelfte');
      frage.appendChild(el('small', '', K.nummer + ' · Karte ' + (i + 1) + ' · ' + k.sect));
      frage.appendChild(el('h2', '', k.frage));
      var antwort = el('div', 'kk-druck-haelfte');
      antwort.appendChild(el('small', '', 'Antwort · Karte ' + (i + 1)));
      var inhalt = el('div', 'kk-druck-antwort');
      inhalt.innerHTML = k.antwort;
      inhalt.querySelectorAll('.notiz-hook, button, textarea').forEach(function (e) { e.remove(); });
      antwort.appendChild(inhalt);
      karte.appendChild(frage); karte.appendChild(antwort); druck.appendChild(karte);
    });
    document.body.appendChild(druck);
    document.body.classList.add('kk-druckmodus');
    function aufraeumen() {
      document.body.classList.remove('kk-druckmodus');
      druck.remove();
      window.removeEventListener('afterprint', aufraeumen);
    }
    window.addEventListener('afterprint', aufraeumen);
    window.print();
  }

  function karteikartenStarten(K) {
    var alle = karteikartenSammeln();
    if (!alle.length) { alert('In diesem Kapitel sind noch keine Selbstabfragen hinterlegt.'); return; }
    var heuteKey = tagesDatum();
    var aktuell = S.get('lp.hier.' + K.id);
    var faellig = [], neu = [], spaeter = [];
    alle.forEach(function (k) {
      var stand = S.json('lp.review.' + K.id + '.' + k.reviewSlug, null);
      k.stand = stand;
      if (!stand) neu.push(k);
      else if (stand.faellig <= heuteKey) faellig.push(k);
      else spaeter.push(k);
    });
    function prioritaet(a, b) {
      var aSchwer = S.get('lp.kk.' + K.id + '.' + a.slug) === 'schwer' ? 1 : 0;
      var bSchwer = S.get('lp.kk.' + K.id + '.' + b.slug) === 'schwer' ? 1 : 0;
      if (aSchwer !== bSchwer) return bSchwer - aSchwer;
      var aAktuell = a.sect === aktuell ? 1 : 0;
      var bAktuell = b.sect === aktuell ? 1 : 0;
      if (aAktuell !== bAktuell) return bAktuell - aAktuell;
      return 0;
    }
    faellig.sort(prioritaet);
    neu.sort(prioritaet);
    var stapel = faellig.concat(neu).slice(0, 5), pos = 0, gewusst = 0;

    var ov = document.querySelector('.kk-overlay');
    if (!ov) { ov = el('div', 'kk-overlay'); ov.innerHTML = '<div class="kk-box"></div>'; document.body.appendChild(ov); }
    var box = ov.querySelector('.kk-box');
    ov.classList.add('auf');
    function schliessen() { ov.classList.remove('auf'); document.removeEventListener('keydown', esc2); }

    function zeige() {
      if (!stapel.length) {
        spaeter.sort(function (a, b) { return a.stand.faellig.localeCompare(b.stand.faellig); });
        var naechster = spaeter.length ? 'Nächste Karte am ' + spaeter[0].stand.faellig.split('-').reverse().join('.') + '.' : 'Alle Karten dieses Kapitels sind bearbeitet.';
        box.innerHTML = '<div class="kk-zaehler"><span>Heute erledigt</span></div>' +
          '<div class="kk-frage">' + esc(naechster) + '</div>' +
          '<div class="kk-aktionen"><button class="zu" data-akt="zu">Schließen</button></div>';
        return;
      }
      if (pos >= stapel.length) {
        box.innerHTML = '<div class="kk-zaehler"><span>' + stapel.length + ' Fragen bearbeitet</span></div>' +
          '<div class="kk-frage">' + gewusst + ' von ' + stapel.length + ' gewusst</div>' +
          '<p class="kk-hinweis">Die nächsten Fragen warten morgen oder an deinem Wiederholungstag.</p>' +
          '<div class="kk-aktionen"><button class="primaer" data-akt="weitere">Weitere 5 Fragen</button><button class="zu" data-akt="zu">Schließen</button></div>';
        return;
      }
      var k = stapel[pos];
      box.innerHTML =
        '<div class="kk-zaehler"><span>Karte ' + (pos + 1) + ' von ' + stapel.length + '</span><span>' + esc(K.nummer) + '</span></div>' +
        '<div class="kk-frage">' + esc(k.frage) + '</div>' +
        '<div class="kk-antwort">' + k.antwort + '</div>' +
        '<div class="kk-aktionen"><button class="primaer" data-akt="zeigen">Antwort zeigen</button>' +
        '<button class="zu" data-akt="zu">Schließen</button></div>';
    }

    box.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var akt = b.dataset.akt, k = stapel[pos];
      if (akt === 'zu') { schliessen(); return; }
      if (akt === 'weitere') { schliessen(); karteikartenStarten(K); return; }
      if (akt === 'zeigen') {
        box.querySelector('.kk-antwort').classList.add('auf');
        box.querySelector('.kk-aktionen').innerHTML =
          '<button class="gut" data-akt="gut">Gewusst</button>' +
          '<button class="schlecht" data-akt="schwer">Nochmal üben</button>' +
          '<button class="zu" data-akt="zu">Schließen</button>';
        return;
      }
      if (akt === 'gut' || akt === 'schwer') {
        var bisher = k.stand && k.stand.erfolge || 0;
        var erfolge = akt === 'gut' ? bisher + 1 : 0;
        var abstaende = [1, 3, 7, 14, 30, 60];
        var tage = akt === 'gut' ? abstaende[Math.min(erfolge - 1, abstaende.length - 1)] : 1;
        S.setJson('lp.review.' + K.id + '.' + k.reviewSlug, { erfolge: erfolge, zuletzt: heuteKey, faellig: inTagen(tage) });
        if (akt === 'gut') { S.del('lp.kk.' + K.id + '.' + k.slug); gewusst++; }
        else S.set('lp.kk.' + K.id + '.' + k.slug, 'schwer');
        pos++; zeige(); return;
      }
    };
    ov.onclick = function (e) { if (e.target === ov) schliessen(); };
    function esc2(e) { if (e.key === 'Escape') schliessen(); }
    document.addEventListener('keydown', esc2);
    zeige();
  }

  /* ═══════════════ Export / Import / Migration ═══════════════ */
  function alleDaten() {
    var d = { version: 2, portal: 'fachwirt-logistiksysteme', exportiert: new Date().toISOString(), eintraege: {} };
    S.keys().forEach(function (k) {
      if (k.indexOf('lp.') === 0 || k.indexOf('kapitel_') === 0 || k.indexOf('kap1_') === 0 ||
          k.indexOf('kommunikation_') === 0 || k.indexOf('aufgaben_') === 0 || k.indexOf('formelsammlung_') === 0) {
        d.eintraege[k] = S.get(k);
      }
    });
    return d;
  }
  function exportieren() {
    var d = alleDaten(), n = Object.keys(d.eintraege).length;
    if (!n) { alert('Es sind noch keine Notizen oder Lernstände gespeichert.'); return; }
    var blob = new Blob([JSON.stringify(d, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = 'lernportal-sicherung-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
    return n;
  }
  function importieren(text) {
    var d = JSON.parse(text);
    var eintraege = d.eintraege || d.notizen;
    if (!eintraege) throw new Error('Datei enthält keine erkennbaren Daten.');
    var n = 0;
    Object.keys(eintraege).forEach(function (k) { if (S.set(k, eintraege[k])) n++; });
    return n;
  }

  /* Alte Notizen (Positions-IDs der ersten Portalversion) einsammeln */
  function altNotizen() {
    var out = [];
    S.keys().forEach(function (k) {
      if (k.indexOf('lp.') === 0) return;
      var v = S.get(k);
      if (v && v.trim() && /^(kapitel_|kap1_|kommunikation_|aufgaben_|formelsammlung_)/.test(k)) out.push({ key: k, text: v });
    });
    return out;
  }

  /* ═══════════════ Startseite ═══════════════ */
  function startSeite() {
    var wrap = document.getElementById('portal-inhalt');
    if (!wrap) return;

    /* Banner: wo stehen wir gerade */
    var hier = S.json('lp.hier', null);
    var bannerBox = document.getElementById('hier-banner');
    if (bannerBox) {
      if (hier) {
        bannerBox.innerHTML =
          '<span class="hb-label">Aktueller Unterrichtsstand</span>' +
          '<span class="hb-text">' + esc(hier.nummer + ' · ' + hier.kapTitel) + ' → ' + esc(hier.sectTitel) + '</span>' +
          '<a href="' + esc(hier.datei) + '#' + esc(hier.sectId) + '">Dorthin springen →</a>';
        bannerBox.style.display = 'flex';
      } else {
        bannerBox.innerHTML = '<span class="hb-label">Aktueller Unterrichtsstand</span>' +
          '<span class="hb-text">Noch nicht gesetzt – im Kapitel auf „📍 wir sind hier" tippen.</span>';
        bannerBox.style.display = 'flex';
      }
    }

    /* Kennzahlen */
    var gesamtAb = 0, gesamtBeh = 0, gesamtVer = 0, gesamtNoch = 0, offeneKap = 0;
    KAPITEL_LISTE.forEach(function (k) {
      var f = kapitelFortschritt(k.id);
      if (!f) { offeneKap++; return; }
      gesamtAb += f.gesamt; gesamtBeh += f.behandelt; gesamtVer += f.verstanden; gesamtNoch += f.nochmal;
    });
    var stats = document.getElementById('portal-stats');
    if (stats) {
      stats.innerHTML =
        stat(gesamtAb ? Math.round(gesamtVer / gesamtAb * 100) + '%' : '–', 'verstanden') +
        stat(gesamtAb ? Math.round(gesamtBeh / gesamtAb * 100) + '%' : '–', 'im Unterricht behandelt') +
        stat(gesamtNoch || '0', 'zum Wiederholen markiert') +
        stat(faelligeKarten(), 'Karten heute fällig') +
        stat(notizenZaehlen(''), 'eigene Notizen');
    }
    function stat(z, l) { return '<div class="stat"><div class="s-zahl">' + z + '</div><div class="s-label">' + l + '</div></div>'; }

    var heuteBox = document.getElementById('heute-lernen');
    if (heuteBox) {
      var startKap = hier && kapById(hier.kapId) || KAPITEL_LISTE[0];
      heuteBox.innerHTML = '<div><strong>Heute: fünf Fragen statt langem Wiederlesen</strong>' +
        '<p>Antworte erst aus dem Kopf, zeige dann die Lösung. Schwierige Karten kommen früher wieder.</p></div>' +
        '<a href="' + esc(startKap.datei) + '?karten=1">5 Fragen aus ' + esc(startKap.nummer) + ' üben</a>';
    }

    /* Kapitel nach Fach */
    var html = '';
    var reihenfolge = ['plab', 'gruber', 'kroul', 'gruchala', 'werkzeug'];
    reihenfolge.forEach(function (fachId) {
      var f = FAECHER[fachId];
      var kaps = KAPITEL_LISTE.filter(function (k) { return k.fach === fachId; });
      if (!kaps.length) return;
      html += '<div class="fach-block"><div class="fach-kopf">' +
        '<span class="fach-punkt" style="background:var(--' + f.farbe + ')"></span>' +
        '<span class="fach-name" style="color:var(--' + f.farbe + ')">' + esc(f.name) + '</span>' +
        '<span class="fach-thema">' + esc(f.thema) + '</span>' +
        (f.punkte ? '<span class="fach-punkte">' + esc(f.punkte) + ' Pkt.</span>' : '') +
        '</div><div class="kapitel-grid">';
      kaps.forEach(function (k) {
        var fo = kapitelFortschritt(k.id);
        var kurzeFolgen = k.audios && k.audios.filter(function (a) { return !a.gesamt; }).length;
        var langeFolgen = k.audios && k.audios.filter(function (a) { return a.gesamt; }).length;
        html += '<a class="kapitel-karte ' + f.farbe + '" href="' + esc(k.datei) + '">' +
          '<span class="kk-nr">' + esc(k.nummer) + '</span>' +
          '<span class="kk-titel">' + esc(k.titel) + '</span>' +
          '<span class="kk-desc">' + esc(k.desc) + '</span>' +
          (k.audios ? '<span class="kk-audio">▶ ' + kurzeFolgen + (kurzeFolgen === 1 ? ' kurze Hörfolge' : ' kurze Hörfolgen') + (langeFolgen ? ' + ' + langeFolgen + (langeFolgen === 1 ? ' lange Folge' : ' lange Folgen') : '') + '</span>' : k.audio ? '<span class="kk-audio">▶ Podcast · ' + esc(k.audioDauer) + ' Min.</span>' : '') +
          '<span class="kk-fort"><span class="kk-track">' +
            '<span class="done" style="width:' + (fo ? fo.pctBehandelt - fo.pctVerstanden : 0) + '%"></span>' +
            '<span class="got" style="width:' + (fo ? fo.pctVerstanden : 0) + '%"></span>' +
          '</span><span class="kk-fort-txt"><span>' +
            (fo ? fo.verstanden + ' / ' + fo.gesamt + ' Abschnitte verstanden' : 'noch nicht geöffnet') +
          '</span>' + (fo && fo.nochmal ? '<span style="color:var(--red)">' + fo.nochmal + '× wiederholen</span>' : '') +
          '</span></span></a>';
      });
      html += '</div></div>';
    });
    wrap.innerHTML = html;

    /* Lernplan: was ist offen */
    var plan = document.getElementById('lernplan');
    if (plan) {
      var noch = [], nichtBeh = [];
      KAPITEL_LISTE.forEach(function (k) {
        var f = kapitelFortschritt(k.id); if (!f) return;
        f.sections.forEach(function (s) {
          var st = S.get('lp.status.' + k.id + '.' + s.id);
          if (st === 'nochmal') noch.push({ k: k, s: s });
          else if (st === 'behandelt') nichtBeh.push({ k: k, s: s });
        });
      });
      var p = '';
      if (noch.length) {
        p += '<h3>Zum Wiederholen markiert (' + noch.length + ')</h3><ul>';
        noch.forEach(function (x) { p += '<li><a class="link" href="' + esc(x.k.datei) + '#' + esc(x.s.id) + '">' + esc(x.k.titel) + ' → ' + esc(x.s.titel) + '</a></li>'; });
        p += '</ul>';
      }
      if (nichtBeh.length) {
        p += '<h3>Im Unterricht dran gewesen, aber noch nicht als verstanden markiert (' + nichtBeh.length + ')</h3><ul>';
        nichtBeh.slice(0, 40).forEach(function (x) { p += '<li><a class="link" href="' + esc(x.k.datei) + '#' + esc(x.s.id) + '">' + esc(x.k.titel) + ' → ' + esc(x.s.titel) + '</a></li>'; });
        if (nichtBeh.length > 40) p += '<li class="hinweis-klein">… und ' + (nichtBeh.length - 40) + ' weitere</li>';
        p += '</ul>';
      }
      if (!p) p = '<p class="hinweis-klein">Sobald du in den Kapiteln Abschnitte als „im Unterricht dran“ oder „nochmal ansehen“ markierst, entsteht hier automatisch dein Lernplan.</p>';
      plan.innerHTML = p;
    }
  }

  /* ═══════════════ Öffentliche Schnittstelle ═══════════════ */
  window.Portal = {
    FAECHER: FAECHER,
    KAPITEL_LISTE: KAPITEL_LISTE,
    fortschritt: kapitelFortschritt,
    notizenZaehlen: notizenZaehlen,
    exportieren: exportieren,
    importieren: importieren,
    altNotizen: altNotizen,
    alleDaten: alleDaten,
    themeUmschalten: themeUmschalten,
    speicher: S,
    esc: esc
  };

  /* ═══════════════ Start ═══════════════ */
  function start() {
    var druckDetails = [], druckNotizen = [];
    window.addEventListener('beforeprint', function () {
      if (document.body.classList.contains('kk-druckmodus') || document.body.classList.contains('volltext-druckmodus')) return;
      document.querySelectorAll('main details:not([open])').forEach(function (d) {
        druckDetails.push(d); d.open = true;
      });
      document.querySelectorAll('main .notiz-feld').forEach(function (feld) {
        var text = el('div', 'notiz-drucktext', feld.value);
        feld.insertAdjacentElement('afterend', text); druckNotizen.push(text);
      });
      document.body.classList.add('volltext-druckmodus');
    });
    window.addEventListener('afterprint', function () {
      druckDetails.forEach(function (d) { d.open = false; }); druckDetails = [];
      druckNotizen.forEach(function (n) { n.remove(); }); druckNotizen = [];
      document.body.classList.remove('volltext-druckmodus');
    });
    if (window.KAPITEL) kapitelSeite();
    startSeite();
    if (typeof window.seiteFertig === 'function') window.seiteFertig();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
