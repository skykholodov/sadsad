import { ADVANTAGES, SOLUTIONS, COMPETENCIES, CUSTOMERS, TEAM } from '../data';

export const DATA_I18N: Record<string, any> = {
  RU: {
    ADVANTAGES,
    SOLUTIONS,
    COMPETENCIES,
    CUSTOMERS,
    TEAM
  },
  KZ: {
    ADVANTAGES: [
      { ...ADVANTAGES[0], title: 'Жеке көзқарас', description: 'Әрбір тапсырыс берушінің кешенді және спецификалық міндеттеріне мұқият аудит жүргізу және жеке шешімдерді жобалау.' },
      { ...ADVANTAGES[1], title: 'Икемді баға белгілеу', description: 'Жетекші әлемдік технологиялық вендорлармен тікелей серіктестік келісімдері арқасында баға мен сапаның оңтайлы қатынасы.' },
      { ...ADVANTAGES[2], title: 'Кәсіпқойлар командасы', description: 'Ауқымды мемлекеттік және корпоративтік жобаларды жүзеге асыруда көп жылдық тәжірибесі бар сертификатталған инженерлер мен сәулетшілер.' }
    ],
    SOLUTIONS: [
      { ...SOLUTIONS[0], title: 'ДӨО (Деректерді өңдеу орталықтары)', description: 'Кепілдендірілген электрмен жабдықтау, кондиционерлеу және дәл салқындату жүйелерін қоса алғанда, серверлік бөлмелерді жобалау, жабдықтау және «кілтке дайын» жаңғырту.', details: ['Tier II/III стандарттарына сәйкес серверлік аймақтарды архитектуралық жобалау', 'Өнеркәсіптік ҮҚК және дизель-генераторлық қондырғылар (ДГҚ)', 'Резервтеу мүмкіндігі бар желдету және дәл кондиционерлеу жүйелері', 'Газбен автоматты өрт сөндіру және микроклиматты бақылау жүйелері'] },
      { ...SOLUTIONS[1], title: 'ДСЖ және Серверлер', description: 'Жетекші әлемдік өндірушілердің масштабталатын деректерді сақтау жүйелері, есептеу кластерлері және өнімділігі жоғары серверлік шешімдер.', details: ['Ақауларға төзімді RAID-массивтер және таралған ДСЖ (SAN, NAS)', 'Жоғары жүктемелі ДҚБЖ-ға арналған көп процессорлы серверлік платформалар', 'Терабайттық массивтердің сақтық көшірмесін жасау және мұрағаттау жүйелері', 'Аппараттық виртуализация және жеке корпоративтік бұлттарды құру'] },
      { ...SOLUTIONS[2], title: 'Желілер', description: 'Корпоративтік деректерді беру желілері (LAN/WLAN), оптикалық магистральдар, қолжетімділігі жоғары корпоративтік деңгейдегі коммутациялық жабдық.', details: ['Кампустық және сымсыз желілерді жобалау және өрістету (Wi-Fi 6/7)', 'Деректерді бағыттауды оңтайландыру және QoS саясатын енгізу', 'Корпоративтік IP-телефония және жоғары ажыратымдылықтағы бейнеконференцбайланыс', 'Желілік бақылау және жүктемелерді бөлу жүйелері'] },
      { ...SOLUTIONS[3], title: 'Қауіпсіздік', description: 'Нормативтік талаптарға сәйкес АТ-периметрін, кіруді басқару жүйелерін, трафикті шифрлауды және құпия деректерді қорғауды кешенді қорғау.', details: ['Келесі буын желіаралық қалқандары (NGFW) және шабуылдардың алдын алу жүйелері', 'Қорғалған VPN байланыс арналарын ұйымдастыру (МЕМСТ/IPSec)', 'DDoS шабуылдарынан қорғау және веб-трафикті сүзу', 'Деректердің ағып кетуінің алдын алу (DLP) және қауіпсіздік оқиғаларын басқару (SIEM) жүйелері'] },
      { ...SOLUTIONS[4], title: 'ҚКЖ', description: 'Кез келген күрделіліктегі құрылымдық кабельдік жүйелер. Ұзақ мерзімді жүйелік кепілдікпен мыс және талшықты-оптикалық байланыс желілерін кәсіби монтаждау.', details: ['5e, 6, 6A, 7, 8 санатты кабельдік трассаларды және оптикалық магистральдарды монтаждау', 'Коммутациялық шкафтарды, кросс-панельдерді және кабельдік ұйымдастырушыларды ұйымдастыру', 'Кабельдік шаруашылықты таңбалау, атқарушылық құжаттама және картаға түсіру', 'Fluke Networks аспаптарымен СКЖ сертификаттық тестілеу'] }
    ],
    COMPETENCIES: [
      { ...COMPETENCIES[0], title: 'ДӨО және Инфрақұрылым', items: [
        {title:'Аудит және ТЭН', description:'Қолданыстағы инфрақұрылымға кәсіби техникалық аудит және жаңғырту үшін егжей-тегжейлі техника-экономикалық негіздемелерді әзірлеу.'},
        {title:'Дәл салқындату', description:'Жылу жүктемелерін есептеу, қашықтан бақылау мүмкіндігі бар дәл кондиционерлеу жүйелерін жобалау және монтаждау.'},
        {title:'Үздіксіз қуаттандыру (ҮҚК)', description:'Ондаған кВА қуаты бар кепілдендірілген энергиямен жабдықтаудың өнеркәсіптік жүйелерін жеткізу, іске қосу және сервистік қызмет көрсету.'},
      ]},
      { ...COMPETENCIES[1], title: 'ҚКЖ және Телекоммуникация', items: [
        {title:'СКЖ жобалау', description:'Халықаралық және мемлекеттік ISO/IEC стандарттарына және ҚНмЕ қатаң сәйкестікте жобалау-сметалық құжаттаманы (ЖСҚ) әзірлеу.'},
        {title:'Оптикалық желілер', description:'Өнеркәсіптік объектілерде кез келген ұзындықтағы талшықты-оптикалық байланыс желілерін (ТОБЖ) кәсіби монтаждау, дәнекерлеу және тестілеу.'},
        {title:'Желілерді сертификаттау', description:'Тексерілген есептер мен жүйелік кепілдік бере отырып, кәсіби Fluke анализаторларымен кабельдік желілерді кешенді тестілеу.'},
      ]}
    ],
    CUSTOMERS: [
      { ...CUSTOMERS[0], title: 'Банк секторы', description: 'Ірі қаржы институттары үшін маңызды жүйелердің аса жоғары ақауларға төзімділігін, деректерді резервтеуді және периметрді қорғауды қамтамасыз ету.', cases: [{ projectTitle: 'Жетекші банктің резервтік ДӨО жаңғырту', projectDesc: 'Резервтік деректер орталығында үздіксіз қуаттандыру және дәл кондиционерлеу жүйелерін кешенді қайта жарақтандыру.', results: ['Барлық 2N жүйелерін қайталаумен сенімділік деңгейі Tier III-ке дейін көтерілді', 'Жалпы қуаты 400 кВА энергия тиімді ҮҚК орнатылды', 'Критикалық серверлердің автономды жұмыс уақыты 4 сағатқа дейін ұзартылды'] }] },
      { ...CUSTOMERS[1], title: 'ҚР ІІМ', description: 'Ақауларға төзімді байланыс желілерін, қорғалған деректерді өңдеу орталықтарын және жедел әрекет ету жүйелерін енгізу.', cases: [{ projectTitle: 'Ведомстволық қорғалған деректер беру желісін құру', projectDesc: 'Аймақтық департаменттер үшін таралған СКЖ желісін және қорғалған VPN-туннельдерін жобалау және құру.', results: ['45-тен астам аумақтық бөлімшелер жалпы қорғалған желіге біріктірілді', '6-санатты 1200-ден астам СКЖ порттары монтаждалды және сертификатталды', 'Авариялық ажыратулардың нөлдік көрсеткішімен 24/7 үздіксіз байланыс қамтамасыз етілді'] }] },
      { ...CUSTOMERS[2], title: 'Мемлекеттік құрылымдар', description: 'Мемлекеттік мұрағаттарды, деректер базаларын ауқымды цифрлық трансформациялау, сондай-ақ сенімді желілік инфрақұрылым құру.', cases: [{ projectTitle: 'Деректерді сақтау кластерін жеткізу және өрістету', projectDesc: 'Мемлекеттік ведомствоны электрондық тізілімдерді ұзақ мерзімді сақтауға арналған өнімділігі жоғары ДСЖ-мен жабдықтау.', results: ['Пайдалы көлемі 1.2 Петабайт масштабталатын ДСЖ енгізілді', 'Нақты уақыт режимінде апатқа төзімді көшірмелеу технологиясы іске асырылды', 'Мұрағаттық жазбаларға қол жеткізу жылдамдығы 3,5 есе өсті'] }] },
      { ...CUSTOMERS[3], title: 'Мұнай-газ секторы', description: 'Шалғайдағы кен орындары мен стратегиялық өндіру объектілерінде күрделі өнеркәсіптік ҚКЖ желілерін және қашықтағы сымсыз магистральдарды ұйымдастыру.', cases: [{ projectTitle: 'Бұрғылау станциясындағы байланыс инфрақұрылымы', projectDesc: 'Төтенше температуралық ауытқулар жағдайында өнеркәсіптік СКЖ кабельдік желісін және қорғалған сымсыз қамту аймақтарын өрістету.', results: ['Кабельдік трассалар арнайы бронды және аязға төзімді орындауда жасалған', 'Бүкіл технологиялық алаңды тұрақты Wi-Fi-мен қамту (15 000 шаршы метрден астам)', 'Далалық жабдықты орталық кеңсемен біріктіру ұйымдастырылды'] }] },
      { ...CUSTOMERS[4], title: 'Телеком операторлары', description: 'Жоғары жылдамдықты талшықты-оптикалық байланыс магистральдарын және масштабталатын трафикті коммутациялау жүйелерін өрістету.', cases: [{ projectTitle: 'Қала ауқымындағы тірек желіні оңтайландыру', projectDesc: 'Оператор желісінің сыйымдылығын кеңейту үшін жоғары тығыздықтағы талшықты-оптикалық байланыс желілерін (ТОБЖ) дәнекерлеу және монтаждау.', results: ['25 км-ден астам жоғары талшықты оптикалық кабель төселді және дәнекерленді', 'Трассаларды рефлектометриялық тестілеу және төлқұжаттау толық циклі жүргізілді', 'Тірек желісінің өткізу қабілеті 100 Гбит/с дейін артты'] }] }
    ],
    TEAM: [
      { ...TEAM[0], role: 'Техникалық директор' },
      { ...TEAM[1], role: 'Жоба жетекшісі' },
      { ...TEAM[2], role: 'Жетекші АҚ инженері' },
      { ...TEAM[3], role: 'Мемлекеттік сектормен жұмыс бойынша менеджер' }
    ]
  },
  EN: {
    ADVANTAGES: [
      { ...ADVANTAGES[0], title: 'Individual approach', description: 'Thorough audit and individual design of solutions for complex and specific tasks of each customer.' },
      { ...ADVANTAGES[1], title: 'Flexible pricing', description: 'Optimal price-quality ratio due to direct partnership agreements with leading global technological vendors.' },
      { ...ADVANTAGES[2], title: 'Team of professionals', description: 'Certified engineers and architects with many years of experience in implementing large-scale government and corporate projects.' }
    ],
    SOLUTIONS: [
      { ...SOLUTIONS[0], title: 'DPC (Data Processing Centers)', description: 'Design, equipment and modernization of server rooms "turnkey", including guaranteed power supply, air conditioning and precision cooling systems.', details: ['Architectural design of server zones according to Tier II/III standards', 'Industrial UPS and diesel generator sets (DGS)', 'Ventilation and precision air conditioning systems with redundancy', 'Automatic gas fire extinguishing and microclimate monitoring systems'] },
      { ...SOLUTIONS[1], title: 'Storage and Servers', description: 'Scalable data storage systems, computing clusters and high-performance server solutions from leading global manufacturers.', details: ['Fault-tolerant RAID arrays and distributed storage systems (SAN, NAS)', 'Multiprocessor server platforms for high-load DBMS', 'Backup and archiving systems for terabyte arrays', 'Hardware virtualization and private corporate clouds creation'] },
      { ...SOLUTIONS[2], title: 'Networks', description: 'Corporate data networks (LAN/WLAN), optical backbones, enterprise-class switching equipment with high availability.', details: ['Design and deployment of campus and wireless networks (Wi-Fi 6/7)', 'Data routing optimization and QoS policies implementation', 'High-definition corporate IP telephony and video conferencing', 'Network monitoring and load balancing systems'] },
      { ...SOLUTIONS[3], title: 'Security', description: 'Comprehensive protection of the IT perimeter, access control systems, traffic encryption and sensitive data protection in accordance with regulatory requirements.', details: ['Next-generation firewalls (NGFW) and intrusion prevention systems', 'Organization of secure VPN communication channels (GOST/IPSec)', 'DDoS attack protection and web traffic filtering', 'Data loss prevention (DLP) and security information and event management (SIEM) systems'] },
      { ...SOLUTIONS[4], title: 'SCS', description: 'Structured cabling systems of any complexity. Professional installation of copper and fiber-optic communication lines with a long-term system warranty.', details: ['Installation of cable routes of categories 5e, 6, 6A, 7, 8 and optical backbones', 'Organization of patch panels, cross-panels and cable organizers', 'Labeling, as-built documentation and mapping of cabling', 'Certification testing of SCS using Fluke Networks equipment'] }
    ],
    COMPETENCIES: [
      { ...COMPETENCIES[0], title: 'DPC and Infrastructure', items: [
        {title:'Audit and Feasibility Study', description:'Professional technical audit of existing infrastructure and development of detailed feasibility studies for modernization.'},
        {title:'Precision cooling', description:'Calculation of heat loads, design and installation of precision air conditioning systems with remote monitoring capabilities.'},
        {title:'Uninterruptible power supply (UPS)', description:'Supply, commissioning and maintenance of industrial guaranteed power systems with a capacity of tens of kVA.'},
      ]},
      { ...COMPETENCIES[1], title: 'SCS and Telecommunications', items: [
        {title:'SCS Design', description:'Development of design and estimate documentation in strict compliance with international and state ISO/IEC and SNiP standards.'},
        {title:'Optical lines', description:'Professional installation, splicing and testing of fiber-optic communication lines (FOCL) of any length at industrial facilities.'},
        {title:'Network certification', description:'Comprehensive testing of cable lines with professional Fluke analyzers with verified reports and a system warranty.'},
      ]}
    ],
    CUSTOMERS: [
      { ...CUSTOMERS[0], title: 'Banking sector', description: 'Ensuring the highest fault tolerance, backing up critical system data and perimeter protection for major financial institutions.', cases: [{ projectTitle: 'Modernization of a leading bank\'s backup data center', projectDesc: 'Comprehensive re-equipment of uninterruptible power supply and precision air conditioning systems in the backup data center.', results: ['Reliability level increased to Tier III with duplication of all 2N systems', 'Energy-efficient UPS with a total capacity of 400 kVA installed', 'Autonomous operation time of critical servers increased to 4 hours'] }] },
      { ...CUSTOMERS[1], title: 'Ministry of Internal Affairs', description: 'Implementation of fault-tolerant communication networks, secure data processing centers and rapid response systems.', cases: [{ projectTitle: 'Creation of a departmental secure data transmission network', projectDesc: 'Design and construction of a distributed SCS network and secure VPN tunnels for regional departments.', results: ['More than 45 territorial divisions combined into a common secure network', 'Over 1,200 Category 6 SCS ports installed and certified', 'Uninterrupted 24/7 communication ensured with zero emergency shutdown rate'] }] },
      { ...CUSTOMERS[2], title: 'Government structures', description: 'Large-scale digital transformation of state archives, databases, as well as building a reliable network infrastructure.', cases: [{ projectTitle: 'Supply and deployment of a data storage cluster', projectDesc: 'Equipping a government agency with a high-performance storage system for long-term storage of electronic registries.', results: ['Scalable storage system with a useful volume of 1.2 Petabytes implemented', 'Disaster-tolerant real-time duplication technology implemented', 'Access speed to archival records increased by 3.5 times'] }] },
      { ...CUSTOMERS[3], title: 'Oil and gas sector', description: 'Organization of complex industrial SCS networks and remote wireless backbones at remote fields and strategic production sites.', cases: [{ projectTitle: 'Communication infrastructure at a drilling station', projectDesc: 'Deployment of an industrial SCS cable network and secure wireless coverage areas in extreme temperature fluctuations.', results: ['Cable routes made in a special armored and frost-resistant design', 'Stable Wi-Fi coverage of the entire technological site (over 15,000 sq. m)', 'Integration of field equipment with the central office organized'] }] },
      { ...CUSTOMERS[4], title: 'Telecom operators', description: 'Deployment of high-speed fiber-optic communication lines and scalable traffic switching systems.', cases: [{ projectTitle: 'Optimization of the city-scale backbone network', projectDesc: 'Splicing and installation of high-density fiber-optic communication lines (FOCL) to expand the capacity of the operator\'s network.', results: ['Over 25 km of high-fiber optical cable laid and spliced', 'Full cycle of reflectometric testing and certification of routes performed', 'Backbone network throughput increased to 100 Gbps'] }] }
    ],
    TEAM: [
      { ...TEAM[0], role: 'Technical Director' },
      { ...TEAM[1], role: 'Project Manager' },
      { ...TEAM[2], role: 'Lead IS Engineer' },
      { ...TEAM[3], role: 'Public Sector Manager' }
    ]
  }
};
