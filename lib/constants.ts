import type { Service, Review, Project, FAQItem, WorkStep, Stat, WhyItem } from '@/types'

export const COMPANY = {
  name:         'Bekklusbedrijf Renovatie',
  owner:        'Bekhzod Suhrobovich Mardonkulov',
  kvk:          '42078937',
  phone:        '0686092694',
  phoneDisplay: '06 86 09 26 94',
  email:        'bekklusbedrijfbadkamers@gmail.com',
  location:     'Schiedam',
  whatsapp:     '31686092694',
  founded:      2018,
} as const

export const SERVICE_AREAS: string[] = [
  'Schiedam', 'Rotterdam', 'Den Haag', 'Delft',
  'Vlaardingen', 'Maassluis', 'Spijkenisse',
  'Barendrecht', 'Capelle aan den IJssel',
  'en overige regio Zuid-Holland',
]

export const STATS: Stat[] = [
  { value: 6,   label: 'Jaar ervaring',      suffix: '+' },
  { value: 150, label: 'Projecten voltooid', suffix: '+' },
  { value: 120, label: 'Tevreden klanten',   suffix: '+' },
  { value: 9,   label: 'Steden werkgebied',  suffix: '' },
]

export const SERVICES: Service[] = [
  {
    id: '1', slug: 'badkamerrenovatie',
    title: 'Complete Badkamerrenovaties',
    shortDescription: 'Van ontwerp tot oplevering: wij transformeren uw badkamer naar een luxe ruimte.',
    description: 'Wij verzorgen complete badkamerrenovaties van A tot Z. Van het ontwerp en het slopen van de oude badkamer tot de installatie van sanitair, tegelwerk, stucwerk en de afwerking. U ontvangt een volledig nieuwe, luxe badkamer die voldoet aan uw wensen en budget.',
    icon: 'Bath',
    image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80',
    features: ['Ontwerp op maat', 'Sloopwerkzaamheden', 'Tegelwerk', 'Sanitairinstallatie', 'Afwerking & oplevering'],
  },
  {
    id: '2', slug: 'stukadoorswerk',
    title: 'Stukadoorswerk',
    shortDescription: 'Perfecte muren en plafonds met professioneel stucwerk van hoge kwaliteit.',
    description: 'Ons team van ervaren stukadoors zorgt voor gladde, perfecte muren en plafonds. Of het nu gaat om reparaties, nieuw stucwerk of decoratieve afwerkingen, wij leveren altijd een strak en professioneel resultaat dat jarenlang mooi blijft.',
    icon: 'Paintbrush',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    features: ['Glad stucwerk', 'Sierpleister', 'Plafondstucwerk', 'Reparaties', 'Egaliseren'],
  },
  {
    id: '3', slug: 'tegelwerk',
    title: 'Tegelwerk',
    shortDescription: 'Vakkundige tegelzetting voor vloeren en wanden in iedere ruimte.',
    description: 'Wij plaatsen tegels met millimeternauwkeurigheid. Of u nu kiest voor keramische tegels, porseleinen tegels of natuursteen, onze tegelzetters zorgen altijd voor een perfect eindresultaat dat tientallen jaren meegaat.',
    icon: 'LayoutGrid',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    features: ['Vloertegels', 'Wandtegels', 'Mozaïek', 'Natuursteen', 'Voegwerk'],
  },
  {
    id: '4', slug: 'loodgieterswerk',
    title: 'Loodgieterswerk',
    shortDescription: 'Professionele loodgieterswerkzaamheden voor alle waterinstallaties.',
    description: 'Van het aanleggen van nieuwe waterleidingen tot het repareren van lekkages, onze gecertificeerde loodgieters lossen alle sanitaire problemen vakkundig op. Snel, betrouwbaar en altijd netjes afgewerkt.',
    icon: 'Wrench',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80',
    features: ['Leidingwerk', 'Lekkagereparatie', 'Waterinstallaties', 'CV-aansluitingen', 'Dakgoten'],
  },
  {
    id: '5', slug: 'sanitair-installatie',
    title: 'Installatie van Sanitair',
    shortDescription: 'Complete installatie van douche, bad, toilet en wastafel.',
    description: 'Wij installeren alle sanitaire voorzieningen professioneel en volgens de geldende normen. Van een eenvoudige wastafel tot een complete inloopdouche of vrijstaand bad — wij zorgen voor een perfecte installatie die aan alle eisen voldoet.',
    icon: 'Droplets',
    image: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=800&q=80',
    features: ['Douche installatie', 'Badinstallatie', 'Toiletinstallatie', 'Wastafelmontage', 'Kranen & accessoires'],
  },
  {
    id: '6', slug: 'vloeren-afwerken',
    title: 'Afwerken van Vloeren',
    shortDescription: 'Vloerleggen en afwerken voor een perfecte basis in iedere ruimte.',
    description: 'Een goede vloer is de basis van elke mooie ruimte. Wij leggen en egaliseren vloeren van alle soorten materialen, van tegelvloeren tot gietvloeren. Altijd met oog voor detail en een strakke afwerking.',
    icon: 'Layers',
    image: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=800&q=80',
    features: ['Tegelvloeren', 'Gietvloeren', 'Egaliseren', 'Dekvloeren', 'Vloerverwarming'],
  },
  {
    id: '7', slug: 'wanden-afwerken',
    title: 'Afwerken van Wanden',
    shortDescription: 'Wandafwerking die uw interieur compleet maakt met stijl.',
    description: 'Van stucwerk en schilderwerk tot wandbekleding en tegelwerk — wij verzorgen alle wandafwerkingen vakkundig en netjes. Het resultaat is altijd een strakke, mooie wand die aansluit bij uw interieur en wensen.',
    icon: 'PaintBucket',
    image: 'https://images.unsplash.com/photo-1503455637927-730bce583c0a?w=800&q=80',
    features: ['Stucwerk', 'Schilderwerk', 'Wandbekleding', 'Scheidingswanden', 'Wandtegels'],
  },
  {
    id: '8', slug: 'woningrenovaties',
    title: 'Woningrenovaties',
    shortDescription: 'Complete woningrenovaties van begin tot einde, volledig op maat.',
    description: 'Bekklusbedrijf Renovatie verzorgt complete woningrenovaties. Wij ontzorgen u volledig: van het eerste ontwerp tot de uiteindelijke oplevering. Uw woning wordt gerenoveerd met gebruik van hoogwaardige materialen en vakkundige ambachtslieden.',
    icon: 'Home',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
    features: ['Complete renovatie', 'Interieurontwerp', 'Coördinatie', 'Hoogwaardige materialen', 'Garantie'],
  },
  {
    id: '9', slug: 'binnenverbouwingen',
    title: 'Binnenverbouwingen',
    shortDescription: 'Professionele verbouwingen voor meer ruimte en comfort in uw woning.',
    description: 'Wilt u meer ruimte creëren door een muur te verwijderen, of wilt u een kamer opdelen? Onze vaklieden verzorgen binnenverbouwingen veilig en vakkundig, met respect voor de constructie van uw woning.',
    icon: 'Building2',
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80',
    features: ['Muren verwijderen', 'Kamers verdelen', 'Draagconstructies', 'Aanbouw', 'Interne aanpassingen'],
  },
  {
    id: '10', slug: 'burgerlijke-utiliteitsbouw',
    title: 'Burgerlijke en Utiliteitsbouw',
    shortDescription: 'Bouwwerkzaamheden voor zowel woningen als commerciële panden.',
    description: 'Naast renovaties verzorgen wij ook werkzaamheden in de burgerlijke en utiliteitsbouw. Van kantoorinrichtingen tot commerciële ruimtes — wij leveren kwaliteitswerk voor alle typen gebouwen en projecten in Zuid-Holland.',
    icon: 'HardHat',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
    features: ['Kantoorinrichting', 'Commerciële ruimtes', 'Scholen', 'Zorginstellingen', 'Utiliteitsgebouwen'],
  },
]

export const REVIEWS: Review[] = [
  { id: '1', name: 'Fatima Al-Hassan', location: 'Rotterdam',             rating: 5, text: 'Onze badkamer is compleet getransformeerd! Het team van Bekklusbedrijf heeft uitstekend werk geleverd. Netjes, punctueel en het eindresultaat overtrof onze verwachtingen. Absoluut een aanrader!', service: 'Badkamerrenovatie', date: 'Oktober 2024' },
  { id: '2', name: 'Jan van der Berg',  location: 'Schiedam',             rating: 5, text: 'Professioneel bedrijf dat doet wat het belooft. De stucwerkzaamheden in onze woonkamer zijn prachtig uitgevoerd. Goede communicatie vooraf en tijdens het werk. Zeer tevreden!', service: 'Stukadoorswerk', date: 'September 2024' },
  { id: '3', name: 'Maria de Vries',    location: 'Delft',                rating: 5, text: 'We hadden een complete woningrenovatie laten uitvoeren. Alles is perfect verlopen. Het team is betrouwbaar, werkt netjes en de prijs was heel redelijk. Een absolute aanrader!', service: 'Woningrenovatie', date: 'Augustus 2024' },
  { id: '4', name: 'Ahmed Khatib',      location: 'Den Haag',             rating: 5, text: 'Het tegelwerk in onze keuken en badkamer is fantastisch geworden. Heel precies werk, mooie afwerking en altijd vriendelijk. De offerte was snel en de prijs klopte exact.', service: 'Tegelwerk', date: 'Juli 2024' },
  { id: '5', name: 'Sandra Jansen',     location: 'Vlaardingen',          rating: 5, text: 'Bekklusbedrijf heeft onze lekkage snel opgelost en meteen het sanitair vervangen. Snel gereageerd, vriendelijk personeel en nette afwerking. Top service!', service: 'Loodgieterswerk', date: 'Juni 2024' },
  { id: '6', name: 'Peter Smits',       location: 'Capelle aan den IJssel', rating: 5, text: 'Onze badkamer is in slechts 2 weken volledig gerenoveerd. Van sloop tot oplevering: alles perfect geregeld. De badkamer ziet er prachtig uit en alles werkt vlekkeloos.', service: 'Badkamerrenovatie', date: 'Mei 2024' },
]

export const PROJECTS: Project[] = [
  { id: '1', title: 'Luxe Badkamer Rotterdam',         category: 'Badkamer',  image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=700&q=80', description: 'Complete badkamerrenovatie met inloopdouche en vrijstaand bad',       location: 'Rotterdam'              },
  { id: '2', title: 'Moderne Badkamer Schiedam',        category: 'Badkamer',  image: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=700&q=80', description: 'Strakke badkamer met regendouche en dubbele wastafel',              location: 'Schiedam'               },
  { id: '3', title: 'Keukenrenovatie Den Haag',         category: 'Keuken',    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=700&q=80', description: 'Complete keukenrenovatie met eiland en nieuwe apparatuur',          location: 'Den Haag'               },
  { id: '4', title: 'Stucwerk Woonkamer Delft',         category: 'Stucwerk',  image: 'https://images.unsplash.com/photo-1503455637927-730bce583c0a?w=700&q=80', description: 'Volledig stucwerk van woonkamer en hal in nieuw appartement',       location: 'Delft'                  },
  { id: '5', title: 'Tegelwerk Badkamer Vlaardingen',   category: 'Tegelwerk', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80', description: 'Groot formaat tegels in badkamer en gastentoilet',                  location: 'Vlaardingen'            },
  { id: '6', title: 'Woningrenovatie Capelle',          category: 'Renovatie', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=700&q=80', description: 'Volledige renovatie: badkamer, keuken en woonkamer',                 location: 'Capelle aan den IJssel' },
  { id: '7', title: 'Badkamer Spijkenisse',             category: 'Badkamer',  image: 'https://images.unsplash.com/photo-1620626011761-996317702519?w=700&q=80', description: 'Klassieke badkamer met bad en aparte douche',                      location: 'Spijkenisse'            },
  { id: '8', title: 'Vloertegels Maassluis',            category: 'Tegelwerk', image: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=700&q=80', description: 'Grote vloertegels in woonkamer en open keuken',                    location: 'Maassluis'              },
  { id: '9', title: 'Verbouwing Barendrecht',           category: 'Renovatie', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=700&q=80', description: 'Binnenverbouwing met nieuwe indeling begane grond',                 location: 'Barendrecht'            },
]

export const FAQ_ITEMS: FAQItem[] = [
  { id: '1', question: 'Hoe lang duurt een complete badkamerrenovatie?',   answer: 'Een gemiddelde badkamerrenovatie duurt 1 tot 2 weken, afhankelijk van de grootte en complexiteit. Bij een volledige renovatie inclusief tegelwerk, sanitair en stucwerk plannen wij normaal 8–12 werkdagen in. Wij informeren u vooraf over de exacte planning.' },
  { id: '2', question: 'Werken jullie in heel Zuid-Holland?',              answer: 'Ja, wij werken door heel Zuid-Holland. Onze thuisbasis is Schiedam, maar wij voeren werkzaamheden uit in Rotterdam, Den Haag, Delft, Vlaardingen, Maassluis, Spijkenisse, Barendrecht, Capelle aan den IJssel en de overige regio\'s in Zuid-Holland.' },
  { id: '3', question: 'Is een offerte gratis en vrijblijvend?',           answer: 'Ja, wij maken altijd een gratis en vrijblijvende offerte. Na contact nemen wij een kijkje bij u thuis om de situatie goed in te kunnen schatten. Vervolgens ontvangt u binnen 2–3 werkdagen een gedetailleerde, transparante offerte. U bent nergens aan gebonden.' },
  { id: '4', question: 'Welke materialen gebruiken jullie?',               answer: 'Wij werken uitsluitend met hoogwaardige en duurzame materialen van A-merken. Denk aan tegels van Ceramica, sanitair van Grohe of Hansgrohe en stucmaterialen van professionele kwaliteit. Wij adviseren u graag over de beste keuzes passend bij uw budget en smaak.' },
  { id: '5', question: 'Geven jullie garantie op het werk?',               answer: 'Ja, wij geven garantie op al onze werkzaamheden. Op installatiewerk geldt 2 jaar garantie en op constructief werk 5 jaar. Naast onze eigen garantie gelden ook de fabrieksgaranties op de gebruikte materialen en sanitair.' },
  { id: '6', question: 'Wat als er tijdens de renovatie iets misgaat?',    answer: 'Wij zijn volledig verzekerd voor aansprakelijkheid. In het geval van onvoorziene omstandigheden of schade handelen wij dit direct en professioneel af. Uw belangen staan bij ons altijd centraal en wij lossen problemen snel en transparant op.' },
  { id: '7', question: 'Kunnen jullie ook kleine klussen uitvoeren?',      answer: 'Ja, wij voeren ook kleinere klussen uit zoals het repareren van lekkages, het vervangen van enkele tegels of het installeren van een nieuw toilet. Neem contact op voor een passende offerte, ook voor kleinere werkzaamheden.' },
]

export const WORK_STEPS: WorkStep[] = [
  { step: 1, title: 'Contact opnemen', description: 'Bel ons, stuur een e-mail of vul het contactformulier in. Wij reageren altijd snel op uw vraag.' },
  { step: 2, title: 'Gratis offerte',  description: 'Wij komen bij u langs voor een gratis inspectie en stellen een gedetailleerde, transparante offerte op.' },
  { step: 3, title: 'Planning',        description: 'Na akkoord plannen wij de werkzaamheden op een moment dat voor u het beste uitkomt.' },
  { step: 4, title: 'Uitvoering',      description: 'Ons vakkundige team voert het werk netjes en professioneel uit — altijd op tijd en op budget.' },
  { step: 5, title: 'Oplevering',      description: 'Wij leveren het werk op en controleren alles samen met u. Uw tevredenheid is ons ultieme doel.' },
]

export const WHY_ITEMS: WhyItem[] = [
  { icon: 'Award',       title: 'Vakmanschap',      description: 'Jarenlange ervaring in renovatie en afbouw' },
  { icon: 'ShieldCheck', title: 'Betrouwbaar',       description: 'Afspraken nakomen en transparant communiceren' },
  { icon: 'Tag',         title: 'Scherpe prijzen',   description: 'Eerlijke prijzen zonder verborgen kosten' },
  { icon: 'Star',        title: 'Hoge kwaliteit',    description: 'Alleen de beste materialen en technieken' },
  { icon: 'Zap',         title: 'Snelle service',    description: 'Snel reageren en efficiënt werken' },
  { icon: 'Gift',        title: 'Gratis offerte',    description: 'Vrijblijvende inspectie en offerte aan huis' },
  { icon: 'Sparkles',    title: 'Netjes gewerkt',    description: 'Dagelijks opruimen en uw woning beschermen' },
  { icon: 'Lightbulb',   title: 'Oplossingsgericht', description: 'Altijd een passende oplossing voor elke situatie' },
]
