// Algemene voorwaarden DRO Renovaties, versie 2027 (geldig vanaf 1 januari 2027).
// Letterlijk overgenomen uit de door Therab aangeleverde PDF
// (public/algemene-voorwaarden-dro-renovaties-2027.pdf). Wijzig deze tekst alleen
// samen met een nieuwe PDF.

export type AvClause = {nr: string; lead?: string; text: string; sub?: string[]; after?: string[]};
export type AvArticle = {nr: number; title: string; intro: string[]; clauses: AvClause[]};

export const AV_VERSION = "versie 2027, geldig vanaf 1 januari 2027";
export const AV_PDF = "/algemene-voorwaarden-dro-renovaties-2027.pdf";
export const AV_INTRO: string[] = [
  "Deze voorwaarden gelden vanaf 1 januari 2027 voor alle offertes en opdrachten van DRO Bouw en Aannemingsbedrijf B.V., handelend onder de naam DRO Renovaties (KvK 94825653), gevestigd te Den Haag. Artikel 20 bevat extra afspraken die alleen gelden voor zakelijke opdrachtgevers."
];

export const AV_ARTICLES: AvArticle[] = [
  {
    "nr": 1,
    "title": "Definities",
    "intro": [],
    "clauses": [
      {
        "nr": "1.1",
        "text": "DRO: DRO Bouw en Aannemingsbedrijf B.V., handelend onder de naam DRO Renovaties."
      },
      {
        "nr": "1.2",
        "text": "Opdrachtgever: iedere natuurlijke persoon of rechtspersoon die DRO een opdracht geeft of aan wie DRO een offerte uitbrengt."
      },
      {
        "nr": "1.3",
        "text": "Consument: een opdrachtgever die een natuurlijke persoon is en niet handelt in de uitoefening van een beroep of bedrijf."
      },
      {
        "nr": "1.4",
        "text": "Zakelijke opdrachtgever: een opdrachtgever die handelt in de uitoefening van een beroep of bedrijf, zoals een vastgoedbelegger, ontwikkelaar, architect of aannemer."
      },
      {
        "nr": "1.5",
        "text": "Overeenkomst: de aanneming van werk tussen DRO en opdrachtgever, bestaande uit de getekende offerte met bijlagen (zoals betaalschema en planning) en deze voorwaarden."
      },
      {
        "nr": "1.6",
        "text": "Werk: alle werkzaamheden en leveringen die in de offerte zijn omschreven."
      },
      {
        "nr": "1.7",
        "text": "Meerwerk: werk dat niet in de offerte staat en dat opdrachtgever wil laten uitvoeren of dat nodig blijkt."
      },
      {
        "nr": "1.8",
        "text": "Minderwerk: werk uit de offerte dat in overleg vervalt."
      },
      {
        "nr": "1.9",
        "text": "Aanneemsom: de prijs voor het werk zoals vermeld in de offerte."
      },
      {
        "nr": "1.10",
        "text": "Bouwmoment: een mijlpaal in het betaalschema waarop een termijn betaald moet zijn."
      },
      {
        "nr": "1.11",
        "text": "Schriftelijk: per brief, e-mail of een bericht via WhatsApp dat aantoonbaar is ontvangen."
      }
    ]
  },
  {
    "nr": 2,
    "title": "Toepasselijkheid",
    "intro": [],
    "clauses": [
      {
        "nr": "2.1",
        "text": "Deze voorwaarden gelden voor alle offertes, opdrachten en overeenkomsten van DRO."
      },
      {
        "nr": "2.2",
        "text": "Voorwaarden van opdrachtgever gelden niet, tenzij DRO die schriftelijk heeft aanvaard."
      },
      {
        "nr": "2.3",
        "text": "Bij tegenstrijdigheid geldt deze volgorde: (1) de getekende offerte met betaalschema en planning, (2) schriftelijk vastgelegde meerwerkafspraken, (3) deze voorwaarden."
      },
      {
        "nr": "2.4",
        "text": "Is een bepaling nietig of wordt die vernietigd, dan blijven de andere bepalingen gelden. Partijen vervangen de bepaling dan door een geldige afspraak die het doel zo dicht mogelijk benadert."
      },
      {
        "nr": "2.5",
        "text": "DRO mag het werk geheel of gedeeltelijk laten uitvoeren door vaste onderaannemers en leveranciers. DRO blijft tegenover opdrachtgever verantwoordelijk voor het werk."
      }
    ]
  },
  {
    "nr": 3,
    "title": "Offerte en totstandkoming",
    "intro": [],
    "clauses": [
      {
        "nr": "3.1",
        "text": "Een offerte is kosteloos en 30 dagen geldig, tenzij in de offerte anders staat."
      },
      {
        "nr": "3.2",
        "text": "De offerte is gebaseerd op de informatie, tekeningen en maten die opdrachtgever heeft gegeven en op wat DRO bij de opname redelijkerwijs kon zien. Blijkt die informatie onjuist of onvolledig, dan mag DRO de prijs en planning daarop aanpassen."
      },
      {
        "nr": "3.3",
        "text": "De overeenkomst komt tot stand als opdrachtgever de offerte schriftelijk of digitaal heeft geaccepteerd."
      },
      {
        "nr": "3.4",
        "text": "Een nieuwe offerte vervangt alle eerdere offertes voor hetzelfde werk."
      },
      {
        "nr": "3.5",
        "lead": "Bedenktijd consument.",
        "text": "Sluit een consument de overeenkomst buiten de vestiging van DRO of op afstand, dan heeft hij 14 dagen bedenktijd, voor zover de wet dat recht geeft. Dit geldt niet voor ingrijpende verbouwingen die wettelijk zijn uitgezonderd. Wil de consument dat DRO binnen de bedenktijd begint (spoedstart), dan vraagt hij dat uitdrukkelijk en schriftelijk. Herroept hij daarna, dan betaalt hij naar verhouding voor al het werk dat tot dat moment is uitgevoerd, plus de materialen die op zijn verzoek al zijn besteld. Maatwerk dat volgens zijn specificaties wordt gemaakt (zoals kozijnen, puien, lichtstraten en op maat gemaakte meubels) valt niet onder het herroepingsrecht. Is het werk binnen de bedenktijd helemaal uitgevoerd, dan vervalt het herroepingsrecht. Spoedeisend herstel dat de consument zelf aanvraagt, valt nooit onder het herroepingsrecht."
      }
    ]
  },
  {
    "nr": 4,
    "title": "Prijs: wat er wel en niet in zit",
    "intro": [],
    "clauses": [
      {
        "nr": "4.1",
        "text": "De aanneemsom omvat het werk zoals omschreven in de offerte, inclusief projectbegeleiding, voorrijkosten en coördinatie. Bedragen zijn inclusief btw voor consumenten en exclusief btw voor zakelijke opdrachtgevers, tenzij anders vermeld."
      },
      {
        "nr": "4.2",
        "text": "Tenzij de offerte het uitdrukkelijk noemt, zitten deze zaken niet in de aanneemsom:",
        "sub": [
          "a. schakelmateriaal (schakelaars, dimmers, wandcontactdozen, afdekramen en dergelijke); DRO werkt tot en met inbouwdoos en kabel, opdrachtgever levert het schakelmateriaal;",
          "b. vergunningen, leges, constructieberekeningen, tekeningen en adviezen van derden;",
          "c. asbestinventarisatie en asbestsanering;",
          "d. herstel van gebreken in bestaande constructies, leidingen, fundering of riolering die pas tijdens het werk zichtbaar worden;",
          "e. parkeervergunningen, containervergunningen en verkeersmaatregelen;",
          "f. het leeghalen, verhuizen of beschermen van inboedel;",
          "g. eindschoonmaak anders dan bezemschoon opleveren."
        ]
      },
      {
        "nr": "4.3",
        "text": "Stelposten zijn geschatte bedragen voor zaken die nog niet vastliggen. Na de definitieve keuze verrekent DRO het verschil, plus 10% opslag voor coördinatie op een eventuele overschrijding."
      },
      {
        "nr": "4.4",
        "text": "Materialen die opdrachtgever zelf aanlevert, zijn voor zijn rekening en risico. DRO geeft daarop geen garantie en is niet aansprakelijk voor vertraging doordat ze te laat, onvolledig of beschadigd zijn."
      }
    ]
  },
  {
    "nr": 5,
    "title": "Betaling",
    "intro": [],
    "clauses": [
      {
        "nr": "5.1",
        "text": "Opdrachtgever betaalt volgens het betaalschema in de offerte. DRO werkt met termijnen per fase die vooraf worden betaald: elke termijn financiert de fase die daarna komt."
      },
      {
        "nr": "5.2",
        "text": "De eerste termijn moet op de rekening van DRO staan vóór de start van het werk. DRO begint niet eerder."
      },
      {
        "nr": "5.3",
        "text": "DRO stuurt elke termijnfactuur ruim van tevoren. De termijn moet betaald zijn op de datum van het bijbehorende bouwmoment."
      },
      {
        "nr": "5.4",
        "lead": "Consument en 5%-regeling.",
        "text": "Een consument mag bij de oplevering maximaal 5% van de aanneemsom inhouden en bij de notaris in depot storten, als hij gebreken vreest (artikel 7:768 BW). DRO kan in plaats daarvan een bankgarantie stellen. De inhouding bedraagt nooit meer dan 5%."
      },
      {
        "nr": "5.5",
        "text": "Betaalt opdrachtgever niet op tijd, dan stuurt DRO een schriftelijke herinnering met een termijn van 14 dagen. Daarna is opdrachtgever in verzuim en is hij wettelijke rente verschuldigd, bij een consument de wettelijke rente en bij een zakelijke opdrachtgever de wettelijke handelsrente. Incassokosten zijn verschuldigd volgens het Besluit vergoeding voor buitengerechtelijke incassokosten."
      },
      {
        "nr": "5.6",
        "text": "Een betaling geldt eerst voor de verschuldigde kosten, dan voor de rente en daarna voor de oudste openstaande factuur."
      },
      {
        "nr": "5.7",
        "text": "Een klacht over een deel van het werk geeft geen recht om het onbetwiste deel van een factuur niet te betalen. De wettelijke rechten van een consument blijven altijd onverlet."
      }
    ]
  },
  {
    "nr": 6,
    "title": "Meerwerk en minderwerk",
    "intro": [],
    "clauses": [
      {
        "nr": "6.1",
        "text": "Meerwerk voert DRO alleen uit na een schriftelijke opdracht met prijs. DRO stuurt daarvoor eerst een meerwerkopgave met de prijs en het effect op de planning."
      },
      {
        "nr": "6.2",
        "text": "Meerwerk wordt gefactureerd bij akkoord en betaald vóór uitvoering, tenzij schriftelijk is afgesproken dat het met de volgende termijn wordt verrekend."
      },
      {
        "nr": "6.3",
        "text": "Bij spoed, als verder werken anders onveilig is of schade dreigt, mag DRO na mondeling overleg direct handelen. DRO bevestigt dit dezelfde dag schriftelijk met de prijs."
      },
      {
        "nr": "6.4",
        "text": "Zonder vaste prijs wordt meerwerk verrekend tegen het uurtarief uit de offerte, of bij gebrek daaraan tegen € 45 per uur exclusief btw, plus materialen en ingehuurde derden met 15% opslag voor coördinatie en risico."
      },
      {
        "nr": "6.5",
        "text": "Minderwerk wordt verrekend tegen de prijs in de offerte. Als het minderwerk groter is dan het meerwerk, heeft DRO recht op 10% van het verschil, als vergoeding voor gemaakte voorbereiding."
      },
      {
        "nr": "6.6",
        "text": "Meerwerk kan de opleverdatum verschuiven. DRO meldt de nieuwe datum in de meerwerkopgave."
      }
    ]
  },
  {
    "nr": 7,
    "title": "Planning en uitvoeringstermijn",
    "intro": [],
    "clauses": [
      {
        "nr": "7.1",
        "text": "De planning in de offerte is een indicatie. Bij het startoverleg leggen partijen de definitieve planning schriftelijk vast, uitgedrukt in werkdagen."
      },
      {
        "nr": "7.2",
        "text": "De uitvoeringstermijn wordt verlengd met:",
        "sub": [
          "a. onwerkbare dagen door weer, zoals vorst, storm of zware regen bij buitenwerk;",
          "b. de tijd die meerwerk kost;",
          "c. vertraging doordat opdrachtgever keuzes, materialen, informatie, betalingen of toegang niet op tijd levert;",
          "d. onvoorziene omstandigheden zoals bedoeld in artikel 9;",
          "e. vertraging van leveranciers, fabrikanten of overheden die DRO niet kan worden verweten;",
          "f. vertraging door partijen die opdrachtgever zelf inschakelt (artikel 8.10)."
        ]
      },
      {
        "nr": "7.3",
        "text": "DRO meldt een verwachte vertraging zo snel mogelijk schriftelijk, met de oorzaak en de nieuwe verwachte datum."
      },
      {
        "nr": "7.4",
        "text": "Is een vertraging aan DRO te wijten, dan vergoedt DRO alleen de aantoonbare directe schade, tot maximaal 3% van de aanneemsom. Opdrachtgever moet DRO eerst schriftelijk een redelijke termijn geven om in te lopen."
      },
      {
        "nr": "7.5",
        "text": "Een consument mag de overeenkomst ontbinden als DRO, na een schriftelijke ingebrekestelling met een redelijke termijn, het werk aanzienlijk en verwijtbaar te laat oplevert."
      },
      {
        "nr": "7.6",
        "lead": "Bestellingen en levertijden.",
        "text": "DRO bestelt materialen en maatwerk (zoals kozijnen, deuren, puien en lichtstraten) zodra de bijbehorende termijn is betaald. Levertijden van fabrikanten en leveranciers zijn indicatief. De planning van de fase die van zo’n levering afhangt, gaat pas in na de levering."
      },
      {
        "nr": "7.7",
        "lead": "Werktijden.",
        "text": "DRO werkt op werkdagen tussen 07:30 en 17:00 uur, tenzij anders afgesproken. Op zaterdagen, zondagen en erkende feestdagen wordt niet gewerkt, tenzij schriftelijk anders overeengekomen."
      },
      {
        "nr": "7.8",
        "lead": "Bewoonbaarheid en werk van anderen.",
        "text": "Is de woning in een periode toch niet bewoonbaar of bruikbaar door zaken buiten DRO om, zoals een keuken, installatie of ander werk dat opdrachtgever zelf heeft besteld of dat later wordt geleverd, dan kan opdrachtgever voor die periode geen schade door vertraging op DRO verhalen. Dat geldt ook voor kosten als huur, dubbele woonlasten of verblijf elders. DRO is alleen aansprakelijk voor de periode waarin de vertraging van DRO de enige reden is dat de woning niet bewoonbaar is."
      }
    ]
  },
  {
    "nr": 8,
    "title": "Verplichtingen van opdrachtgever",
    "intro": [],
    "clauses": [
      {
        "nr": "8.1",
        "text": "Opdrachtgever zorgt dat DRO op de afgesproken dagen ongehinderd en veilig kan werken. Werkruimte en aanvoerroute zijn vrij van inboedel, tenzij anders afgesproken."
      },
      {
        "nr": "8.2",
        "text": "Opdrachtgever stelt kosteloos elektriciteit, water en een toilet ter beschikking."
      },
      {
        "nr": "8.3",
        "text": "Opdrachtgever maakt zijn keuzes (zoals tegels, sanitair, kleuren en materialen) uiterlijk op de data in het keuzeblad van de offerte."
      },
      {
        "nr": "8.4",
        "text": "Opdrachtgever meldt vóór de start wat hij weet over de staat van de woning, zoals lekkages, asbest, verzakking of eerdere verbouwingen."
      },
      {
        "nr": "8.5",
        "text": "Opdrachtgever zorgt tijdig voor vergunningen en toestemmingen (van de gemeente, de VvE of de verhuurder), tenzij de offerte zegt dat DRO dit regelt."
      },
      {
        "nr": "8.6",
        "text": "Opdrachtgever laat tijdens het werk geen andere partijen werken aan hetzelfde deel van de woning zonder overleg met DRO."
      },
      {
        "nr": "8.7",
        "lead": "Eén aanspreekpunt.",
        "text": "Vragen, wensen en aanwijzingen over het werk lopen via de projectleider van DRO. Opdrachtgever en zijn adviseurs geven geen opdrachten rechtstreeks aan de vakmensen op de bouw. Afspraken die buiten de projectleider om zijn gemaakt, binden DRO niet."
      },
      {
        "nr": "8.8",
        "lead": "Communicatie.",
        "text": "Een projectgroep in WhatsApp of een andere app is bedoeld voor praktische zaken, zoals toegang, planning van de dag en foto’s van de voortgang. Afspraken over prijs, meerwerk, betaling en opleverdata gelden alleen als de projectleider ze schriftelijk en rechtstreeks met opdrachtgever heeft bevestigd."
      },
      {
        "nr": "8.9",
        "lead": "Adviseurs van opdrachtgever.",
        "text": "Opdrachtgever mag een eigen adviseur of deskundige laten meekijken. Diens opmerkingen lopen via opdrachtgever en de projectleider. Wijzigingen die uit zo’n advies volgen, zijn meerwerk als ze niet in de offerte staan."
      },
      {
        "nr": "8.10",
        "lead": "Partijen van opdrachtgever.",
        "text": "Schakelt opdrachtgever zelf partijen in, zoals een keukenleverancier, installateur of schilder, dan is DRO niet verantwoordelijk voor hun werk, planning of schade. Wachttijd en extra werk van DRO door die partijen zijn voor rekening van opdrachtgever."
      },
      {
        "nr": "8.11",
        "lead": "Buren.",
        "text": "Bij sloop-, fundering- of constructiewerk informeert opdrachtgever tijdig de buren. DRO adviseert dan een vooropname van de aangrenzende woningen door een onafhankelijke partij. Laat opdrachtgever die achterwege, dan kan achteraf moeilijk worden vastgesteld welke schade al bestond."
      },
      {
        "nr": "8.12",
        "text": "Komt opdrachtgever deze verplichtingen niet na, dan zijn de kosten van wachttijd, extra bezoeken en vertraging voor zijn rekening."
      }
    ]
  },
  {
    "nr": 9,
    "title": "Onvoorziene omstandigheden",
    "intro": [],
    "clauses": [
      {
        "nr": "9.1",
        "text": "In bestaande woningen kunnen tijdens het werk zaken aan het licht komen die bij de opname niet zichtbaar waren, zoals rot, scheuren, verzakking, asbest, verouderde leidingen of een afwijkende constructie."
      },
      {
        "nr": "9.2",
        "text": "DRO meldt zo’n situatie direct aan opdrachtgever, met foto’s, een voorstel voor de oplossing, de prijs en het effect op de planning. DRO werkt aan dat deel pas verder na akkoord, behalve als stoppen onveilig is of schade veroorzaakt."
      },
      {
        "nr": "9.3",
        "text": "De extra kosten zijn meerwerk volgens artikel 6, tenzij DRO de situatie bij de opname redelijkerwijs had moeten zien."
      },
      {
        "nr": "9.4",
        "text": "Bij asbest stopt DRO het werk op die plek direct. Inventarisatie en sanering gebeuren door een gecertificeerd bedrijf, voor rekening van opdrachtgever."
      }
    ]
  },
  {
    "nr": 10,
    "title": "Prijswijzigingen",
    "intro": [],
    "clauses": [
      {
        "nr": "10.1",
        "text": "Stijgen na het sluiten van de overeenkomst de kosten van materialen, lonen of heffingen buiten de schuld van DRO, en kon DRO daar bij de offerte redelijkerwijs geen rekening mee houden, dan mag DRO de aanneemsom aanpassen. DRO laat dit schriftelijk weten met een onderbouwing."
      },
      {
        "nr": "10.2",
        "text": "Een consument mag de overeenkomst dan binnen 14 dagen na die melding ontbinden voor het deel dat nog niet is uitgevoerd. Dit geldt niet als de verhoging volgt uit een wettelijke regeling, zoals een btw-wijziging."
      },
      {
        "nr": "10.3",
        "text": "Wijzigingen in het btw-tarief worden altijd doorberekend."
      }
    ]
  },
  {
    "nr": 11,
    "title": "Oplevering",
    "intro": [],
    "clauses": [
      {
        "nr": "11.1",
        "text": "DRO meldt schriftelijk wanneer het werk klaar is voor oplevering. Partijen lopen het werk binnen 7 dagen samen na en leggen de uitkomst vast in een opleveringsrapport, met eventuele opleverpunten en een hersteldatum."
      },
      {
        "nr": "11.2",
        "text": "Het werk geldt als opgeleverd als opdrachtgever het rapport tekent, als hij het werk in gebruik neemt, of als hij niet binnen 8 dagen na de melding reageert."
      },
      {
        "nr": "11.3",
        "text": "Kleine gebreken die het gebruik niet hinderen zijn geen reden om de oplevering te weigeren. DRO herstelt opleverpunten binnen 30 dagen, tenzij een leverancier langer nodig heeft."
      },
      {
        "nr": "11.4",
        "text": "Afwerking wordt beoordeeld volgens de gangbare normen in de branche, bij normaal daglicht of kunstlicht en vanaf normale kijkafstand. Strijklicht en lampen die van dichtbij langs een wand schijnen zijn geen maatstaf, tenzij in de offerte een hogere afwerkingsklasse is afgesproken."
      },
      {
        "nr": "11.5",
        "text": "Haarscheurtjes in stucwerk en kitnaden door krimp en werking van de woning zijn normaal en geen gebrek."
      },
      {
        "nr": "11.6",
        "lead": "Kleuren en materialen.",
        "text": "Kleurkeuzes en materiaalkeuzes legt opdrachtgever schriftelijk vast. Kleine verschillen in kleur, structuur of tint tussen een staal, foto of showroommodel en het geleverde materiaal zijn geen gebrek, net als natuurlijke verschillen in hout en natuursteen."
      },
      {
        "nr": "11.7",
        "lead": "Gelijkwaardige vervanging.",
        "text": "Is een gekozen product niet of niet op tijd leverbaar, dan stelt DRO een gelijkwaardig alternatief voor. DRO voert dit alleen uit na akkoord van opdrachtgever. Een prijsverschil wordt verrekend."
      },
      {
        "nr": "11.8",
        "lead": "Opleverdossier.",
        "text": "Bij de oplevering van werk voor een consument geeft DRO een opleverdossier met de gebruikte hoofdmaterialen, installaties, garantiebewijzen en onderhoudsadvies, zoals de wet voorschrijft."
      }
    ]
  },
  {
    "nr": 12,
    "title": "Garantie",
    "intro": [],
    "clauses": [
      {
        "nr": "12.1",
        "text": "Na de oplevering geldt een onderhoudstermijn van 3 maanden. Gebreken die in die periode blijken, herstelt DRO kosteloos."
      },
      {
        "nr": "12.2",
        "text": "Langere garantietermijnen per onderdeel staan in de offerte. Op producten van leveranciers geldt de fabrieksgarantie, die DRO doorgeeft aan opdrachtgever."
      },
      {
        "nr": "12.3",
        "text": "Garantie geldt niet voor:",
        "sub": [
          "a. normale slijtage, verkeerd gebruik of gebrekkig onderhoud;",
          "b. materialen en producten die opdrachtgever zelf heeft geleverd;",
          "c. werk dat na de oplevering door opdrachtgever of derden is aangepast;",
          "d. vochtproblemen die niet door het werk van DRO zijn ontstaan, zoals optrekkend vocht, condens door onvoldoende ventilatie of lekkages elders, en gebreken in delen van de woning waar DRO niet aan heeft gewerkt."
        ]
      },
      {
        "nr": "12.4",
        "text": "Een consument houdt altijd zijn wettelijke rechten, ook voor verborgen gebreken die na de onderhoudstermijn aan het licht komen."
      }
    ]
  },
  {
    "nr": 13,
    "title": "Klachten",
    "intro": [],
    "clauses": [
      {
        "nr": "13.1",
        "text": "Opdrachtgever meldt een klacht schriftelijk, met een omschrijving en foto’s, zo snel mogelijk nadat hij het gebrek heeft ontdekt of had kunnen ontdekken. Voor een consument geldt een melding binnen 2 maanden na ontdekking in elk geval als tijdig."
      },
      {
        "nr": "13.2",
        "text": "DRO reageert binnen 5 werkdagen met een afspraak voor inspectie of herstel."
      },
      {
        "nr": "13.3",
        "text": "Opdrachtgever geeft DRO eerst de gelegenheid om het gebrek zelf te herstellen. Laat hij het zonder die gelegenheid door een ander herstellen, dan zijn die kosten niet voor rekening van DRO, behalve in spoedgevallen om schade te beperken."
      }
    ]
  },
  {
    "nr": 14,
    "title": "Aansprakelijkheid",
    "intro": [],
    "clauses": [
      {
        "nr": "14.1",
        "text": "DRO is aansprakelijk voor schade die het directe gevolg is van een tekortkoming die DRO kan worden verweten."
      },
      {
        "nr": "14.2",
        "text": "DRO is niet aansprakelijk voor indirecte schade, zoals gederfde inkomsten, extra woonlasten of verblijfskosten, tenzij die het gevolg is van opzet of bewuste roekeloosheid van DRO."
      },
      {
        "nr": "14.3",
        "text": "De aansprakelijkheid van DRO is beperkt tot het bedrag dat de verzekering van DRO in dat geval uitkeert. Keert de verzekering niet uit, dan is de aansprakelijkheid beperkt tot de aanneemsom van het betreffende werk."
      },
      {
        "nr": "14.4",
        "text": "Deze beperkingen gelden niet bij opzet of bewuste roekeloosheid van DRO of haar leidinggevenden."
      },
      {
        "nr": "14.5",
        "text": "DRO is niet aansprakelijk voor schade door onjuiste of onvolledige informatie of tekeningen van opdrachtgever, door adviezen of berekeningen van derden die opdrachtgever heeft ingeschakeld, of door gebreken in bestaande delen van de woning waaraan DRO niet heeft gewerkt."
      },
      {
        "nr": "14.6",
        "text": "DRO is verzekerd voor bedrijfsaansprakelijkheid en, waar in de offerte vermeld, met een CAR-verzekering voor schade aan het werk tijdens de uitvoering."
      }
    ]
  },
  {
    "nr": 15,
    "title": "Opschorting, opzegging en ontbinding",
    "intro": [],
    "clauses": [
      {
        "nr": "15.1",
        "text": "Is een termijn niet betaald op de datum van het bouwmoment, dan mag DRO het werk stilleggen nadat zij opdrachtgever schriftelijk 5 werkdagen heeft gegeven om alsnog te betalen. Na ontvangst van de volledige betaling hervat DRO het werk zodra er weer plaats is in de planning van DRO en haar onderaannemers. DRO geeft binnen 5 werkdagen na de betaling een nieuwe startdatum door."
      },
      {
        "nr": "15.2",
        "text": "Kosten van stilstand, opnieuw inplannen en extra vervoer zijn dan voor rekening van opdrachtgever. De planning schuift op met de duur van de stilstand en de tijd tot de nieuwe startdatum. DRO is niet aansprakelijk voor vertraging, schade of extra kosten die opdrachtgever lijdt door de stillegging en de herstart."
      },
      {
        "nr": "15.3",
        "text": "DRO mag de overeenkomst ontbinden als opdrachtgever 30 dagen na de schriftelijke herinnering nog niet heeft betaald, of als opdrachtgever failliet gaat of surseance van betaling krijgt."
      },
      {
        "nr": "15.4",
        "lead": "Annulering vóór de start.",
        "text": "Opdrachtgever mag de overeenkomst opzeggen (artikel 7:764 BW). Annuleert hij vóór de start van het werk, dan betaalt hij de kosten die DRO al heeft gemaakt, zoals bestelde materialen, maatwerk en tekenwerk, en daarnaast een vergoeding voor de gereserveerde capaciteit en gederfde winst:",
        "sub": [
          "a. meer dan 8 weken voor de startdatum: 10% van de aanneemsom;",
          "b. tussen 8 en 4 weken voor de startdatum: 15% van de aanneemsom;",
          "c. minder dan 4 weken voor de startdatum: 20% van de aanneemsom."
        ]
      },
      {
        "nr": "15.5",
        "lead": "Annulering tijdens het werk.",
        "text": "Zegt opdrachtgever op nadat het werk is gestart, dan betaalt hij het werk dat al is uitgevoerd, alle materialen en al het maatwerk dat is besteld, de kosten van ontruimen van de bouwplaats en daarnaast 25% van de prijs van het werk dat nog niet is uitgevoerd."
      },
      {
        "nr": "15.6",
        "text": "Maatwerk zoals kozijnen, deuren, puien en lichtstraten kan na bestelling niet meer worden geannuleerd en wordt altijd volledig in rekening gebracht."
      },
      {
        "nr": "15.7",
        "text": "Voor een consument gelden de vergoedingen in 15.4 en 15.5 als vaste schadevergoeding. Toont de consument aan dat de besparingen van DRO door de opzegging hoger zijn, dan geldt de wettelijke regeling van artikel 7:764 BW."
      }
    ]
  },
  {
    "nr": 16,
    "title": "Eigendomsvoorbehoud",
    "intro": [],
    "clauses": [
      {
        "nr": "16.1",
        "text": "Materialen die DRO heeft geleverd maar die nog niet in het werk zijn verwerkt, blijven eigendom van DRO totdat opdrachtgever alle termijnen heeft betaald."
      },
      {
        "nr": "16.2",
        "text": "Opdrachtgever mag deze materialen niet verkopen, verpanden of aan derden meegeven zolang ze eigendom zijn van DRO."
      }
    ]
  },
  {
    "nr": 17,
    "title": "Foto’s en video’s",
    "intro": [],
    "clauses": [
      {
        "nr": "17.1",
        "text": "DRO mag tijdens en na het werk foto’s en video’s maken voor haar portfolio, website en sociale media."
      },
      {
        "nr": "17.2",
        "text": "DRO toont daarbij geen adres, namen, gezichten of persoonlijke spullen van opdrachtgever zonder diens toestemming."
      },
      {
        "nr": "17.3",
        "text": "Opdrachtgever kan vóór de start schriftelijk laten weten dat hij geen beelden van zijn woning gepubliceerd wil hebben. DRO houdt zich daaraan."
      }
    ]
  },
  {
    "nr": 18,
    "title": "Persoonsgegevens",
    "intro": [
      "DRO verwerkt persoonsgegevens alleen voor de uitvoering van de overeenkomst en de wettelijke administratie, volgens de Algemene verordening gegevensbescherming. Meer informatie staat in de privacyverklaring op de website van DRO."
    ],
    "clauses": []
  },
  {
    "nr": 19,
    "title": "Geschillen en toepasselijk recht",
    "intro": [],
    "clauses": [
      {
        "nr": "19.1",
        "text": "Op alle overeenkomsten is Nederlands recht van toepassing."
      },
      {
        "nr": "19.2",
        "text": "Partijen proberen een geschil eerst samen op te lossen. Lukt dat niet, dan kunnen zij samen een onafhankelijke deskundige inschakelen."
      },
      {
        "nr": "19.3",
        "text": "Geschillen worden voorgelegd aan de bevoegde rechter in Den Haag. Een consument mag binnen een maand nadat DRO zich schriftelijk op deze bepaling heeft beroepen, kiezen voor de rechter die volgens de wet bevoegd is."
      }
    ]
  },
  {
    "nr": 20,
    "title": "Aanvullende afspraken voor zakelijke opdrachtgevers",
    "intro": [
      "Voor zakelijke opdrachtgevers geldt naast de artikelen hiervoor het volgende. Bij tegenstrijdigheid gaat dit artikel voor."
    ],
    "clauses": [
      {
        "nr": "20.1",
        "lead": "Betaling.",
        "text": "Verrekening en opschorting van betaling door opdrachtgever zijn uitgesloten. Bij te late betaling is de wettelijke handelsrente verschuldigd vanaf de vervaldatum, zonder herinnering."
      },
      {
        "nr": "20.2",
        "lead": "Planning.",
        "text": "Een opleverdatum is een streefdatum. DRO is alleen aansprakelijk voor vertraging als een boete schriftelijk in de offerte is afgesproken. Die boete is dan de enige vergoeding voor vertraging."
      },
      {
        "nr": "20.3",
        "lead": "Klachten.",
        "text": "Zichtbare gebreken worden uiterlijk bij de oplevering gemeld, andere gebreken binnen 14 dagen na ontdekking. Een vordering vervalt als die niet binnen 12 maanden na de oplevering schriftelijk is gemeld en niet binnen 24 maanden na de oplevering bij de rechter is ingesteld."
      },
      {
        "nr": "20.4",
        "lead": "Aansprakelijkheid.",
        "text": "De aansprakelijkheid van DRO is beperkt tot het bedrag van de factuur voor het deel van het werk waarop de schade betrekking heeft, en in elk geval tot wat de verzekering van DRO uitkeert."
      },
      {
        "nr": "20.5",
        "lead": "Annulering.",
        "text": "Annuleert opdrachtgever na akkoord, dan betaalt hij de gemaakte kosten, inclusief bestelde materialen en ingeplande onderaannemers, en daarnaast: meer dan 8 weken voor de start 15%, tussen 8 en 4 weken 20%, minder dan 4 weken 30% van de aanneemsom, en na de start het uitgevoerde werk plus 30% van de prijs van het resterende werk. Een lagere werkelijke schade is geen reden voor vermindering."
      },
      {
        "nr": "20.6",
        "lead": "Relatiebeding.",
        "text": "Opdrachtgever benadert tot 12 maanden na het einde van de opdracht geen medewerkers of onderaannemers van DRO om rechtstreeks voor hem te werken, zonder schriftelijke toestemming van DRO. Bij overtreding betaalt opdrachtgever een direct opeisbare boete van € 10.000 per overtreding, en € 500 per dag dat de overtreding voortduurt, tot maximaal € 50.000. DRO behoudt het recht op volledige schadevergoeding."
      },
      {
        "nr": "20.7",
        "lead": "Vergunningen en constructie.",
        "text": "Opdrachtgever is verantwoordelijk voor vergunningen, constructieberekeningen en stempelplannen, tenzij de offerte zegt dat DRO dit regelt. DRO is niet aansprakelijk voor schade door het ontbreken daarvan."
      }
    ]
  },
  {
    "nr": 21,
    "title": "Slotbepalingen",
    "intro": [],
    "clauses": [
      {
        "nr": "21.1",
        "text": "Deze voorwaarden gelden vanaf 1 januari 2027 en vervangen alle eerdere versies."
      },
      {
        "nr": "21.2",
        "text": "DRO mag deze voorwaarden wijzigen. Een nieuwe versie geldt voor offertes die na de datum van die versie worden uitgebracht."
      },
      {
        "nr": "21.3",
        "text": "Bij verschil tussen de Nederlandse tekst en een vertaling geldt de Nederlandse tekst."
      }
    ]
  }
];
