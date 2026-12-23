// De zes onzekerheden van een opdrachtgever bij een groot project, met per
// onderwerp wat DRO aantoonbaar doet. Bronnen:
// - BUSINESS (lib/seo/business.ts): betaling, verzekering, erkenningen, team.
// - Rolverdeling en klantbeloftes zoals door Therab bevestigd (oktober 2026):
//   planning en betaalschema bij akkoord, wekelijks vast meetmoment, Jarek
//   technisch verantwoordelijk. De 24-uursbelofte voor appvragen is bewust
//   geschrapt (22-11-2026): niet structureel aantoonbaar.
// - De gepubliceerde algemene voorwaarden (versie 2027, /algemene-voorwaarden,
//   lib/av2027.ts), die bij elke offerte worden meegestuurd: art. 5 (betaling per
//   fase), art. 6 (meerwerk alleen na schriftelijke opdracht met prijs), art. 7.1
//   (planning), art. 11 (oplevering, opleverpunten binnen 30 dagen), art. 12
//   (3 maanden onderhoudstermijn, langere garantie per onderdeel in de offerte),
//   art. 14 (aansprakelijkheid en verzekering).
// - Sanity "Geverifieerde claims": meerwerk, garantie, oplevering. Alleen als
//   die daar zijn bevestigd; anders staat er alleen wat al vaststaat.

import {BUSINESS} from "@/lib/seo/business";
import type {VerifiedClaims} from "@/lib/verifiedClaims";

export type AssuranceTopic = {
  key: "planning" | "communicatie" | "meerwerk" | "kwaliteit" | "betaling" | "oplevering";
  topic: string;
  question: string;
  answer: string;
  proof: string;
};

const credentialList = BUSINESS.credentials.map((c, i) => {
  const name = c.name.replace("-gecertificeerd", "").replace("-erkend", "");
  return i === 0 ? name : name.charAt(0).toLowerCase() === "e" ? name.charAt(0).toLowerCase() + name.slice(1) : name;
}).join(", ");

export function buildAssurances(claims: VerifiedClaims = {}): AssuranceTopic[] {
  return [
    {
      key: "planning",
      topic: "Planning",
      question: "Weet ik vooraf wanneer wat gebeurt?",
      answer: "Bij akkoord krijgt u een realistische planning per fase, op papier, voordat het werk begint. Verandert er iets, dan bespreken we dat in het wekelijkse meetmoment.",
      proof: "Opgesteld door projectleider Therab Raja, die ook de offerte maakt. Data zijn een inschatting, geen vaste termijn; bij de start leggen we de definitieve planning in werkdagen vast (algemene voorwaarden, artikel 7.1).",
    },
    {
      key: "communicatie",
      topic: "Communicatie",
      question: "Wie spreek ik, en hoe vaak?",
      answer: "Elke week één vast meetmoment voor uw vragen en de stand van zaken. Tussendoor kunt u ons appen of bellen; wat niet direct kan, bespreken we uiterlijk in het meetmoment.",
      proof: "Vaste rollen: Therab voor de algemene afstemming, Jarek voor techniek, Esra voor betalingen en kwaliteit.",
    },
    {
      key: "meerwerk",
      topic: "Meerwerk",
      question: "Komen er kosten bij die ik niet zag aankomen?",
      answer:
        claims.extraWork?.text ||
        "In de offerte staat precies wat in de prijs zit. Blijkt er tijdens het werk meer nodig, zoals een verborgen gebrek of een extra wens, dan hoort u dat vooraf, waar mogelijk met de prijs erbij.",
      proof: "Algemene voorwaarden, artikel 6: meerwerk voeren we alleen uit na uw schriftelijke opdracht, met de prijs en het effect op de planning erbij.",
    },
    {
      key: "kwaliteit",
      topic: "Bouwkwaliteit",
      question: "Wie voert het werk uit, en hoe is het gecontroleerd?",
      answer: claims.guarantee
        ? `Vaste vakteams onder één hoofd uitvoering. ${claims.guarantee.text.replace(/\.$/, "")}.`
        : "Vaste vakteams onder één hoofd uitvoering. Na oplevering geldt een onderhoudstermijn van 3 maanden: gebreken die dan blijken, herstellen wij kosteloos (algemene voorwaarden, artikel 12). Langere garantietermijnen per onderdeel staan in de offerte; op producten van leveranciers geldt de fabrieksgarantie. Uw wettelijke rechten als consument blijven daarnaast altijd gelden.",
      proof: `${credentialList}. DRO heeft een CAR-verzekering en een bedrijfsaansprakelijkheidsverzekering; wat in een concreet geval gedekt is, hangt af van de polis en artikel 14 van de algemene voorwaarden.`,
    },
    {
      key: "betaling",
      topic: "Betalingen",
      question: "Wanneer betaal ik wat?",
      answer: "Voor de start leggen we het betalingsschema vast in de offerte. Betalingen zijn gekoppeld aan de afgesproken projectfasen; een eventuele startbetaling of afwijkende afspraak staat daar vooraf schriftelijk in.",
      proof: "Algemene voorwaarden, artikel 5: betaling in termijnen per fase, volgens het schema in de offerte.",
    },
    {
      key: "oplevering",
      topic: "Oplevering",
      question: "Hoe weet ik dat alles echt af is?",
      answer:
        claims.delivery?.text ||
        "We lopen het werk samen met u na. Restpunten komen op een opleverlijst en worden daarna door ons hersteld.",
      proof: "Algemene voorwaarden, artikel 11: we leggen de oplevering vast in een opleveringsrapport en herstellen opleverpunten binnen 30 dagen, tenzij een leverancier langer nodig heeft.",
    },
  ];
}
