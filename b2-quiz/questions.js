// Deutsch B2 - Gemischtes Quiz (40 Fragen, oberes B2-Niveau)
const QUESTIONS = [
  // ============ GRAMMATIK (14) ============
  {
    category: "Grammatik",
    topic: "Konjunktiv II der Vergangenheit",
    question: "Wenn ich rechtzeitig informiert worden _____, _____ ich anders entschieden.",
    options: [
      "wäre … hätte",
      "wäre … wäre",
      "hätte … hätte",
      "würde … würde"
    ],
    answer: 0,
    explanation: "Vorgangspassiv im Konjunktiv II der Vergangenheit: »wäre informiert worden«. Im Hauptsatz steht ein aktives Konjunktiv-II-Perfekt: »hätte … entschieden«."
  },
  {
    category: "Grammatik",
    topic: "Doppelter Infinitiv",
    question: "Sie behauptet, sie _____ die Akten gestern noch persönlich _____ _____.",
    options: [
      "hätte … abholen müssen",
      "habe … abholen gemusst",
      "hat … abholen müssen",
      "hätte … abgeholt müssen"
    ],
    answer: 0,
    explanation: "Bei Modalverben mit Vollverb im Perfekt steht der doppelte Infinitiv: »hätte abholen müssen« (nicht »gemusst«, nicht »abgeholt«). Konjunktiv I »habe« wäre möglich, aber dann ebenfalls mit doppeltem Infinitiv."
  },
  {
    category: "Grammatik",
    topic: "Partizipialkonstruktion",
    question: "Welcher Satz formuliert »Der vom Vorstand vorgelegte Bericht« als Relativsatz korrekt?",
    options: [
      "Der Bericht, den der Vorstand vorgelegt hat",
      "Der Bericht, der den Vorstand vorgelegt hat",
      "Der Bericht, der vom Vorstand vorlegen wurde",
      "Der Bericht, dessen Vorstand vorgelegt hat"
    ],
    answer: 0,
    explanation: "Das Partizip II »vorgelegt« mit der Präposition »vom« markiert ein Passiv, also: »der Bericht, den der Vorstand vorgelegt hat« (Aktiv-Variante) oder »der vom Vorstand vorgelegt wurde«."
  },
  {
    category: "Grammatik",
    topic: "Genitiv-Präposition",
    question: "_____ schlechten Wetters fand das Konzert wie geplant statt.",
    options: [
      "Trotz",
      "Wegen",
      "Während",
      "Anstatt"
    ],
    answer: 0,
    explanation: "»Trotz + Genitiv« drückt einen Gegensatz aus (es regnete, aber das Konzert fand trotzdem statt). »Wegen« würde eine Begründung einleiten und ergibt hier keinen Sinn."
  },
  {
    category: "Grammatik",
    topic: "Konnektoren – konzessiv",
    question: "_____ er sich sehr angestrengt hat, hat er die Prüfung nicht bestanden.",
    options: [
      "Obwohl",
      "Weil",
      "Damit",
      "Indem"
    ],
    answer: 0,
    explanation: "»Obwohl« leitet einen konzessiven Nebensatz ein (Gegensatz zur Erwartung). »Weil« wäre kausal, »damit« final, »indem« modal."
  },
  {
    category: "Grammatik",
    topic: "Nominalisierung → Verbalisierung",
    question: "»Aufgrund der Verspätung des Zuges verpassten wir den Anschluss.« Welche verbale Variante ist korrekt?",
    options: [
      "Weil sich der Zug verspätet hatte, verpassten wir den Anschluss.",
      "Weil der Zug sich verspätet, verpassten wir den Anschluss.",
      "Wenn der Zug sich verspätete, verpassten wir den Anschluss.",
      "Damit sich der Zug verspätete, verpassten wir den Anschluss."
    ],
    answer: 0,
    explanation: "Vorzeitigkeit zu einer Vergangenheit braucht das Plusquamperfekt: »weil sich der Zug verspätet hatte«. »Aufgrund + Genitiv« wird kausal mit »weil« verbalisiert."
  },
  {
    category: "Grammatik",
    topic: "Reflexivpronomen im Dativ",
    question: "Hast du _____ überlegt, ob du das Angebot wirklich annimmst?",
    options: [
      "dir",
      "dich",
      "sich",
      "deiner"
    ],
    answer: 0,
    explanation: "»Sich etwas überlegen« regiert den Dativ (was überlegt man sich? – das Angebot, Akkusativ). Das Reflexivpronomen steht daher im Dativ: »dir«."
  },
  {
    category: "Grammatik",
    topic: "Relativpronomen mit Präposition",
    question: "Das ist genau der Punkt, _____ ich die ganze Zeit gewartet habe.",
    options: [
      "auf den",
      "auf dem",
      "an den",
      "an dem"
    ],
    answer: 0,
    explanation: "»Warten auf + Akkusativ«. Das Relativpronomen übernimmt diese Rektion: »auf den ich gewartet habe«."
  },
  {
    category: "Grammatik",
    topic: "Subjektloses Passiv",
    question: "In Bibliotheken _____ in der Regel nicht laut _____.",
    options: [
      "wird … gesprochen",
      "werden … gesprochen",
      "ist … gesprochen",
      "wurde … sprechen"
    ],
    answer: 0,
    explanation: "Das subjektlose Passiv (»man-Passiv«) steht im Singular: »es wird nicht laut gesprochen«. Das »es« kann im Mittelfeld entfallen, das Verb bleibt im Singular."
  },
  {
    category: "Grammatik",
    topic: "Modalverb subjektiv",
    question: "Was bedeutet: »Er soll heimlich gekündigt haben.«",
    options: [
      "Andere behaupten, dass er gekündigt hat – ich weiß es nicht sicher.",
      "Er hatte die Pflicht, heimlich zu kündigen.",
      "Es ist klug, dass er heimlich gekündigt hat.",
      "Er möchte heimlich kündigen."
    ],
    answer: 0,
    explanation: "Das Modalverb »sollen« in subjektiver Lesart gibt eine Behauptung Dritter wieder, ohne sie zu bestätigen – »angeblich«."
  },
  {
    category: "Grammatik",
    topic: "Adjektivendungen ohne Artikel",
    question: "Bei _____ Wetter machen Wanderungen keinen Spaß.",
    options: [
      "schlechtem",
      "schlechten",
      "schlechte",
      "schlechtes"
    ],
    answer: 0,
    explanation: "Nach »bei« steht der Dativ. Ohne Artikel folgt die starke Deklination – Dativ Singular Neutrum: »schlechtem Wetter«."
  },
  {
    category: "Grammatik",
    topic: "lassen + Infinitiv (Passiversatz)",
    question: "»Das Problem ist leicht zu lösen.« Welcher Satz ist bedeutungsgleich?",
    options: [
      "Das Problem lässt sich leicht lösen.",
      "Das Problem hat sich leicht gelöst.",
      "Das Problem soll leicht gelöst werden.",
      "Das Problem wird leicht gelöst haben."
    ],
    answer: 0,
    explanation: "»sein + zu + Infinitiv« mit Möglichkeitssinn entspricht »sich lassen + Infinitiv«: beides drückt Machbarkeit aus (Passiversatz)."
  },
  {
    category: "Grammatik",
    topic: "Konnektor »ohne dass / ohne … zu«",
    question: "Welcher Satz ist grammatikalisch korrekt?",
    options: [
      "Sie verließ den Saal, ohne ein Wort zu sagen.",
      "Sie verließ den Saal, ohne dass sie ein Wort zu sagen.",
      "Sie verließ den Saal, ohne ein Wort sagte.",
      "Sie verließ den Saal, ohne sie ein Wort sagt."
    ],
    answer: 0,
    explanation: "Bei Subjektgleichheit: »ohne … zu + Infinitiv«. Bei verschiedenen Subjekten wäre »ohne dass + finites Verb« korrekt: »ohne dass jemand etwas sagte«."
  },
  {
    category: "Grammatik",
    topic: "Temporale Konjunktionen – nachdem",
    question: "_____ er den Vertrag unterschrieben _____, machte er einen langen Spaziergang.",
    options: [
      "Nachdem … hatte",
      "Nachdem … hat",
      "Bevor … hatte",
      "Während … hatte"
    ],
    answer: 0,
    explanation: "»Nachdem« verlangt Vorzeitigkeit. Im Hauptsatz steht Präteritum (»machte«), also im Nebensatz Plusquamperfekt: »unterschrieben hatte«."
  },

  // ============ WORTSCHATZ (13) ============
  {
    category: "Wortschatz",
    topic: "Idiom – schiefgehen",
    question: "»Bei der Präsentation ist alles _____ Ruder gelaufen.«",
    options: [
      "aus dem",
      "vom",
      "im",
      "über das"
    ],
    answer: 0,
    explanation: "»Aus dem Ruder laufen« = außer Kontrolle geraten. Festes Idiom mit »aus dem«."
  },
  {
    category: "Wortschatz",
    topic: "Nuance – behaupten / vermuten / bezweifeln",
    question: "»Ich _____, dass die Zahlen stimmen – sie wirken zu glatt.«",
    options: [
      "bezweifle",
      "behaupte",
      "vermute",
      "bestätige"
    ],
    answer: 0,
    explanation: "»Bezweifeln« = nicht für wahr halten. »Behaupten« wäre eine Aussage als wahr darstellen, »vermuten« neutral annehmen, »bestätigen« das Gegenteil."
  },
  {
    category: "Wortschatz",
    topic: "Kollokation – Entscheidung",
    question: "Welches Verb passt am besten: »eine Entscheidung _____«?",
    options: [
      "treffen",
      "machen",
      "tun",
      "geben"
    ],
    answer: 0,
    explanation: "Standardkollokation: »eine Entscheidung treffen«. »Machen« ist umgangssprachlich, »tun« und »geben« unidiomatisch."
  },
  {
    category: "Wortschatz",
    topic: "Idiom – schwer beschäftigt",
    question: "»Er hat im Moment _____ zu tun – Urlaub ist undenkbar.«",
    options: [
      "alle Hände voll",
      "den ganzen Kopf voll",
      "die ganzen Arme voll",
      "alle Beine voll"
    ],
    answer: 0,
    explanation: "Festes Idiom: »alle Hände voll zu tun haben« = sehr beschäftigt sein."
  },
  {
    category: "Wortschatz",
    topic: "Falsche Freunde – aktuell",
    question: "Welche Bedeutung hat »aktuell« im Deutschen?",
    options: [
      "derzeitig, im Moment relevant",
      "tatsächlich, in Wahrheit",
      "sofort",
      "wirklich vorhanden"
    ],
    answer: 0,
    explanation: "Falscher Freund zu engl. »actually« (= tatsächlich). Deutsch »aktuell« bedeutet »jetzt, gegenwärtig«."
  },
  {
    category: "Wortschatz",
    topic: "Synonym – ablehnen",
    question: "Welches Verb ist KEIN Synonym für »ablehnen«?",
    options: [
      "billigen",
      "zurückweisen",
      "verwerfen",
      "abweisen"
    ],
    answer: 0,
    explanation: "»Billigen« heißt zustimmen, gutheißen – das Gegenteil. Die anderen drei sind Synonyme von »ablehnen«."
  },
  {
    category: "Wortschatz",
    topic: "Präfix-Bedeutung – ver-",
    question: "Was bedeutet »sich verlaufen«?",
    options: [
      "den Weg verlieren",
      "schneller laufen",
      "lange laufen",
      "weglaufen"
    ],
    answer: 0,
    explanation: "Das Präfix »ver-« bei »sich verlaufen« markiert ein Missgeschick – man verliert die Orientierung. Vergleichbar: sich verfahren, sich versprechen."
  },
  {
    category: "Wortschatz",
    topic: "Idiom – an etwas hängen",
    question: "»Ich _____ sehr _____ meinem alten Fahrrad – ich verkaufe es nicht.«",
    options: [
      "hänge … an",
      "halte … an",
      "stehe … an",
      "binde … an"
    ],
    answer: 0,
    explanation: "»An etwas hängen« (untrennbar in dieser Bedeutung) = emotional verbunden sein. Mit Dativ: »an meinem Fahrrad«."
  },
  {
    category: "Wortschatz",
    topic: "Nuance – Niederlage",
    question: "»Trotz der knappen _____ blieb das Team optimistisch.«",
    options: [
      "Niederlage",
      "Niederlassung",
      "Niederschlag",
      "Niederung"
    ],
    answer: 0,
    explanation: "»Niederlage« = verlorenes Spiel. »Niederlassung« = Filiale, »Niederschlag« = Regen/Schnee, »Niederung« = tief gelegenes Gebiet."
  },
  {
    category: "Wortschatz",
    topic: "Verbpräposition – sich beschweren",
    question: "Er hat sich _____ den Lärm _____ den Vermieter beschwert.",
    options: [
      "über … bei",
      "auf … bei",
      "über … zu",
      "an … bei"
    ],
    answer: 0,
    explanation: "»Sich über etwas (Akk.) bei jemandem (Dat.) beschweren« – feste Doppelrektion."
  },
  {
    category: "Wortschatz",
    topic: "Idiom – zögern",
    question: "»Mach jetzt nicht _____, sondern entscheide dich.«",
    options: [
      "lange Zähne",
      "lange Finger",
      "lange Ohren",
      "langes Gesicht"
    ],
    answer: 0,
    explanation: "»Lange Zähne machen« heißt zögern, keine Lust haben. »Lange Finger machen« = stehlen, »langes Gesicht« = enttäuscht aussehen."
  },
  {
    category: "Wortschatz",
    topic: "Komposita – Sinn erschließen",
    question: "Was ist eine »Schnapsidee«?",
    options: [
      "ein verrückter, unrealistischer Einfall",
      "ein Rezept für selbstgemachten Schnaps",
      "ein guter Tipp aus der Bar",
      "ein traditioneller Trinkspruch"
    ],
    answer: 0,
    explanation: "Umgangssprachlich für eine unsinnige, schlecht durchdachte Idee – wie wenn man sie im betrunkenen Zustand hatte."
  },
  {
    category: "Wortschatz",
    topic: "Funktionsverbgefüge",
    question: "Welcher Ausdruck bedeutet »entscheiden«?",
    options: [
      "eine Entscheidung treffen",
      "eine Entscheidung machen",
      "in Entscheidung gehen",
      "sich an Entscheidung legen"
    ],
    answer: 0,
    explanation: "Funktionsverbgefüge mit Standardkollokation: »eine Entscheidung treffen«. Die anderen sind ungrammatisch."
  },

  // ============ LESEVERSTEHEN (13) ============
  {
    category: "Leseverstehen",
    topic: "Hauptaussage erkennen",
    text: "Viele Berufstätige berichten in Umfragen, dass ihnen seit der Einführung mobiler Arbeit zwar der morgendliche Arbeitsweg fehlt, sie diesen aber keineswegs vermissen. Vielmehr nutzen sie die freie Zeit für Sport, Familie oder einen ruhigen Start in den Tag. Gleichzeitig empfinden manche die fehlende klare Trennung zwischen Beruf und Privatleben als belastend.",
    question: "Was ist die Kernaussage des Textes?",
    options: [
      "Mobile Arbeit hat Vor- und Nachteile, die individuell unterschiedlich wahrgenommen werden.",
      "Der Arbeitsweg fehlt den Menschen sehr.",
      "Mobile Arbeit ist insgesamt eine schlechte Lösung.",
      "Sport und Familie sind wichtiger als Arbeit."
    ],
    answer: 0,
    explanation: "Der Text nennt sowohl positive (mehr Zeit) als auch negative Aspekte (fehlende Trennung). Die anderen Optionen sind einseitig oder werden nicht behauptet."
  },
  {
    category: "Leseverstehen",
    topic: "Detail – Kausalität",
    text: "Der Buchhandel klagt seit Jahren über sinkende Umsätze. Verantwortlich dafür sei nicht primär das E-Book, dessen Marktanteil seit Jahren stagniert, sondern eher der allgemein zurückgehende Konsum gedruckter Belletristik. Sachbücher hingegen verkaufen sich weiterhin stabil.",
    question: "Welche Aussage stimmt mit dem Text überein?",
    options: [
      "Der Hauptgrund für sinkende Umsätze ist nicht das E-Book, sondern weniger gelesene Romane.",
      "E-Books sind die Hauptursache für die Krise des Buchhandels.",
      "Sachbücher verlieren an Beliebtheit.",
      "Der Buchhandel hat keine Probleme."
    ],
    answer: 0,
    explanation: "Der Text sagt explizit, dass nicht E-Books, sondern der Rückgang gedruckter Belletristik (= Romane) verantwortlich sei. Sachbücher verkaufen sich »stabil«, also nicht weniger."
  },
  {
    category: "Leseverstehen",
    topic: "Implikation",
    text: "Die Stadt plant, den zentralen Marktplatz autofrei zu gestalten. Anwohner sind gespalten: Während Familien und Gastronomen die Idee mehrheitlich begrüßen, fürchten Geschäftsinhaber Umsatzeinbußen, weil Kunden ohne Parkplatz lieber in Einkaufszentren am Stadtrand fahren würden.",
    question: "Was kann man aus dem Text schließen?",
    options: [
      "Die Meinung zur autofreien Innenstadt hängt stark von wirtschaftlichen Interessen ab.",
      "Alle Anwohner sind gegen die Pläne.",
      "Einkaufszentren werden geschlossen.",
      "Familien wollen die Pläne stoppen."
    ],
    answer: 0,
    explanation: "Gastronomen und Geschäftsinhaber – beide wirtschaftlich betroffen – haben gegensätzliche Positionen, je nachdem, ob sie profitieren oder verlieren. Das deutet auf wirtschaftliche Interessenlagen."
  },
  {
    category: "Leseverstehen",
    topic: "Ton und Absicht",
    text: "Sehr geehrte Damen und Herren, mit Bedauern habe ich festgestellt, dass die bestellte Ware nicht den im Online-Shop abgebildeten Spezifikationen entspricht. Ich bitte Sie daher um Rücknahme des Artikels und Erstattung des Kaufpreises gemäß Ihrer Rückgaberichtlinien. Eine Antwort innerhalb von 14 Tagen wäre wünschenswert.",
    question: "Welche Funktion hat der Text?",
    options: [
      "höfliche, formelle Reklamation",
      "freundliche Produktanfrage",
      "Werbung für ein Produkt",
      "Beschwerde mit Kündigungsabsicht"
    ],
    answer: 0,
    explanation: "Förmliche Anrede, Konjunktiv (»wäre wünschenswert«), Verweis auf Richtlinien – alles Merkmale einer höflichen Reklamation. Eine Kündigung wird nicht angedroht."
  },
  {
    category: "Leseverstehen",
    topic: "Detail – Zahl/Fakt",
    text: "Im vergangenen Jahr besuchten rund 2,3 Millionen Menschen das Museum, das sind etwa 12 Prozent weniger als im Rekordjahr 2019. Die Museumsleitung führt den Rückgang vor allem auf die nachlassende Zahl internationaler Gäste zurück. Die inländischen Besucherzahlen blieben hingegen weitgehend konstant.",
    question: "Was ist laut Text der Hauptgrund für den Besucherrückgang?",
    options: [
      "weniger Touristen aus dem Ausland",
      "weniger inländische Besucher",
      "höhere Eintrittspreise",
      "schlechte Ausstellungen"
    ],
    answer: 0,
    explanation: "Der Text nennt explizit »nachlassende Zahl internationaler Gäste«. Inländische Zahlen blieben konstant. Eintrittspreise und Qualität werden nicht erwähnt."
  },
  {
    category: "Leseverstehen",
    topic: "Argumentation",
    text: "Befürworter eines bedingungslosen Grundeinkommens argumentieren, es schaffe finanzielle Sicherheit und ermögliche Menschen, sinnvollere Tätigkeiten zu wählen. Kritiker entgegnen, ein solcher Geldsegen führe zu einem Rückgang der Arbeitsmotivation und sei zudem kaum finanzierbar.",
    question: "Welche Position wird im Text NICHT vertreten?",
    options: [
      "Das Grundeinkommen ist bereits in vielen Ländern erfolgreich eingeführt worden.",
      "Das Grundeinkommen schafft finanzielle Sicherheit.",
      "Das Grundeinkommen reduziert die Motivation zu arbeiten.",
      "Das Grundeinkommen ist schwer zu finanzieren."
    ],
    answer: 0,
    explanation: "Der Text nennt zwei Pro-Argumente und zwei Contra-Argumente. Über tatsächliche Einführungen wird nichts gesagt."
  },
  {
    category: "Leseverstehen",
    topic: "Wortbedeutung im Kontext",
    text: "Trotz erheblicher Investitionen blieb der wirtschaftliche Erfolg des Projekts aus. Die Verantwortlichen räumen inzwischen ein, dass die ursprünglichen Prognosen zu optimistisch waren.",
    question: "Was bedeutet »einräumen« in diesem Kontext?",
    options: [
      "zugeben",
      "aufräumen",
      "platzieren",
      "wegnehmen"
    ],
    answer: 0,
    explanation: "»Einräumen« hat hier die Bedeutung »zugeben, eingestehen«. Die wörtliche Bedeutung (Schrank einräumen) passt nicht zum Satzkontext."
  },
  {
    category: "Leseverstehen",
    topic: "Standpunkt erkennen",
    text: "Ich verstehe, dass viele Menschen Bedenken gegenüber Künstlicher Intelligenz haben. Doch wer pauschal vor Gefahren warnt, ohne konkrete Beispiele zu nennen, trägt mehr zur Verunsicherung bei als zur sachlichen Debatte. Eine differenzierte Diskussion erfordert konkrete Risiken UND konkrete Chancen.",
    question: "Wie steht die Verfasserin zur KI-Debatte?",
    options: [
      "Sie wünscht sich konkrete, ausgewogene Diskussionen statt pauschaler Warnungen.",
      "Sie hält KI für ungefährlich.",
      "Sie ist grundsätzlich gegen KI.",
      "Sie findet die aktuelle Debatte zu zurückhaltend."
    ],
    answer: 0,
    explanation: "Der Text fordert konkrete Risiken UND Chancen – also differenzierte, ausgewogene Diskussion. Pauschale Warnungen werden kritisiert."
  },
  {
    category: "Leseverstehen",
    topic: "Schlussfolgerung",
    text: "Eine Studie zeigt: Wer regelmäßig kleine Pausen einlegt, ist langfristig produktiver als jemand, der durchgehend arbeitet. Allerdings sollte die Pause aktiv gestaltet werden – ein Blick aufs Smartphone wirkt nicht erholsam, ein kurzer Spaziergang dagegen schon.",
    question: "Welche Empfehlung lässt sich aus dem Text ableiten?",
    options: [
      "Pausen sollten sein – aber sinnvoll genutzt werden.",
      "Wer pausenlos arbeitet, ist am produktivsten.",
      "Smartphones helfen bei der Erholung.",
      "Pausen sind Zeitverschwendung."
    ],
    answer: 0,
    explanation: "Pausen ja, aber nicht passiv (Smartphone), sondern aktiv (Spaziergang). Die anderen Optionen widersprechen dem Text."
  },
  {
    category: "Leseverstehen",
    topic: "Konzession – obwohl/zwar",
    text: "Zwar gilt Tee in Deutschland traditionell als Getränk Norddeutschlands – allen voran in Ostfriesland –, doch ist der Pro-Kopf-Verbrauch in den letzten Jahren auch im Süden gestiegen, vor allem bei jüngeren Konsumenten, die Tee als gesundheitsbewusste Alternative zum Kaffee schätzen.",
    question: "Was lässt sich aus dem Text schließen?",
    options: [
      "Tee gewinnt auch außerhalb seiner traditionellen Hochburgen an Beliebtheit.",
      "Im Süden wird kein Tee getrunken.",
      "Junge Menschen trinken weniger Tee als früher.",
      "Ostfriesland verliert seinen Status als Teeregion."
    ],
    answer: 0,
    explanation: "»Zwar … doch« markiert eine Einschränkung: Trotz der Tradition im Norden steigt der Konsum auch im Süden – Tee verbreitet sich also."
  },
  {
    category: "Leseverstehen",
    topic: "Stilebene/Register",
    text: "Aus dem Bericht: »Die Kommission empfiehlt, die geplanten Maßnahmen zunächst auszusetzen, da eine umfassende Folgenabschätzung bisher nicht vorliegt. Die Mitglieder regen an, ein externes Gutachten einzuholen.«",
    question: "Welche Sprachebene verwendet der Text?",
    options: [
      "förmlich, sachlich",
      "umgangssprachlich, locker",
      "literarisch, bildhaft",
      "emotional, ausrufend"
    ],
    answer: 0,
    explanation: "Wortwahl wie »Folgenabschätzung«, »Gutachten einholen«, »empfiehlt« sind typisch für formelle Berichtsprache. Es gibt keine Bilder, keine Ausrufe, keine Umgangssprache."
  },
  {
    category: "Leseverstehen",
    topic: "Tagebucheintrag – Stimmung",
    text: "Heute war einer dieser Tage, an denen alles gleichzeitig auf mich einprasselte. Drei Termine, zwei Anrufe, ein Stapel E-Mails – und mittendrin noch ein unangekündigter Besuch. Am Abend war ich zwar erschöpft, aber komischerweise auch zufrieden: Ich hatte alles geschafft, was anstand.",
    question: "Wie würde man die Schlussstimmung am besten beschreiben?",
    options: [
      "müde, aber stolz",
      "frustriert und überfordert",
      "gelangweilt",
      "überrascht und enttäuscht"
    ],
    answer: 0,
    explanation: "»Erschöpft, aber zufrieden« – also müde nach viel Arbeit, aber stolz auf das Erreichte."
  },
  {
    category: "Leseverstehen",
    topic: "Zwischen den Zeilen",
    text: "»Ach, das hast du wirklich ganz allein gemacht?«, fragte sie und lächelte dünn, als sie das Bild betrachtete. »Beachtlich. Wirklich beachtlich.«",
    question: "Was drückt die Sprecherin tatsächlich aus?",
    options: [
      "leise Skepsis – sie zweifelt an der Aussage",
      "ehrliche Begeisterung",
      "neutrales Desinteresse",
      "offene Wut"
    ],
    answer: 0,
    explanation: "Das »dünne Lächeln« und die Wiederholung »wirklich beachtlich« in distanziertem Ton signalisieren Ironie/Skepsis. Echte Begeisterung würde anders klingen."
  }
];
