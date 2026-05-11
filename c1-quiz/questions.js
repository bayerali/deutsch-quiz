// 30 Fragen auf C1-Niveau (Gemischt: Grammatik, Wortschatz, Leseverstehen)
const QUESTIONS = [
  // ==================== GRAMMATIK (10) ====================
  {
    category: "Grammatik",
    topic: "Konjunktiv I · indirekte Rede",
    question: "Der Minister betonte, die Maßnahmen __________ längst beschlossen, bevor die Medien davon berichteten.",
    options: ["seien ... worden", "wären ... worden", "sind ... worden", "waren ... worden"],
    answer: 0,
    explanation: "Indirekte Rede im Passiv Perfekt: Konjunktiv I von „sein“ = „seien“ + Partizip II + „worden“. In gehobener Schriftsprache bleibt Konjunktiv I, da die Form eindeutig ist."
  },
  {
    category: "Grammatik",
    topic: "Partizipialkonstruktion",
    question: "„Die von der Kommission __________ Empfehlungen stießen auf heftige Kritik.“ Welche Form ist korrekt?",
    options: ["ausgesprochenen", "auszusprechenden", "aussprechenden", "ausgesprochen"],
    answer: 0,
    explanation: "Partizip II in attributiver Stellung, passive Bedeutung (Empfehlungen, die ausgesprochen wurden). Das „zu“ + Partizip I („auszusprechenden“) drückt dagegen Notwendigkeit aus."
  },
  {
    category: "Grammatik",
    topic: "Modalverben subjektiv",
    question: "„Er will den Zeugen nie gesehen haben.“ Was bedeutet dieser Satz?",
    options: [
      "Er hatte den Wunsch, den Zeugen nicht zu sehen.",
      "Er behauptet von sich selbst, den Zeugen nicht gesehen zu haben.",
      "Es ist vermutlich so, dass er den Zeugen nicht gesehen hat.",
      "Er hat den Zeugen absichtlich gemieden."
    ],
    answer: 1,
    explanation: "„Wollen“ in subjektiver Bedeutung drückt eine eigene — vom Sprecher oft angezweifelte — Behauptung des Subjekts aus. „Sollen“ wäre dagegen eine fremde Behauptung."
  },
  {
    category: "Grammatik",
    topic: "Konnektoren · konzessiv",
    question: "Welcher Konnektor passt stilistisch am besten in einen formellen Text? „__________ der zahlreichen Einwände wurde der Entwurf angenommen.“",
    options: ["Obwohl", "Trotzdem", "Ungeachtet", "Obgleich"],
    answer: 2,
    explanation: "„Ungeachtet“ + Genitiv ist eine Präposition und gehört zur gehobenen Schriftsprache. „Obwohl/obgleich“ sind Konjunktionen und bräuchten einen Nebensatz. „Trotzdem“ ist ein Adverb."
  },
  {
    category: "Grammatik",
    topic: "Nominalisierter Infinitiv mit „zu“",
    question: "Welcher Satz ist stilistisch und grammatikalisch korrekt?",
    options: [
      "Es besteht die Möglichkeit, die Frist verlängern.",
      "Es besteht die Möglichkeit, die Frist zu verlängern.",
      "Es besteht die Möglichkeit zum Verlängern die Frist.",
      "Es besteht die Möglichkeit auf Verlängerung der Frist zu."
    ],
    answer: 1,
    explanation: "Nach abstrakten Nomen wie „Möglichkeit, Absicht, Gelegenheit“ folgt eine Infinitivkonstruktion mit „zu“."
  },
  {
    category: "Grammatik",
    topic: "Konjunktiv II · Vergangenheit irreal",
    question: "„Wenn er damals nur auf mich __________, __________ alles ganz anders ausgegangen.“",
    options: [
      "gehört hätte – wäre",
      "hörte – wäre",
      "hören würde – würde",
      "gehört würde – hätte"
    ],
    answer: 0,
    explanation: "Irrealis der Vergangenheit: Konjunktiv II Plusquamperfekt „hätte gehört“ im Wenn-Satz, „wäre ausgegangen“ (Konj. II von „sein“ + Partizip II) im Hauptsatz."
  },
  {
    category: "Grammatik",
    topic: "Funktionsverbgefüge",
    question: "Welche Alternative hat dieselbe Bedeutung wie „zum Ausdruck bringen“?",
    options: ["aussprechen", "ausdrücken", "ausrufen", "ausmachen"],
    answer: 1,
    explanation: "„Zum Ausdruck bringen“ ist ein Funktionsverbgefüge mit derselben Bedeutung wie das einfache Verb „ausdrücken“. Typisch für formelle/schriftsprachliche Register."
  },
  {
    category: "Grammatik",
    topic: "Präposition + Kasus",
    question: "Welcher Satz ist korrekt?",
    options: [
      "Zugunsten dem Projekt wurden die Mittel umgeschichtet.",
      "Zugunsten des Projekts wurden die Mittel umgeschichtet.",
      "Zugunsten das Projekt wurden die Mittel umgeschichtet.",
      "Zugunsten für das Projekt wurden die Mittel umgeschichtet."
    ],
    answer: 1,
    explanation: "„Zugunsten“ regiert den Genitiv: „zugunsten des Projekts“. In der Umgangssprache findet man auch Dativ, im formellen Stil ist der Genitiv zwingend."
  },
  {
    category: "Grammatik",
    topic: "Relativsatz mit „wessen“",
    question: "„Der Kollege, __________ Vorschlag einstimmig angenommen wurde, hielt eine kurze Rede.“",
    options: ["der", "dessen", "dem", "wessen"],
    answer: 1,
    explanation: "Relativpronomen Genitiv maskulin = „dessen“. Es steht vor dem Bezugsnomen („Vorschlag“), das es attributiv näher bestimmt."
  },
  {
    category: "Grammatik",
    topic: "Passiversatzformen",
    question: "Welcher Satz ist KEINE zulässige Passiversatzform für „Das Problem kann gelöst werden.“?",
    options: [
      "Das Problem lässt sich lösen.",
      "Das Problem ist lösbar.",
      "Das Problem ist zu lösen.",
      "Das Problem hat zu lösen."
    ],
    answer: 3,
    explanation: "Gängige Passiversatzformen: „sich lassen + Infinitiv“, Adjektiv auf „-bar“, „sein + zu + Infinitiv“. „Haben + zu + Infinitiv“ drückt dagegen eine aktive Verpflichtung des Subjekts aus."
  },

  // ==================== WORTSCHATZ (10) ====================
  {
    category: "Wortschatz",
    topic: "Gehobener Ausdruck",
    question: "Welches Wort passt stilistisch am besten in einen wissenschaftlichen Text? „Die These wird durch die Datenlage __________.“",
    options: ["bestätigt", "untermauert", "unterstrichen", "festgemacht"],
    answer: 1,
    explanation: "„Untermauern“ (= mit Argumenten/Belegen stützen) ist die präziseste wissenschaftliche Kollokation. „Bestätigen“ ist möglich, aber schwächer; die anderen passen nicht."
  },
  {
    category: "Wortschatz",
    topic: "Redewendung",
    question: "Was bedeutet „etwas mit Argusaugen beobachten“?",
    options: [
      "etwas heimlich beobachten",
      "etwas sehr aufmerksam und misstrauisch beobachten",
      "etwas gleichgültig zur Kenntnis nehmen",
      "etwas aus der Ferne betrachten"
    ],
    answer: 1,
    explanation: "Argus war in der griechischen Mythologie ein Wächter mit hundert Augen. Die Redewendung bedeutet „wachsam und misstrauisch beobachten“."
  },
  {
    category: "Wortschatz",
    topic: "Nuance",
    question: "Welches Adjektiv hat die stärkste negative Bedeutung?",
    options: ["bedenklich", "beunruhigend", "alarmierend", "fragwürdig"],
    answer: 2,
    explanation: "Steigerung: bedenklich < fragwürdig/beunruhigend < alarmierend. „Alarmierend“ signalisiert akuten Handlungsbedarf."
  },
  {
    category: "Wortschatz",
    topic: "Kollokation",
    question: "Welches Verb passt? „ein Gerücht __________“",
    options: ["verbreiten", "zerstreuen", "bekämpfen", "beseitigen"],
    answer: 1,
    explanation: "„Ein Gerücht zerstreuen“ = widerlegen, entkräften. Die Wendung zeigt den übertragenen Gebrauch von „zerstreuen“ (= auseinandertreiben)."
  },
  {
    category: "Wortschatz",
    topic: "Paronyme",
    question: "Welches Wort passt in den Satz? „Seine Kritik war __________ — gerecht, aber unbequem.“",
    options: ["gerechtfertigt", "rechtfertigend", "berechtigt", "richtig"],
    answer: 2,
    explanation: "„Berechtigt“ = legitim, zu Recht vorgebracht. „Gerechtfertigt“ wäre auch möglich, aber stilistisch schwerfällig. „Rechtfertigend“ ist ein Partizip mit aktiver Bedeutung."
  },
  {
    category: "Wortschatz",
    topic: "Idiomatik",
    question: "Was bedeutet „jemandem einen Korb geben“?",
    options: [
      "jemandem ein Geschenk machen",
      "einen Heirats- oder Bitteantrag ablehnen",
      "jemanden zur Arbeit auffordern",
      "jemanden im Stich lassen"
    ],
    answer: 1,
    explanation: "Historische Wendung aus der Ritterzeit: einen Antrag (besonders einen Heiratsantrag oder eine Verabredung) ablehnen."
  },
  {
    category: "Wortschatz",
    topic: "Register",
    question: "Welches Wort gehört dem gehobenen Register an?",
    options: ["Streit", "Zwist", "Krach", "Zoff"],
    answer: 1,
    explanation: "„Zwist“ ist literarisch/gehoben. „Krach“ und „Zoff“ sind umgangssprachlich, „Streit“ ist stilistisch neutral."
  },
  {
    category: "Wortschatz",
    topic: "Feste Wendung",
    question: "Ergänze: „Die Entscheidung wurde __________ getroffen.“ (Bedeutung: einstimmig, ohne Gegenstimme)",
    options: ["im Konsens", "en bloc", "im Einvernehmen", "einhellig"],
    answer: 3,
    explanation: "„Einhellig“ bedeutet „übereinstimmend, einstimmig“. „Im Einvernehmen“ ist ähnlich, betont aber eher das gemeinsame Einverständnis zweier Parteien."
  },
  {
    category: "Wortschatz",
    topic: "Präfix-Nuancen",
    question: "Welches Verb bedeutet „etwas stillschweigend hinnehmen, ohne einzuschreiten“?",
    options: ["durchsehen", "übersehen", "hinwegsehen", "nachsehen"],
    answer: 2,
    explanation: "„Über etwas hinwegsehen“ = etwas tolerieren, bewusst ignorieren. „Übersehen“ heißt dagegen „nicht bemerken“."
  },
  {
    category: "Wortschatz",
    topic: "Fremdwörter · Bildungssprache",
    question: "Was bedeutet „eloquent“?",
    options: [
      "wortgewandt, redegewandt",
      "wortkarg",
      "aufbrausend",
      "unentschlossen"
    ],
    answer: 0,
    explanation: "„Eloquent“ (lat. eloquentia) = redegewandt, sprachlich gewandt und überzeugend."
  },

  // ==================== LESEVERSTEHEN (10) ====================
  {
    category: "Leseverstehen",
    topic: "Hauptaussage",
    text: "Die Debatte um die Viertagewoche hat in den vergangenen Jahren merklich an Fahrt aufgenommen. Befürworter verweisen auf Pilotprojekte in Island und Großbritannien, in denen sich die Produktivität trotz verkürzter Arbeitszeit nicht verringerte, teils sogar stieg. Kritiker hingegen warnen, dass solche Modelle vor allem in wissensintensiven Branchen funktionieren, während sie in der Pflege, im Einzelhandel oder im produzierenden Gewerbe an strukturelle Grenzen stoßen. Eine pauschale Übertragung sei daher wenig sinnvoll.",
    question: "Welche Position vertritt der Text?",
    options: [
      "Die Viertagewoche sollte flächendeckend eingeführt werden.",
      "Die Viertagewoche ist grundsätzlich abzulehnen.",
      "Die Viertagewoche funktioniert nur branchenspezifisch und lässt sich nicht pauschal übertragen.",
      "Die Pilotprojekte in Island und Großbritannien sind gescheitert."
    ],
    answer: 2,
    explanation: "Der Text gewichtet ab: er erkennt Erfolge an, weist aber explizit auf branchenspezifische Grenzen hin („an strukturelle Grenzen stoßen“, „pauschale Übertragung … wenig sinnvoll“)."
  },
  {
    category: "Leseverstehen",
    topic: "Implizite Bedeutung",
    text: "Seine Rede war, wie man es von ihm gewohnt war, rhetorisch brillant, inhaltlich jedoch überraschend dünn. Er umschiffte geschickt jede konkrete Festlegung und hinterließ beim Publikum ein Gefühl, das zwischen Bewunderung und Ratlosigkeit oszillierte.",
    question: "Wie beurteilt der Autor die Rede?",
    options: [
      "Als sprachlich und inhaltlich herausragend.",
      "Als sprachlich gelungen, aber inhaltlich unverbindlich.",
      "Als sprachlich schwach und inhaltlich überzeugend.",
      "Als langweilig und unverständlich."
    ],
    answer: 1,
    explanation: "„Rhetorisch brillant“ lobt die Form; „inhaltlich überraschend dünn“ und „umschiffte jede konkrete Festlegung“ kritisieren den Inhalt als unverbindlich."
  },
  {
    category: "Leseverstehen",
    topic: "Wortbedeutung im Kontext",
    text: "Die Kommission sah sich einem Dilemma gegenüber: Entweder hielt sie am ursprünglichen Zeitplan fest — mit der Gefahr, die Qualität der Prüfung zu untergraben — oder sie räumte eine Verlängerung ein und setzte damit ihre eigene Glaubwürdigkeit aufs Spiel.",
    question: "Was bedeutet „untergraben“ in diesem Kontext?",
    options: [
      "verstärken",
      "langsam zerstören oder schwächen",
      "beschleunigen",
      "offenlegen"
    ],
    answer: 1,
    explanation: "„Untergraben“ im übertragenen Sinn: etwas nach und nach schwächen oder zersetzen (wie wenn man einen Damm untergräbt)."
  },
  {
    category: "Leseverstehen",
    topic: "Schlussfolgerung",
    text: "Zwar verzeichnen deutsche Universitäten seit Jahren einen Zulauf ausländischer Studierender, doch verlassen viele das Land unmittelbar nach dem Abschluss wieder. Studien legen nahe, dass bürokratische Hürden, komplizierte Aufenthaltsregelungen und Schwierigkeiten bei der Anerkennung von Abschlüssen eine zentrale Rolle spielen — weniger die vielbeschworene Sprachbarriere.",
    question: "Was lässt sich aus dem Text schlussfolgern?",
    options: [
      "Die deutsche Sprache ist das Haupthindernis für ausländische Studierende.",
      "Deutschland sollte seine Verwaltungs- und Aufenthaltsprozesse vereinfachen, um Fachkräfte zu halten.",
      "Ausländische Studierende sind mit den Universitäten unzufrieden.",
      "Die Anzahl internationaler Studierender geht zurück."
    ],
    answer: 1,
    explanation: "Der Text nennt bürokratische und aufenthaltsrechtliche Hürden als Hauptprobleme. Die logische Folgerung: genau dort müsste angesetzt werden."
  },
  {
    category: "Leseverstehen",
    topic: "Textintention",
    text: "Dass ausgerechnet diejenigen, die jahrelang jede Form der Regulierung als Fortschrittsbremse geißelten, heute lautstark nach staatlicher Unterstützung rufen, entbehrt nicht einer gewissen Ironie. Die Krise, so scheint es, ist plötzlich ein ausreichender Grund, die eigenen Prinzipien zu überdenken — oder zumindest vorübergehend zu suspendieren.",
    question: "Welche rhetorische Haltung nimmt der Autor ein?",
    options: [
      "sachlich-neutral",
      "begeistert-zustimmend",
      "ironisch-kritisch",
      "mitfühlend-verständnisvoll"
    ],
    answer: 2,
    explanation: "Signale: „ausgerechnet“, „entbehrt nicht einer gewissen Ironie“, „so scheint es“, „Prinzipien … zu suspendieren“ — der Autor entlarvt einen Widerspruch mit distanzierter Ironie."
  },
  {
    category: "Leseverstehen",
    topic: "Detailverstehen",
    text: "Laut einer aktuellen Metastudie der Universität Oxford wirkt sich moderate körperliche Aktivität — etwa 150 Minuten pro Woche — messbar positiv auf die kognitive Leistungsfähigkeit älterer Menschen aus. Interessanterweise war der Effekt bei Personen, die erst im späteren Lebensalter mit Sport begannen, kaum geringer als bei lebenslang Aktiven. Noch intensivere Belastung brachte hingegen keinen zusätzlichen Nutzen.",
    question: "Welche Aussage stimmt mit dem Text überein?",
    options: [
      "Nur lebenslang Aktive profitieren kognitiv vom Sport.",
      "Mehr Sport bringt grundsätzlich mehr kognitiven Nutzen.",
      "Auch ein später Einstieg in regelmäßigen Sport bringt ähnlich große kognitive Vorteile.",
      "Sport hat keinen messbaren Einfluss auf die Kognition."
    ],
    answer: 2,
    explanation: "Im Text: „bei Personen, die erst im späteren Lebensalter mit Sport begannen, kaum geringer als bei lebenslang Aktiven“."
  },
  {
    category: "Leseverstehen",
    topic: "Textsorte",
    text: "Es wird darauf hingewiesen, dass die Benutzung der Anlage auf eigene Gefahr erfolgt. Die Betreiberin übernimmt keinerlei Haftung für Schäden, die aus unsachgemäßer Handhabung resultieren. Zuwiderhandlungen können zivilrechtliche Konsequenzen nach sich ziehen.",
    question: "Um welche Textsorte handelt es sich vermutlich?",
    options: [
      "einen Werbetext",
      "einen rechtlichen Hinweistext / Haftungsausschluss",
      "eine journalistische Reportage",
      "eine literarische Erzählung"
    ],
    answer: 1,
    explanation: "Merkmale: unpersönlicher Stil („Es wird darauf hingewiesen“), juristische Formulierungen („Haftung“, „Zuwiderhandlungen“, „zivilrechtliche Konsequenzen“) — klassischer Haftungsausschluss."
  },
  {
    category: "Leseverstehen",
    topic: "Globalverstehen",
    text: "Die Vorstellung, Algorithmen seien objektiv, ist weit verbreitet — und grundlegend irreführend. Jede Entscheidungsmaschine wird von Menschen programmiert, mit von Menschen ausgewählten Daten trainiert und in einem von Menschen geschaffenen institutionellen Rahmen eingesetzt. Verzerrungen, die in diesen Daten oder Strukturen liegen, pflanzen sich im Output fort — oft unsichtbar, aber keineswegs folgenlos.",
    question: "Was ist die Kernaussage?",
    options: [
      "Algorithmen sind zuverlässiger als menschliche Entscheidungen.",
      "Algorithmische Systeme sind nicht neutral, weil menschliche Vorannahmen in sie einfließen.",
      "Verzerrungen in Algorithmen sind immer sichtbar.",
      "Algorithmen sollten nicht mehr eingesetzt werden."
    ],
    answer: 1,
    explanation: "Der Text argumentiert, dass Objektivitätsansprüche algorithmischer Systeme eine Illusion sind, weil jede Ebene (Programmierung, Daten, Einsatzkontext) menschliche Annahmen trägt."
  },
  {
    category: "Leseverstehen",
    topic: "Argumentationsstruktur",
    text: "So nachvollziehbar der Wunsch nach klaren Regeln auch sein mag, so problematisch wird er, wenn jede Grauzone reflexartig durch ein neues Gesetz geschlossen werden soll. Nicht alles, was sich regeln ließe, sollte geregelt werden — bisweilen ist es gerade die Offenheit eines Rahmens, die verantwortungsvolles Handeln erst ermöglicht.",
    question: "Welche Schlussfolgerung zieht der Autor?",
    options: [
      "Alle gesellschaftlichen Bereiche sollten gesetzlich geregelt werden.",
      "Weniger Regulierung ist immer besser als mehr.",
      "Nicht alles Regelbare sollte auch geregelt werden; Offenheit kann Verantwortung fördern.",
      "Graubereiche sind gefährlich und müssen beseitigt werden."
    ],
    answer: 2,
    explanation: "Die Kernformel: „Nicht alles, was sich regeln ließe, sollte geregelt werden“. Der Autor plädiert für einen differenzierten Umgang, nicht für pauschale De- oder Überregulierung."
  },
  {
    category: "Leseverstehen",
    topic: "Nuancierte Bewertung",
    text: "Der Roman ist zweifellos ambitioniert — vielleicht zu ambitioniert. Auf gut 700 Seiten versucht die Autorin, ein ganzes Jahrhundert Familiengeschichte mit politischer Zeitdiagnose, philosophischer Reflexion und experimenteller Erzählweise zu verweben. Was in einzelnen Passagen brillant gelingt, zerfasert im Ganzen zu einem Mosaik, dessen Teile sich nie ganz zu einem Bild fügen wollen.",
    question: "Wie lautet das Gesamturteil der Rezension?",
    options: [
      "uneingeschränkt positiv",
      "uneingeschränkt negativ",
      "ambivalent: einzelne Stärken, aber insgesamt überladen und ungleichmäßig",
      "gleichgültig"
    ],
    answer: 2,
    explanation: "Positiv: „ambitioniert“, „in einzelnen Passagen brillant“. Kritisch: „zu ambitioniert“, „zerfasert im Ganzen“, „nie ganz zu einem Bild fügen“. Das ist eine differenziert-gemischte Bewertung."
  },

  // ==================== ERWEITERUNG: +10 Fragen ====================
  // Grammatik (+4)
  {
    category: "Grammatik",
    topic: "Doppelter Infinitiv im Nebensatz",
    question: "Welcher Satz ist korrekt?",
    options: [
      "Ich ärgere mich, dass ich nicht früher reagieren gekonnt habe.",
      "Ich ärgere mich, dass ich nicht früher habe reagieren können.",
      "Ich ärgere mich, dass ich nicht früher reagieren können habe.",
      "Ich ärgere mich, dass ich nicht früher reagiert haben können."
    ],
    answer: 1,
    explanation: "Beim doppelten Infinitiv (Modalverb + Vollverb) rückt im Nebensatz das konjugierte Hilfsverb „habe“ vor beide Infinitive: „dass ich … habe reagieren können“."
  },
  {
    category: "Grammatik",
    topic: "Konjunktiv I · Konjunktiv II Ersatz",
    question: "Sie berichtete, die Mitarbeiter __________ mit den neuen Arbeitszeiten unzufrieden.",
    options: ["sind", "seien", "wären", "seien gewesen"],
    answer: 1,
    explanation: "Indirekte Rede Gegenwart: Plural „they are“ → Konjunktiv I „seien“. „Wären“ wäre Ausweichform bei Formengleichheit — hier ist „seien“ aber eindeutig und daher vorzuziehen."
  },
  {
    category: "Grammatik",
    topic: "Nominalstil",
    question: "Wandle stilsicher in den Nominalstil um: „weil das Projekt scheiterte“ →",
    options: [
      "durch Scheitern des Projekts",
      "wegen Scheiterns des Projekts",
      "trotz Scheiterung des Projekts",
      "infolge dem Projektscheitern"
    ],
    answer: 1,
    explanation: "Kausaler Nominalstil: „wegen“ + Genitiv. Das Nomen zu „scheitern“ ist „das Scheitern“ (Genitiv: „Scheiterns“). „Scheiterung“ existiert nicht."
  },
  {
    category: "Grammatik",
    topic: "Irrealer Vergleichssatz",
    question: "Welcher Satz ist stilistisch und grammatikalisch korrekt?",
    options: [
      "Er tat, als ob er von nichts weiß.",
      "Er tat, als wüsste er von nichts.",
      "Er tat, als er von nichts wüsste.",
      "Er tat, wie wenn er von nichts wüsste."
    ],
    answer: 1,
    explanation: "Irrealer Vergleich mit „als“: Verb in Zweitstellung direkt nach „als“, im Konjunktiv II — „als wüsste er von nichts“. Die Variante mit „als ob“ wäre ebenfalls möglich, bräuchte dann aber Verbendstellung und Konjunktiv („als ob er von nichts wüsste“)."
  },

  // Wortschatz (+3)
  {
    category: "Wortschatz",
    topic: "Präzise Synonyme",
    question: "Welches Verb passt am präzisesten? „Die Zahlen __________ einen klaren Aufwärtstrend.“",
    options: ["zeigen", "beweisen", "indizieren", "belegen"],
    answer: 3,
    explanation: "„Belegen“ ist in wissenschaftlich-formeller Sprache die präziseste Kollokation mit „Zahlen/Daten“. „Zeigen“ ist richtig, aber stilistisch neutraler; „beweisen“ ist stärker und für Trends meist zu absolut."
  },
  {
    category: "Wortschatz",
    topic: "Bedeutungsnuancen",
    question: "Was bedeutet „etwas goutieren“?",
    options: [
      "etwas ablehnen",
      "etwas mit Wohlgefallen aufnehmen, gutheißen",
      "etwas prüfen",
      "etwas zufällig entdecken"
    ],
    answer: 1,
    explanation: "„Goutieren“ (aus dem Französischen) = gutheißen, zu schätzen wissen. Gehört zur Bildungssprache und wird oft negiert verwendet („nicht goutieren“)."
  },
  {
    category: "Wortschatz",
    topic: "Phraseologie",
    question: "Was bedeutet „auf des Messers Schneide stehen“?",
    options: [
      "in großer Gefahr schweben; unklar ob Erfolg oder Misserfolg",
      "sehr scharf kritisieren",
      "gerade noch rechtzeitig kommen",
      "sich entscheiden müssen"
    ],
    answer: 0,
    explanation: "„Auf des Messers Schneide stehen“ = in einer kritischen Lage sein, in der die Entscheidung zwischen Erfolg und Misserfolg sehr knapp werden kann."
  },

  // Leseverstehen (+3)
  {
    category: "Leseverstehen",
    topic: "Rhetorische Strategie",
    text: "Es sei, so heißt es immer wieder, „alternativlos“, an den bisherigen Strukturen festzuhalten. Wer die Unantastbarkeit dieses Attributs je in Frage gestellt hat, weiß: Kaum ein Wort wird so zuverlässig dort eingesetzt, wo es eben gerade Alternativen gäbe — man sie nur nicht diskutieren möchte.",
    question: "Welche rhetorische Strategie nutzt der Autor?",
    options: [
      "Er bestätigt, dass es keine Alternativen gibt.",
      "Er entlarvt den Begriff „alternativlos“ als rhetorisches Mittel zur Vermeidung von Debatte.",
      "Er schlägt konkrete Alternativen vor.",
      "Er lobt die bisherigen Strukturen."
    ],
    answer: 1,
    explanation: "Die Kernaussage: „Kaum ein Wort wird so zuverlässig dort eingesetzt, wo es eben gerade Alternativen gäbe“ — der Autor dekonstruiert den Begriff als diskursives Totschlagargument."
  },
  {
    category: "Leseverstehen",
    topic: "Differenzierte Position",
    text: "Wer Homeoffice pauschal als Befreiung feiert, übersieht die Schattenseiten: Die Grenze zwischen Arbeit und Privatleben verschwimmt, informelle Karrierewege brechen weg, und gerade jüngere Beschäftigte berichten von Vereinsamung. Wer es umgekehrt als produktivitätsschädlich verteufelt, ignoriert die empirisch belegten Zufriedenheitsgewinne bei Beschäftigten mit hoher Selbstorganisation.",
    question: "Welche Haltung vertritt der Text?",
    options: [
      "Homeoffice ist grundsätzlich positiv.",
      "Homeoffice ist grundsätzlich negativ.",
      "Sowohl unkritische Begeisterung als auch pauschale Ablehnung werden der Komplexität nicht gerecht.",
      "Homeoffice sollte nur jüngeren Beschäftigten erlaubt werden."
    ],
    answer: 2,
    explanation: "Der Text wendet sich symmetrisch gegen beide Extrempositionen — Feier und Verteufelung — und plädiert damit für eine differenzierte Betrachtung."
  },
  {
    category: "Leseverstehen",
    topic: "Ironie und Subtext",
    text: "Selbstverständlich habe man, so die Pressemitteilung, „aus den Vorfällen gelernt“ und werde „künftig alles daransetzen“, ähnliche Entwicklungen „frühzeitig zu erkennen“. Dass exakt diese Formulierung bereits vor zwei und vor vier Jahren nach vergleichbaren Skandalen zu lesen war, sei hier nur am Rande vermerkt.",
    question: "Welche Funktion hat der letzte Satz des Textes?",
    options: [
      "Er bestätigt die Glaubwürdigkeit der Pressemitteilung.",
      "Er untergräbt die Glaubwürdigkeit der Erklärung durch Hinweis auf Wiederholungsmuster.",
      "Er liefert zusätzliche Hintergrundinformationen zur Sache.",
      "Er entschuldigt das Unternehmen."
    ],
    answer: 1,
    explanation: "Das scheinbar beiläufige „nur am Rande vermerkt“ ist ironisch — es stellt die Formelhaftigkeit der Entschuldigung bloß und entwertet sie dadurch als rituell."
  }
];
