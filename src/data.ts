/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Advantage, Solution, Competency, CustomerSector, TeamMember } from './types';

export const ADVANTAGES: Advantage[] = [
  {
    id: 'individual',
    icon: 'Brain',
    title: 'Индивидуальный подход',
    description: 'Тщательный аудит и индивидуальное проектирование решений под комплексные и специфические задачи каждого заказчика.'
  },
  {
    id: 'pricing',
    icon: 'Percent',
    title: 'Гибкое ценообразование',
    description: 'Оптимальное соотношение цены и качества за счет прямых партнерских соглашений с ведущими мировыми технологическими вендорами.'
  },
  {
    id: 'team',
    icon: 'Users',
    title: 'Команда профессионалов',
    description: 'Сертифицированные инженеры и архитекторы с многолетним опытом реализации масштабных государственных и корпоративных проектов.'
  }
];

export const SOLUTIONS: Solution[] = [
  {
    id: 'cod',
    icon: 'Database',
    title: 'ЦОД (Центры обработки данных)',
    description: 'Проектирование, оснащение и модернизация серверных комнат «под ключ», включая системы гарантированного электроснабжения, кондиционирования и прецизионного охлаждения.',
    details: [
      'Архитектурное проектирование серверных зон по стандартам Tier II/III',
      'Промышленные ИБП и дизель-генераторные установки (ДГУ)',
      'Системы вентиляции и прецизионного кондиционирования с резервированием',
      'Системы автоматического газового пожаротушения и мониторинга микроклимата'
    ]
  },
  {
    id: 'shd',
    icon: 'HardDrive',
    title: 'СХД и Серверы',
    description: 'Масштабируемые системы хранения данных, вычислительные кластеры и высокопроизводительные серверные решения от ведущих мировых производителей.',
    details: [
      'Отказоустойчивые RAID-массивы и распределенные СХД (SAN, NAS)',
      'Многопроцессорные серверные платформы для высоконагруженных СУБД',
      'Системы резервного копирования и архивирования терабайтных массивов',
      'Аппаратная виртуализация и создание частных корпоративных облаков'
    ]
  },
  {
    id: 'networks',
    icon: 'Network',
    title: 'Сети',
    description: 'Корпоративные сети передачи данных (LAN/WLAN), оптические магистрали, коммутационное оборудование корпоративного класса с высоким уровнем доступности.',
    details: [
      'Проектирование и развертывание кампусных и беспроводных сетей (Wi-Fi 6/7)',
      'Оптимизация маршрутизации данных и внедрение политик QoS',
      'Корпоративная IP-телефония и видеоконференцсвязь высокой четкости',
      'Системы сетевого мониторинга и распределения нагрузок'
    ]
  },
  {
    id: 'security',
    icon: 'Shield',
    title: 'Безопасность',
    description: 'Комплексная защита ИТ-периметра, систем контроля доступа, шифрования трафика и защиты конфиденциальных данных в соответствии с регуляторными требованиями.',
    details: [
      'Межсетевые экраны следующего поколения (NGFW) и системы предотвращения вторжений',
      'Организация защищенных каналов связи VPN (ГОСТ/IPSec)',
      'Защита от DDoS-атак и фильтрация веб-трафика',
      'Системы предотвращения утечек данных (DLP) и управление событиями безопасности (SIEM)'
    ]
  },
  {
    id: 'sks',
    icon: 'Cable',
    title: 'СКС',
    description: 'Структурированные кабельные системы любой сложности. Профессиональный монтаж медных и волоконно-оптических линий связи с долгосрочной системной гарантией.',
    details: [
      'Монтаж кабельных трасс категорий 5e, 6, 6A, 7, 8 и оптических магистралей',
      'Организация коммутационных шкафов, кросс-панелей и кабельных органайзеров',
      'Маркировка, исполнительная документация и картирование кабельного хозяйства',
      'Сертификационное тестирование СКС приборами Fluke Networks'
    ]
  }
];

export const COMPETENCIES: Competency[] = [
  {
    id: 'infrastructure',
    icon: 'Cpu',
    title: 'ЦОД и Инфраструктура',
    items: [
      {
        title: 'Аудит и ТЭО',
        description: 'Профессиональный технический аудит существующей инфраструктуры и разработка детальных технико-экономических обоснований для модернизации.'
      },
      {
        title: 'Прецизионное охлаждение',
        description: 'Расчет тепловых нагрузок, проектирование и монтаж систем прецизионного кондиционирования с возможностью удаленного мониторинга.'
      },
      {
        title: 'Бесперебойное питание (ИБП)',
        description: 'Поставка, пусконаладка и сервисное обслуживание промышленных систем гарантированного энергоснабжения мощностью от десятков кВА.'
      }
    ]
  },
  {
    id: 'telecom',
    icon: 'Router',
    title: 'СКС и Телекоммуникации',
    items: [
      {
        title: 'Проектирование СКС',
        description: 'Разработка проектно-сметной документации (ПСД) в строгом соответствии с международными и государственными стандартами ISO/IEC и СНиП.'
      },
      {
        title: 'Оптические линии',
        description: 'Профессиональный монтаж, сварка и тестирование волоконно-оптических линий связи (ВОЛС) любой протяженности на промышленных объектах.'
      },
      {
        title: 'Сертификация сетей',
        description: 'Комплексное тестирование кабельных линий профессиональными анализаторами Fluke с предоставлением верифицированных отчетов и системной гарантии.'
      }
    ]
  }
];

export const CUSTOMERS: CustomerSector[] = [
  {
    id: 'banking',
    icon: 'landmark',
    title: 'Банковский сектор',
    description: 'Обеспечение высочайшей отказоустойчивости, резервирования данных критических систем и защиты периметра для крупнейших финансовых институтов.',
    cases: [
      {
        projectTitle: 'Модернизация резервного ЦОД ведущего банка',
        projectDesc: 'Комплексное переоснащение систем бесперебойного электропитания и прецизионного кондиционирования в резервном дата-центре.',
        results: [
          'Уровень надежности повышен до Tier III с дублированием всех систем 2N',
          'Установлены энергоэффективные ИБП суммарной мощностью 400 кВА',
          'Время автономной работы критических серверов увеличено до 4 часов'
        ]
      }
    ],
  },
  {
    id: 'mvd',
    icon: 'shield-alert',
    title: 'МВД РК',
    description: 'Внедрение отказоустойчивых коммуникационных сетей, защищенных центров обработки данных и систем оперативного реагирования.',
    cases: [
      {
        projectTitle: 'Создание ведомственной защищенной сети передачи данных',
        projectDesc: 'Проектирование и построение распределенной сети СКС и защищенных VPN-тоннелей для региональных департаментов.',
        results: [
          'Объединено более 45 территориальных подразделений в общую защищенную сеть',
          'Смонтировано и сертифицировано более 1,200 портов СКС категории 6',
          'Обеспечена бесперебойная связь 24/7 с нулевым показателем аварийных отключений'
        ]
      }
    ]
  },
  {
    id: 'government',
    icon: 'building-2',
    title: 'Госструктуры',
    description: 'Масштабная цифровая трансформация государственных архивов, баз данных, а также построение надежной сетевой инфраструктуры.',
    cases: [
      {
        projectTitle: 'Поставка и развертывание кластера хранения данных',
        projectDesc: 'Оснащение государственного ведомства высокопроизводительной СХД для долгосрочного хранения электронных реестров.',
        results: [
          'Внедрена масштабируемая СХД полезным объемом 1.2 Петабайта',
          'Реализована технология катастрофоустойчивого дублирования в реальном времени',
          'Скорость доступа к архивным записям выросла в 3.5 раза'
        ]
      }
    ]
  },
  {
    id: 'oilgas',
    icon: 'droplets',
    title: 'Нефтегазовый сектор',
    description: 'Организация сложных промышленных СКС сетей и удаленных беспроводных магистралей на удаленных месторождениях и стратегических объектах добычи.',
    cases: [
      {
        projectTitle: 'Инфраструктура связи на буровой станции',
        projectDesc: 'Развертывание промышленной кабельной сети СКС и защищенных беспроводных зон покрытия в условиях экстремальных температурных колебаний.',
        results: [
          'Кабельные трассы выполнены в специальном бронированном и хладостойком исполнении',
          'Стабильное Wi-Fi покрытие всей технологической площадки (свыше 15,000 кв. м)',
          'Организована интеграция полевого оборудования с центральным офисом'
        ]
      }
    ]
  },
  {
    id: 'telecom',
    icon: 'signal',
    title: 'Телеком операторы',
    description: 'Развертывание высокоскоростных волоконно-оптических магистралей связи и масштабируемых систем коммутации трафика.',
    cases: [
      {
        projectTitle: 'Оптимизация опорной сети городского масштаба',
        projectDesc: 'Сварка и монтаж волоконно-оптических линий связи (ВОЛС) высокой плотности для расширения емкости сети оператора.',
        results: [
          'Проложено и сварено свыше 25 км оптического кабеля высокой волоконности',
          'Проведен полный цикл рефлектометрического тестирования и паспортизации трасс',
          'Пропускная способность опорной сети увеличена до 100 Гбит/с'
        ]
      }
    ]
  }
];

export const TEAM: TeamMember[] = [
  {
    id: 'alexey',
    name: 'Алексей Смирнов',
    role: 'Технический директор',
    expertIn: 'Data Centers, UPS, Power Systems'
  },
  {
    id: 'marina',
    name: 'Марина Иванова',
    role: 'Руководитель проектов',
    expertIn: 'Networking, SCS, Operations'
  },
  {
    id: 'dauren',
    name: 'Даурен Касымов',
    role: 'Ведущий инженер ИБ',
    expertIn: 'Cyber Security, Firewalls, DLP, SIEM'
  },
  {
    id: 'elena',
    name: 'Елена Воронова',
    role: 'Менеджер по работе с гос. сектором',
    expertIn: 'Procurement, Compliance, Tenders'
  }
];

export const IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTcMzWx8bcLu0eQ2_T98iTxAQefKx-8pRBl6XKSCLjUA-BEt-wHmnGfAIh_hrrsIXrN3n21WDmycQssto3d15vebb_r20pOYTZPzzeV5xfTre9gHklpxjfzqJ_mQLRSWtqWlylYqfd44t4MEr29P4GpguFaMYY4GeHyk26sWKkNx1jXRFMLKsQZ6T1XDcG53eNSD4Cb0mt0GAI_COuwhx6MMlFjUJepOl1F4OKm6kKwyIVKARNHWtU9LTl_QaVcmWqZ4pKnEQIMQXz',
  hero: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2oIaDuP6wu5f_O0IOQFJetis10z6FUUZRjh1pRp_NmhhmmQ2XacC5A8DHDUjm2xOWq2RPMS7KjFx_ZS8sY_g3Ldx4PZcVNTreqsVAqRjl5Ilz6VEGQloAx3IbsgRIZPva1hdFwD51vPgVX68Sex-YjHL5uujuynocnef-ObtHa76TfiEsQNLt7OWJaPE9Z7MQGJS6QMRAXh65k6mFPARKugklVl4mibZ4eGbnIz3xQ2AiV0tSRTg4KkNjEkAlX8apdcWOLEgJNVfE',
  banking: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCskwabLOB8IgfY1S-ZLnb8zQgWWVcBlafm0esKXCEMSN9xN-bTz8JNunhQ4wWYV05FyUdoj1kCbSwxaTndVbUpjylWYLFBz6MiueDcAhb7jYy2LcZMRv4nI1WdschLsTO0PeOEvbZtWlFdjByZszK6USjqciymc2Tz9jgcLFaHSybbQsOftZRX1VFg-XZXe5pKyAs-mS1g2VH1uOKV9387k_ZyDfb0T77nbF6GVmtoo8AnTOg3qPijoWhMnwdlPy47Fp4c23EE6tzN',
  mvd: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDou8DJ1WV3DIzcIfzrmA_jewoxJFxIHyiVhD0Pw1awA-g8xQrJEsrlQ_VDArWVh1w7M3ixlWb9c1lK0S4i47JnfZAR7fHdA5iFh7Z1euGLvVq95_61jC1W9p-03uICNRH4lj5SPhMDfBneuLHyccU6zvG7SwrGWOtzW3D6mWTW42p4jlnAtpFRojdnm0NnWkyY7NZYX33to-NST-qO25OiXk1hSvBsBzFMvX0xyVVaWQIk7nO9etb-g064QUdx23ighre9qgmxMajX',
  government: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBG9GPXmkPTN0wAZZZvTe3EwJ12n98MKWTWSKj640TQG27fXAxZcuhp-G1E084H0Yv7GJMmdvld0m12Cm84TDvPOhBKoEwOqDWDNFrpYVcy36E5E65Gy-ZwKXOe0rxr6qAXejm3f-FrQX6TxH3Wt14AocCw3fEAE7HD9dCi4BePVSvnrO8FGoN5wdLIJcS71Kbrct6GUF5dl83rssoIgCztryHLNxzNGSAt3G9qlkr-gjUj1Vsyp6CPUPidlTTOxKtMU1hu2GFAfKJ4',
  oilgas: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrmUxiG8uT8uS5kCN_IF7K3GrmXzVS8Lgf5QTtKGE-AhcEi1I3VLbvh_k6Q52CrqE76AbsayLPZgd0aMlJ45O6IVHLdtsSQU72OKsmvO9Qvc2YF4fgVmCHpurP3XOGiIkoGe9dS2opFkTlkOZw_zEccp1zEaGI8tUIe2TFELW6csjdKXkP1OMPTx3J7vUXfczaGUnNcTji9nsAc7z2tdLM_X1TZrqSXnlc_zjquW6TksCzFdRsCrDxFS7hfkTQOpl2H5xdgT74l7V4',
  telecom: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDqc7tlezAz0wflvHwmGQKMqncHVnNnA51Q35kxZQ82pvQet3DZ71jCogFyqpQR3WdwHZnYmhM4AUhyP1oxzBCocht7MBm3tBN1ghBMhG0x6MrZx0JH78l3fBfkLpZLlUSIwsKAwqBaP3OLZ2RgIsguehAmFT1jezKgrH-sK6jmJ0M1Zel0ttZbmfo7p43kwoU4BQpZ1qUns9pWJLPpHFOdzMxiT4Xi8TV6uius6gIpuHRpsdL6Xey5iI-6VvGr9NTWa4x3p81FcX5-'
};
