// Text appears on both the site and the printable CV. Dates use YYYY-MM or YYYY-MM-DD, depending on the available precision.
export const contact = {
  name: 'Dipesh Pradhan', email: 'dipesh.pradhan@outlook.com',
  github: 'https://github.com/Dipsy88', linkedin: 'https://www.linkedin.com/in/dipeshpradhan/',
  scholar: 'https://scholar.google.com/citations?user=MTJKnF0AAAAJ&hl=en',
  researchgate: 'https://www.researchgate.net/profile/Dipesh-Pradhan',
  orcid: 'https://orcid.org/0000-0002-1549-4555',
  defence: 'https://www.simula.no/about/news/dipesh-pradhan-successfully-defended-his-phd',
  thesis: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=MTJKnF0AAAAJ&citation_for_view=MTJKnF0AAAAJ:3fE2CSJIrl8C',
  microsoft: 'https://learn.microsoft.com/en-us/users/dipeshpradhan-9615/',
  url: 'https://dipsy88.github.io/cv/'
};
export const updated = '2026-12-30';
export function profile(lang) {
  const t = (en, nb) => lang === 'nb' ? nb : en;
  const title = t('Tech Lead & Software Architect','Tech lead og løsningsarkitekt');
  const intro = t(
    'I’m a lead developer and architect at Gren Utvikling with 15 years of experience in software engineering. I’ve built tax services in Java and React for Skatteetaten and led the move from SVN to Git for over 300 applications and components at Tietoevry.',
    'Jeg er ledende utvikler og arkitekt i Gren Utvikling og har 15 års erfaring med programvareutvikling. I Skatteetaten utviklet jeg tjenester for skatteoppgjøret i Java og React. I Tietoevry ledet jeg flyttingen av over 300 applikasjoner og komponenter fra SVN til Git.'
  );
  const location = t('Oslo region, Norway','Oslo-området, Norge');
  const projects = [
    {
      id:'statnett', client:'Statnett', icon:'UtilityPole', color:'blue', from:'2027-01', to:null,
      project:t('Consultant from Gren Utvikling','Konsulent fra Gren Utvikling'), role:'Tech lead',
      brief:t('My assignment as tech lead at Statnett starts in January 2027. Gren Utvikling is my employer.', 'Oppdraget som tech lead hos Statnett starter i januar 2027. Jeg er ansatt i Gren Utvikling.'),
      points:[], stack:[]
    },
    {
      id:'skatteoppgjor',client:'Skatteetaten',icon:'Landmark',color:'red',from:'2025-05',to:'2026-12',
      project:t('Skatteoppgjør · Tax settlement','Skatteoppgjør'),role:t('Full-stack developer','Fullstackutvikler'),via:'Gren Utvikling',
      brief:t('I worked on the Java services behind the annual tax settlement for individuals and businesses. I also built features for the public service that handles withholding tax on dividends.', 'Jeg jobbet med Java-tjenestene bak det årlige skatteoppgjøret for personer og næringsdrivende. Jeg utviklet også funksjonalitet i publikumsløsningen for kildeskatt på aksjeutbytte.'),
      points:[
        t('Implemented changes across the React interface and Java backend, including accessibility improvements.', 'Utviklet funksjonalitet i både React og Java, med vekt på universell utforming.'),
        t('Followed changes from design and code review through testing, troubleshooting and release to production.', 'Fulgte endringer fra løsningsdesign og kodegjennomgang til testing, feilretting og produksjonssetting.')
      ],stack:['Java','React','TypeScript','OpenShift','Jenkins','Splunk','Prometheus']
    },
    {
      id:'genai-cv',client:'Accenture',icon:'Sparkles',color:'purple',from:'2025-04',to:'2025-04',
      project:'GenAI-CV',role:t('Frontend developer','Frontendutvikler'),via:'Gren Utvikling',
      brief:t('I built the interface for an internal tool that uses generative AI to compare consultant CVs with project requirements.', 'Jeg utviklet brukergrensesnittet til et internt verktøy som bruker generativ KI til å vurdere konsulent-CV-er opp mot prosjektkrav.'),
      points:[t('Turned Figma designs into reusable, accessible React components and worked with backend developers to integrate the APIs.','Omsatte skisser i Figma til gjenbrukbare React-komponenter med vekt på universell utforming. Sammen med backendutviklerne koblet jeg dem til API-ene.')],
      stack:['React','Next.js','TypeScript','Figma','GitHub']
    },
    {
      id:'lyse',client:'Lyse Tele',icon:'Network',color:'green',from:'2024-08',to:'2025-02',
      project:t('Infrastructure modernization','Digitalisering av infrastruktur'),role:t('Solution architect','Løsningsarkitekt'),via:'Gren Utvikling',
      brief:t('I mapped data flows, integrations and dependencies across more than 80 infrastructure systems. The assessment helped identify which systems to modernize first.', 'Jeg kartla dataflyt, integrasjoner og avhengigheter mellom over 80 infrastruktursystemer. Kartleggingen ga grunnlag for å prioritere hvilke systemer som burde moderniseres først.'),
      points:[t('Interviewed system owners across regions and assessed security, operating costs, performance and governance.', 'Intervjuet systemeiere på tvers av regioner og vurderte sikkerhet, driftskostnader, ytelse og styring.'),
        t('Presented risks at system, regional and divisional level and proposed improvements to integrations and API security.', 'Synliggjorde risiko på system-, region- og divisjonsnivå og foreslo forbedringer av integrasjoner og API-sikkerhet.')],
      stack:[t('Architecture','Arkitektur'),t('Data integration','Dataintegrasjon'),t('Risk analysis','Risikoanalyse'),'Miro']
    },
    {
      id:'ddf',client:'Skatteetaten',icon:'Database',color:'red',from:'2023-11',to:'2024-06',
      project:'Datadrevet Fremtid',role:t('Full-stack developer','Fullstackutvikler'),via:'Gren Utvikling',
      brief:t('I developed data ingestion components that connected source systems to the Norwegian Tax Administration’s analytics platform.', 'Jeg utviklet Datainn-komponenter som overførte data fra ulike kildesystemer til Skatteetatens analyseplattform.'),
      points:[t('Built and tested Java and Kotlin integrations using Spring Boot, Kafka and Aurora PostgreSQL.', 'Utviklet og testet integrasjoner i Java og Kotlin med Spring Boot, Kafka og Aurora PostgreSQL.'),
        t('Led the technical handover, walking other teams through a complete data flow so they could reuse the components.', 'Ledet kompetanseoverføringen og viste andre team hele dataflyten slik at de kunne gjenbruke komponentene.')],
      stack:['Kotlin','Java','Spring Boot','Kafka','PostgreSQL','React','Kubernetes','Jenkins','Playwright','Azure','Grafana']
    },
    {
      id:'nav',client:'NAV',icon:'UsersRound',color:'red',from:'2021-09',to:'2023-09',
      project:t('Digital power of attorney','Digitale fullmakter'),role:t('Senior full-stack developer','Senior fullstackutvikler'),via:'Sopra Steria',
      brief:t('I helped build the service on nav.no where people authorize someone to act on their behalf, and the internal application caseworkers use to manage those authorizations.', 'Jeg var med på å utvikle løsningen for å gi fullmakt på nav.no og det interne verktøyet saksbehandlerne bruker til å administrere fullmakter.'),
      points:[t('Worked on accessible React interfaces, authorization rules and Java and Kotlin services that exchange data with other agencies.', 'Jobbet med universell utforming i React, tilgangsstyring og tjenester i Java og Kotlin for datautveksling med andre etater.'),
        t('Helped migrate applications to Google Cloud using Kubernetes and automated deployments with GitHub Actions.', 'Bidro til flyttingen til Google Cloud med Kubernetes og automatisert utrulling via GitHub Actions.')],
      stack:['React','TypeScript','Java','Kotlin','Spring Boot','Kafka','PostgreSQL','GraphQL','Google Cloud','Kubernetes','GitHub Actions']
    },
    {
      id:'tietoevry',client:'Tietoevry',icon:'Building2',color:'purple',from:'2019-08',to:'2021-07',
      project:t('Loan processing','Lånebehandling'),role:t('Tech lead & technical architect','Tech lead og teknisk arkitekt'),
      brief:t('I led the migration of over 300 applications and components from SVN to Git in a department building loan software for more than 35 banks in Norway and Finland.', 'Jeg ledet flyttingen av over 300 applikasjoner og komponenter fra SVN til Git i en avdeling som utviklet låneløsninger for over 35 banker i Norge og Finland.'),
      points:[t('Set up a shared Jenkins pipeline, introduced Kubernetes and built a Go tool for monitoring code quality and logs.', 'Etablerte en felles leveranseløype i Jenkins, innførte Kubernetes og laget et verktøy i Go for å følge opp kodekvalitet og logger.'),
        t('Mentored developers and started two forums where developers and architects could review design decisions and share reusable solutions.', 'Veiledet utviklere og startet et fagforum og et arkitekturforum for å diskutere designvalg og dele løsninger.')],
      stack:['Java','Spring Boot','React','Go','Oracle','Kubernetes','Jenkins','SonarQube','GraphQL']
    },
    {
      id:'melodic',client:'Simula Research Laboratory',icon:'Cloud',color:'blue',from:'2018-09',to:'2019-11',
      project:'MELODIC · Horizon 2020',role:t('Research engineer & architect','Forskningsingeniør og arkitekt'),
      brief:t('I designed services to move data between cloud providers and tested how data placement affected application performance and cost.', 'Jeg utviklet tjenester som flyttet data mellom skyleverandører, og undersøkte hvordan plassering av data påvirket ytelse og kostnader.'),
      points:[t('Implemented data lifecycle services in Spring Boot and evaluated cloud workloads using machine learning. This work led to two papers.', 'Utviklet tjenester for livssyklusstyring av data i Spring Boot og brukte maskinlæring til å evaluere skytjenester. Arbeidet resulterte i to artikler.')],
      stack:['Java','Spring Boot','Python','AWS','Azure','Google Cloud','Alluxio','Docker']
    },
    {
      id:'certus',client:'Simula Research Laboratory',icon:'Microscope',color:'purple',from:'2015-01',to:'2018-08',
      project:'Certus · Cisco Systems Norway',role:t('PhD researcher','Forsker og stipendiat'),
      brief:t('I studied which tests to run first when a team has more test cases than time. I evaluated the methods on Cisco’s video conferencing systems.', 'Jeg undersøkte hvilke tester som bør kjøres først når tiden ikke strekker til. Jeg evaluerte metodene på Ciscos videokonferansesystemer.'),
      points:[t('Developed and evaluated search algorithms for selecting and prioritizing test cases. I published seven papers during the project.','Utviklet og evaluerte søkealgoritmer for å velge og prioritere testtilfeller. Jeg publiserte sju artikler i prosjektet.')],
      stack:['Java','Python','R','PostgreSQL','Machine learning']
    }
  ];
  const jobs=[
    ['Gren Utvikling','2023-10',null,t('Lead developer & architect','Ledende utvikler og arkitekt'),t('Consulting in public administration, telecoms and energy. My work spans software architecture, hands-on development and technical leadership.', 'Konsulentoppdrag i offentlig sektor, telekom og energi. Jeg jobber med arkitektur, utvikling og teknisk ledelse.'),'Braces'],
    ['Sopra Steria','2021-08','2023-09',t('Senior engineer','Senioringeniør'),t('Developed services for NAV. I also served on the department’s technical committee and presented ways to monitor and troubleshoot applications.', 'Utviklet tjenester for NAV. Jeg deltok også i avdelingens fagkomité og holdt foredrag om overvåking og feilsøking.'),'Layers'],
    ['Tietoevry','2019-08','2021-07','Tech lead',t('Worked in a department of over 25 developers building loan and credit applications for the Nordic banking market.', 'Jobbet i en avdeling med over 25 utviklere som laget låne- og kredittløsninger for nordiske banker.'),'Building2'],
    ['Simula Research Laboratory','2015-01','2019-07',t('Research engineer & PhD fellow','Forskningsingeniør og stipendiat'),t('Worked on Certus and MELODIC. Returned for a 20% appointment from September to November 2019.', 'Jobbet i Certus og MELODIC. Kom tilbake i 20 % stilling fra september til november 2019.'),'Microscope'],
    ['Enoro','2011-04','2013-08',t('QA engineer','Testingeniør'),t('Automated regression tests and customer installations for energy software in Finland. Also worked part-time (50%) from January to December 2014.', 'Automatiserte regresjonstester og kundeinstallasjoner for energiprogramvare i Finland. Jobbet også i 50 % stilling fra januar til desember 2014.'),'FileCheck2'],
    ['MountDigit Technology','2010-06','2010-08',t('Web development intern','Praktikant i webutvikling'),t('Developed and tested dynamic websites in Kathmandu using PHP, JavaScript and MySQL.', 'Utviklet og testet dynamiske nettsteder i Katmandu med PHP, JavaScript og MySQL.'),'CodeXml']
  ];
  const expertise=[
    ['Braces',t('Full-stack engineering','Fullstackutvikling'),['Java','Kotlin','Spring Boot','React','TypeScript','Next.js','Go']],
    ['Network',t('Architecture & data','Arkitektur og data'),['Kafka','PostgreSQL','GraphQL','REST','OpenAPI','Oracle','Redis']],
    ['CloudCog',t('Cloud & delivery','Sky og leveranser'),['Kubernetes','Docker','Azure','Google Cloud','AWS','GitHub Actions','Jenkins']],
    ['UsersRound',t('Technical leadership','Teknisk ledelse'),[t('Mentoring','Veiledning'),t('Architecture reviews','Arkitekturgjennomgang'),t('Knowledge sharing','Kunnskapsdeling'),t('Code review','Kodegjennomgang')]],
    ['FileCheck2',t('Quality & accessibility','Kvalitet og tilgjengelighet'),['JUnit','Mockito','Playwright','WCAG','Grafana','Prometheus','Splunk']],
    ['Microscope',t('Research & AI','Forskning og KI'),['Python','R',t('Machine learning','Maskinlæring'),t('Test optimization','Testoptimalisering'),t('Evolutionary algorithms','Evolusjonære algoritmer')]]
  ];
  const uio=t('University of Oslo','Universitetet i Oslo');
  const education=[
    [t('PhD in Informatics','Doktorgrad i informatikk'),uio,t('2015–2018 · Defended April 2019','2015–2018 · Disputas april 2019')],
    [t('MSc in Informatics','Master i informatikk'),uio,'2013–2015'],
    [t('BEng in Information Technology','Bachelor i ingeniørfag, informasjonsteknologi'),'Helsinki Metropolia University of Applied Sciences','2008–2011']
  ];
  const languages=t('Norwegian, English, Nepali and Hindi','Norsk, engelsk, nepalsk og hindi');
  const research=t('When there isn’t time to run every software test, which ones should run first? In my doctoral work at Simula, I used evolutionary algorithms to explore that question with Cisco Systems Norway.', 'Når det ikke er tid til å kjøre alle testene, hvilke bør vi kjøre først? I doktorgradsarbeidet mitt ved Simula brukte jeg evolusjonære algoritmer til å undersøke dette sammen med Cisco Systems Norway.');
  const papers=[
    [2021,t('CBGA-ES+ · Optimizing software tests with genetic algorithms','CBGA-ES+ · Testoptimalisering med genetiske algoritmer'),'IEEE Transactions on Software Engineering','10.1109/TSE.2018.2882176'],
    [2019,t('Dynamic test prioritization with rule mining','Dynamisk prioritering av tester med regelutvinning'),'Journal of Systems and Software','10.1016/j.jss.2019.03.064'],
    [2019,t('Grouping data centers for distributed cloud deployments','Gruppering av datasentre i distribuerte skyløsninger'),'WAINA · Springer','10.1007/978-3-030-15035-8_101'],
    [2019,t('Adapting tests for untested configurations','Tilpasning av tester til uprøvde konfigurasjoner'),'Information and Software Technology','10.1016/j.infsof.2019.03.007'],
    [2016,t('Selecting software tests within a time budget','Valg av tester når tiden er begrenset'),'GECCO · ACM','10.1145/2908812.2908850']
  ];
  // Microsoft Learn lists the four role-based expiry dates in local time.
  // Link to the public record, never the account dashboard or sharing parameters.
  const learn=id=>contact.microsoft+'credentials/'+id;
  const certs=[
    ['Microsoft','Azure Solutions Architect Expert','AZ-305','2023-11-26','2027-11-27',learn('8d288360de956c2a')],
    ['Microsoft','DevOps Engineer Expert','AZ-400','2022-07-31','2027-11-14',learn('305eb0c54955bd14')],
    ['Microsoft','Azure Developer Associate','AZ-204','2021-09-15','2027-09-16',learn('826f3dd4724b41e7')],
    ['Microsoft','Azure Administrator Associate','AZ-104','2023-11-13','2027-11-14',learn('6881dd7c2417d2e6')],
    ['Microsoft','Azure Data Fundamentals','DP-900','2021-04-03',null,learn('dbbe788d5c675d9f')],
    ['Microsoft','Azure AI Fundamentals','AI-900','2021-02-06',null,learn('8f8fb14b42db1541')],
    ['Microsoft','Azure Fundamentals','AZ-900','2021-01-30',null,learn('712bb9d31662b4f2')],
    ['Oracle','Oracle Cloud Infrastructure 2025 Certified Architect Associate','OCI','2025-04','2027-04'],
    ['Oracle','Oracle Cloud Infrastructure Foundations Associate','OCI','2025-03'],
    ['ISTQB','Certified Tester Foundation Level','CTFL','2013-02']
  ];
  const courses=[
    ['Microsoft · Coursera','Azure Data Engineering (DP-203)','2023'],['Google · Coursera','Google Project Management Certificate','2023'],
    ['Microsoft','Azure Databricks for Data Engineering','2023'],['Google Cloud Training','Professional Cloud Architect','2023'],
    ['Sopra Steria','Arkitektskolen','2022'],['IBM','Big Data Foundations, Applied Data Science with Python, Hadoop Foundations','2018'],
    ['MIT Professional Education','Data Science: Data to Insights','2016'],['DAAD','Network Security and Forensics','2012']
  ];
  return {lang,contact,updated,title,intro,location,projects,jobs,expertise,education,languages,research,papers,certs,courses};
}
