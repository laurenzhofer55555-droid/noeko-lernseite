/* Mindmap je Vorlesung. Jeder Ast: t = Thema, f = Formeln (klein unter dem Thema), p = Stichworte. */
window.MINDMAP = {
  1: [
    { t: "Individuelle Entscheidung", f: ["Opportunitätskosten = Wert der besten entgangenen Alternative"], p: ["Knappheit", "Marginalkalkül: eine Einheit mehr?", "Anreize"] },
    { t: "Interaktion", p: ["Handelsgewinne durch Spezialisierung", "Märkte streben zum Gleichgewicht", "Effizienz gegen Gerechtigkeit", "Staat greift bei Marktversagen ein"] },
    { t: "Nachhaltigkeit", p: ["ökologisch, sozial, ökonomisch", "Carlowitz (Forstwirtschaft)", "Brundtland 1987", "17 UN-Ziele bis 2030"] },
    { t: "Aussagen", p: ["positiv: was ist, prüfbar", "normativ: was sein soll, Werturteil"] },
    { t: "Wirtschaftskreislauf", p: ["Haushalte und Unternehmen", "Gütermarkt und Faktormarkt"] }
  ],
  2: [
    { t: "Nachfrage (D)", p: ["fällt mit dem Preis", "Verschiebung: verwandte Güter, Einkommen, Präferenzen, Erwartungen, Anzahl Konsumenten"] },
    { t: "Angebot (S)", p: ["steigt mit dem Preis", "Verschiebung: Inputpreise, verwandte Güter, Technologie, Erwartungen, Anzahl Produzenten"] },
    { t: "Bewegung oder Verschiebung", p: ["eigener Preis: entlang der Kurve", "alles andere: Kurve verschiebt sich"] },
    { t: "Gleichgewicht (E)", f: ["angebotene Menge = nachgefragte Menge"], p: ["Preis darüber: Überschuss", "Preis darunter: Knappheit"] },
    { t: "Beide Kurven verschieben sich", p: ["gleiche Richtung: Menge eindeutig", "entgegengesetzt: Preis eindeutig"] }
  ],
  3: [
    { t: "Preiselastizität der Nachfrage", f: ["ε = % ΔQ ÷ % ΔP", "% ΔX = |X2 − X1| ÷ ((X1 + X2) ÷ 2) × 100"], p: ["über 1 elastisch, unter 1 unelastisch, = 1 einheitselastisch", "Ersatz, Luxus, Budgetanteil, Zeit"] },
    { t: "Erlös", f: ["Erlös = P × Q"], p: ["elastisch: Preis rauf, Erlös runter", "unelastisch: Preis rauf, Erlös rauf", "Erlösmaximum bei ε = 1"] },
    { t: "Weitere Elastizitäten", f: ["Kreuzpreis = % ΔQ(A) ÷ % ΔP(B)", "Einkommen = % ΔQ ÷ % ΔEinkommen"], p: ["Kreuzpreis: positiv Substitute, negativ Komplemente", "Einkommen: unter 0 inferior, über 1 Luxus"] },
    { t: "Gewinn", f: ["buchhalterisch = Erlös − explizite Kosten − Abschreibungen", "ökonomisch = buchhalterisch − implizite Kosten"], p: ["implizit: entgangenes Gehalt, Zinsen"] },
    { t: "Marginalanalyse", f: ["MR = ΔErlös ÷ ΔMenge", "MC = ΔKosten ÷ ΔMenge", "Optimum: MR = MC"], p: ["ausdehnen, solange MR ≥ MC", "versunkene Kosten ignorieren"] }
  ],
  4: [
    { t: "Höchstpreis", p: ["unter dem Gleichgewicht", "Knappheit, Schwarzmarkt", "falsche Allokation, schlechte Qualität"] },
    { t: "Mindestpreis", p: ["über dem Gleichgewicht", "Überschuss", "Beispiel Mindestlohn"] },
    { t: "Quote", f: ["Quotenrente = Nachfragepreis − Angebotspreis"], p: ["Keil zwischen den Preisen", "Rente beim Lizenzinhaber"] },
    { t: "Mengensteuer", f: ["Steuereinnahmen = T × Menge (Rechteck)", "T = Preis Käufer − Preis Verkäufer"], p: ["Zusatzlast ist das Dreieck"] },
    { t: "Steuerinzidenz", p: ["unelastischere Seite trägt mehr", "egal wer formal zahlt"] }
  ],
  5: [
    { t: "Konsumentenrente", f: ["KR = Zahlungsbereitschaft − Preis"], p: ["Fläche unter D, über dem Preis"] },
    { t: "Produzentenrente", f: ["PR = Preis − Kosten"], p: ["Fläche über S, unter dem Preis"] },
    { t: "Gesamtrente", f: ["Gesamtrente = KR + PR"], p: ["im Gleichgewicht maximal", "jede Abweichung: Nettowohlfahrtsverlust"] },
    { t: "Steuer", f: ["Einnahmen = T × Q (Rechteck)"], p: ["KR und PR sinken", "Zusatzlast (Dreieck) größer, je elastischer"] },
    { t: "Marktversagen", p: ["Marktmacht", "Externalitäten", "ungeeignete Güter"] }
  ],
  6: [
    { t: "Produktionsfunktion", f: ["MPL = ΔQ ÷ ΔL"], p: ["abnehmende Grenzerträge", "fixe und variable Faktoren"] },
    { t: "Kosten", f: ["TC = FC + VC", "MC = ΔTC ÷ ΔQ"], p: ["Fixkosten unabhängig von der Menge"] },
    { t: "Durchschnittskosten", f: ["ATC = TC ÷ Q", "AVC = VC ÷ Q", "AFC = FC ÷ Q"], p: ["ATC ist U-förmig", "MC schneidet ATC im Minimum"] },
    { t: "Lange Frist", f: ["LRATC"], p: ["alle Faktoren variabel", "Skalenerträge: zunehmend, konstant, abnehmend"] },
    { t: "Versunkene Kosten", p: ["nicht mehr zurückholbar", "für Entscheidungen ignorieren"] }
  ],
  7: [
    { t: "Merkmale", p: ["viele Anbieter", "standardisiertes Gut", "freier Ein- und Austritt", "Preisnehmer"] },
    { t: "Gewinnmaximum", f: ["MR = P", "Optimum: P = MC"], p: ["Gewinn = (P − ATC) × Q"] },
    { t: "Schwellen", f: ["Gewinnschwelle: P = min ATC", "Stilllegung: P = min AVC"], p: ["kurzfristig stilllegen unter min AVC", "langfristig austreten unter min ATC"] },
    { t: "Lange Frist", p: ["ökonomischer Gewinn null", "Effizienz", "LRS elastischer als kurzfristig"] }
  ],
  8: [
    { t: "Nutzen", f: ["MU = ΔNutzen ÷ ΔMenge"], p: ["abnehmender Grenznutzen", "erklärt fallende Nachfrage"] },
    { t: "Budgetgerade", f: ["Einkommen = P1 × Q1 + P2 × Q2"], p: ["Einkommen: Parallelverschiebung", "Preis: Drehung"] },
    { t: "Optimum", f: ["MU1 ÷ P1 = MU2 ÷ P2"], p: ["Grenznutzen je Euro überall gleich"] },
    { t: "Preisänderung", p: ["Substitutionseffekt: Ausweichen", "Einkommenseffekt: Kaufkraft"] },
    { t: "Indifferenzkurven", p: ["schneiden sich nicht", "weiter außen besser", "fallend und konvex"] }
  ],
  9: [
    { t: "Indifferenzkurve", f: ["GRS = MU1 ÷ MU2"], p: ["GRS nimmt ab, deshalb konvex"] },
    { t: "Budgetgerade", f: ["Steigung = −P1 ÷ P2"], p: ["relativer Preis"] },
    { t: "Optimum", f: ["GRS = P1 ÷ P2"], p: ["Tangentialpunkt"] },
    { t: "Sonderfälle", p: ["vollkommene Substitute: Gerade, Eckenlösung", "Komplemente: rechtwinklig"] },
    { t: "Preiseffekt", f: ["Gesamteffekt = Substitutionseffekt + Einkommenseffekt"], p: ["Giffen-Gut: Einkommenseffekt dominiert"] }
  ],
  10: [
    { t: "Faktoren", p: ["Arbeit, Land, Sachkapital, Humankapital", "Haushalte bieten an, Unternehmen fragen nach"] },
    { t: "Grenzprodukt", f: ["MPL = ΔQ ÷ ΔL", "VMPL = P × MPL"], p: ["Wert des zusätzlichen Arbeiters"] },
    { t: "Einstellungsregel", f: ["einstellen bis VMPL = W"], p: ["Nachfragekurve nach Arbeit = VMPL-Kurve"] },
    { t: "Lohntheorie", p: ["Grenzproduktivitätstheorie", "Unterschiede: Humankapital, Diskriminierung, Marktmacht"] },
    { t: "Arbeitsangebot", p: ["Substitutionseffekt: mehr arbeiten", "Einkommenseffekt: mehr Freizeit"] }
  ],
  11: [
    { t: "Merkmale", p: ["ein Anbieter, keine Substitute", "Eintrittsschranken", "natürliches Monopol: sinkende ATC"] },
    { t: "Grenzerlös", f: ["TR = P × Q", "MR = ΔTR ÷ ΔQ", "MR < P"], p: ["Mengeneffekt plus, Preiseffekt minus", "MR liegt unter D"] },
    { t: "Gewinnmaximum", f: ["MR = MC", "Gewinn = (PM − ATCM) × QM"], p: ["Preis von D ablesen"] },
    { t: "Wohlfahrt", f: ["P > MR = MC"], p: ["höherer Preis, kleinere Menge", "Nettowohlfahrtsverlust"] },
    { t: "Politik", f: ["Regulierung: P = ATC"], p: ["Kartellrecht, Zerschlagen", "Preisdiskriminierung"] }
  ],
  12: [
    { t: "Merkmale", f: ["Konzentration = Marktanteil der vier Größten"], p: ["wenige Anbieter", "gegenseitige Abhängigkeit"] },
    { t: "Verhalten", p: ["Kollusion und Kartell", "Anreiz zum Betrug", "Cournot: Menge, Bertrand: Preis"] },
    { t: "Spieltheorie", p: ["Gefangenendilemma", "dominante Strategie", "Nash-Gleichgewicht"] },
    { t: "Wiederholung", p: ["Tit for Tat", "stillschweigende Kollusion"] },
    { t: "Preisstarre", p: ["geknickte Nachfragekurve", "Preisführerschaft"] }
  ],
  13: [
    { t: "Merkmale", p: ["viele Anbieter", "differenzierte Produkte: Stil, Standort, Qualität", "freier Ein- und Austritt"] },
    { t: "Kurze Frist", f: ["MR = MC", "Gewinn = (P − ATC) × Q"], p: ["Gewinn oder Verlust möglich"] },
    { t: "Lange Frist", f: ["P = ATC (Tangente)"], p: ["Ein- und Austritt drücken Gewinn auf null"] },
    { t: "Vergleich zum Wettbewerb", f: ["P > MC"], p: ["Überschusskapazität", "dafür Vielfalt"] },
    { t: "Werbung und Marken", p: ["Signal für Qualität", "Information"] }
  ],
  14: [
    { t: "Produktionsmöglichkeitskurve", f: ["Opportunitätskosten = Steigung der PMK"], p: ["effizient auf der Kurve", "Wachstum verschiebt sie nach außen"] },
    { t: "Komparativer Vorteil", f: ["OK von A = Verzicht auf B ÷ Mehrproduktion A"], p: ["niedrigere Opportunitätskosten", "nicht absoluter Vorteil"] },
    { t: "Quellen", p: ["Klima", "Faktorausstattung (Heckscher-Ohlin)", "Technologie"] },
    { t: "Freihandel", p: ["Nettogewinn für das Land", "Gewinner und Verlierer"] },
    { t: "Protektion", p: ["Zoll: Wohlfahrtsverlust B + D", "Quote: Rente beim Lizenzinhaber"] }
  ],
  15: [
    { t: "Externalitäten", f: ["Optimum: MSB = MSC"], p: ["negativ: zu viel", "positiv: zu wenig", "optimale Verschmutzung ist nicht null"] },
    { t: "Coase-Theorem", p: ["niedrige Transaktionskosten", "Private einigen sich effizient", "Eigentumsrechte klar"] },
    { t: "Pigou", f: ["Pigou-Steuer = externe Grenzkosten", "Pigou-Subvention = externer Grenznutzen"], p: ["Externalität internalisieren"] },
    { t: "Instrumente", p: ["Steuer", "handelbare Emissionsrechte", "Auflagen: weniger effizient"] },
    { t: "Steuerprinzipien", f: ["T = PC − PP"], p: ["Äquivalenzprinzip", "Leistungsfähigkeitsprinzip", "Pauschalsteuer: effizient, nicht gerecht"] }
  ],
  16: [
    { t: "Einteilung", p: ["ausschließbar?", "rivalisierend?"] },
    { t: "Private Güter", p: ["ausschließbar und rivalisierend", "Markt funktioniert"] },
    { t: "Öffentliche Güter", f: ["MSB = Summe der individuellen Grenznutzen (vertikal)"], p: ["nicht ausschließbar, nicht rivalisierend", "Trittbrettfahrer", "Staat stellt bereit"] },
    { t: "Allmendegüter", p: ["nicht ausschließbar, rivalisierend", "Übernutzung", "Eigentumsrechte, handelbare Rechte"] },
    { t: "Klubgüter", f: ["MC = 0"], p: ["ausschließbar, nicht rivalisierend", "hohe Fixkosten", "Informationsgüter, Netzwerkeffekte"] }
  ],
  17: [
    { t: "Makro gegen Mikro", p: ["Makro: aggregierte Größen", "Mikro: Einzelentscheidungen"] },
    { t: "Konjunkturzyklus", p: ["Expansion, Höhepunkt, Rezession, Tiefpunkt", "Rezession: zwei Quartale sinkende Produktion"] },
    { t: "Arbeitsmarkt", f: ["Erwerbspersonen = Beschäftigte + Arbeitslose", "Arbeitslosenquote = Arbeitslose ÷ Erwerbspersonen × 100"], p: ["stille Reserve, Unterbeschäftigung"] },
    { t: "Preise", p: ["nominal: laufende Preise", "real: preisbereinigt", "Inflation, Deflation, Preisstabilität"] },
    { t: "Stabilisierung", p: ["Geldpolitik", "Fiskalpolitik"] }
  ],
  18: [
    { t: "Steuern", f: ["Steuer = Bemessungsgrundlage × Steuersatz", "Durchschnittssteuersatz = Steuerschuld ÷ Einkommen"], p: ["proportional, progressiv, regressiv"] },
    { t: "Grenzsteuersatz", f: ["zusätzliche Steuer je zusätzlichem Euro"], p: ["progressiv: Grenzsatz > Durchschnittssatz", "kann Anreize verzerren"] },
    { t: "Armut", f: ["Armutsrisikogrenze = 60 % des Medianeinkommens"], p: ["Median, nicht Mittelwert"] },
    { t: "Ungleichheit", f: ["Gini: 0 gleich verteilt, 1 einer hat alles"], p: ["Lorenzkurve", "Vermögen ungleicher als Einkommen"] },
    { t: "Staat und Politik", p: ["öffentliche Güter, soziale Sicherung, Umverteilung", "Medianwählertheorem"] }
  ],
  19: [
    { t: "BIP über Ausgaben", f: ["BIP = C + I + G + X − IM"], p: ["nur Endprodukte"] },
    { t: "Drei Wege, ein Ergebnis", f: ["Wertschöpfung = Wert der Verkäufe − Vorleistungen"], p: ["Wertschöpfung", "Ausgaben für Endprodukte", "Faktoreinkommen: Löhne + Gewinne + Zinsen + Mieten"] },
    { t: "Nicht im BIP", p: ["Zwischenprodukte", "Finanzaktiva", "Gebrauchtwaren"] },
    { t: "Nominal und real", f: ["BIP-Deflator = nominales BIP ÷ reales BIP × 100"], p: ["real: Preise des Basisjahrs"] },
    { t: "Preisindizes", f: ["Preisindex = Kosten Warenkorb Berichtsjahr ÷ Basisjahr × 100", "Inflationsrate = (Index neu − Index alt) ÷ Index alt × 100"], p: ["VPI, Erzeugerpreisindex, BIP-Deflator"] }
  ],
  20: [
    { t: "Wachstum", f: ["Verdopplungszeit ≈ 70 ÷ Wachstumsrate"], p: ["reales BIP pro Kopf"] },
    { t: "Produktionsfunktion", f: ["Y ÷ L = f(K ÷ L, H ÷ L, T)"], p: ["Produktivität ist der Schlüssel"] },
    { t: "Quellen", p: ["physisches Kapital", "Humankapital", "Technologie"] },
    { t: "Grenzerträge", p: ["abnehmend beim Kapital", "aber nie negativ", "totale Faktorproduktivität: der Rest"] },
    { t: "Unterschiede zwischen Ländern", p: ["Institutionen, Eigentumsrechte", "Forschung und Entwicklung", "Konvergenz nur ceteris paribus"] }
  ],
  21: [
    { t: "Sparen und Investieren", f: ["geschlossen: I = NS", "offen: I = NS + KI"], p: ["KI = Kapitalzufluss"] },
    { t: "Nationales Sparen", f: ["S privat = BIP + TR − T − C", "S Staat = T − TR − G", "NS = BIP − C − G"], p: ["Budgetdefizit: S Staat negativ"] },
    { t: "Kreditmarkt", f: ["Ertragsrate = Ertrag ÷ Kosten × 100"], p: ["Zins ist der Preis", "Crowding out durch Defizite"] },
    { t: "Finanzsystem", p: ["Kredite, Anleihen, Aktien, Immobilien", "Risiko senken, Liquidität, Information", "Finanzintermediäre: Banken, Fonds"] },
    { t: "Krisen", p: ["effiziente Märkte gegen Blasen", "2008: Subprime und Verbriefung"] }
  ],
  22: [
    { t: "Gesamtnachfrage (AD)", p: ["fällt: Vermögenseffekt, Zinseffekt", "Verschiebung: Erwartungen, Vermögen, Kapital, Fiskal- und Geldpolitik"] },
    { t: "Multiplikator", f: ["Multiplikator = 1 ÷ (1 − MPC)", "MPS = 1 − MPC", "ΔBIP = Multiplikator × ΔAusgaben"], p: ["MPC 0,6: Multiplikator 2,5"] },
    { t: "Gesamtangebot", p: ["SRAS steigt: starre Nominallöhne", "LRAS senkrecht beim Potenzial"] },
    { t: "Schocks", f: ["Produktionslücke = (Y − Y*) ÷ Y* × 100"], p: ["Nachfrageschock: P und Y gleiche Richtung", "Angebotsschock: gegensätzlich, Stagflation"] },
    { t: "Rezession", p: ["Y unter Potenzial, Arbeitslosigkeit hoch", "Löhne sinken, SRAS nach rechts", "Selbstheilung zum Potenzial"] }
  ],
  23: [
    { t: "Fiskalpolitik", f: ["BIP = C + I + G + X − IM"], p: ["expansiv: AD nach rechts", "restriktiv: AD nach links"] },
    { t: "Multiplikator", f: ["ΔBIP = 1 ÷ (1 − MPC) × ΔG", "Steuern und Transfers: kleinerer Multiplikator"], p: ["Erstrunde nur MPC × ΔT"] },
    { t: "Werkzeuge", p: ["diskretionär: mit Verzögerung", "automatische Stabilisatoren"] },
    { t: "Haushalt", f: ["S Staat = T − G − TR"], p: ["struktureller Saldo: konjunkturbereinigt"] },
    { t: "Schulden", f: ["Schuldenquote = Schulden ÷ BIP"], p: ["Crowding out", "implizite Schulden"] }
  ],
  25: [
    { t: "Geldnachfrage", p: ["fällt mit dem Zins", "Opportunitätskosten der Kassenhaltung"] },
    { t: "Geldangebot", p: ["von der Zentralbank fest: senkrecht", "Liquiditätspräferenzmodell"] },
    { t: "Expansive Geldpolitik", p: ["Geldmenge rauf, Zins runter", "Investitionen rauf, AD nach rechts"] },
    { t: "Quantitätsgleichung", f: ["M × V = P × Y", "V = nominales BIP ÷ M"], p: ["langfristig Neutralität des Geldes", "nur das Preisniveau steigt"] },
    { t: "Grenzen", p: ["Liquiditätsfalle bei Zins nahe null", "Quantitative Easing"] }
  ],
  26: [
    { t: "Arten der Arbeitslosigkeit", p: ["friktionell", "strukturell", "zyklisch: Abweichung von der natürlichen Quote"] },
    { t: "Natürliche Quote", f: ["natürliche Quote = friktionell + strukturell"], p: ["Mindestlohn, Gewerkschaften, Effizienzlöhne"] },
    { t: "Okun-Gesetz", f: ["Arbeitslosenquote = natürliche Quote − 0,5 × Produktionslücke"], p: ["1 Punkt Lücke: weniger als 1 Punkt Arbeitslosigkeit"] },
    { t: "Phillips-Kurve", p: ["kurzfristig: Inflation gegen Arbeitslosigkeit", "langfristig senkrecht bei der NAIRU", "Erwartungen verschieben die SRPC"] },
    { t: "Lohnstarrheit", p: ["Wahrnehmungsfehler", "starre Verträge"] }
  ],
  27: [
    { t: "Klassik", f: ["M × V = P × Y"], p: ["Preise flexibel", "Geld wirkt nur auf Preise"] },
    { t: "Keynes", p: ["SRAS steigend", "aktive Politik in der Rezession"] },
    { t: "Monetarismus", p: ["Friedman", "Regelbindung", "stabile Umlaufgeschwindigkeit"] },
    { t: "Neue Ideen", p: ["NAIRU", "rationale Erwartungen", "reale Konjunkturzyklen", "politischer Konjunkturzyklus"] },
    { t: "Konsens heute", p: ["unabhängige Zentralbank stabilisiert", "Streit bei der Liquiditätsfalle"] }
  ]
};
