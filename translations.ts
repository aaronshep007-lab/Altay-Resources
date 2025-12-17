import { PageContent } from "./types";

export type Language = 'EN' | 'RU' | 'KZ';

export const translations = {
  EN: {
    nav: {
      corporate: "Corporate",
      operations: "Operations",
      products: "Products",
      logistics: "Logistics",
      sustainability: "Sustainability",
      investors: "Investors",
      media: "Media",
      contact: "Contact",
      partner: "Partner With Us",
      lang: "LANG",
      // Submenus
      corp_about: "About Us",
      corp_history: "History & Milestones",
      corp_leadership: "Leadership Team",
      corp_gov: "Corporate Governance",
      corp_ethics: "Code of Conduct",
      corp_careers: "Careers",
      op_refining: "Refining Complex",
      op_modern: "Modernization",
      op_tech: "Technology & Licensing",
      op_lab: "Quality Control Lab",
      op_digital: "Digital Transformation",
      prod_cat: "Product Catalog",
      prod_diesel: "Diesel EN590",
      prod_jet: "Jet A-1",
      prod_gas: "Gasoline",
      prod_lpg: "LPG",
      prod_fueloil: "Fuel Oil",
      prod_bitumen: "Bitumen",
      prod_sulfur: "Granulated Sulfur",
      log_net: "Logistics Network",
      log_rail: "Rail Infrastructure",
      log_marine: "Marine Terminals",
      log_incoterms: "Delivery Terms",
      sus_hse: "HSE Policy",
      sus_env: "Environmental Reports",
      sus_social: "Social Investments",
      sus_carbon: "Carbon Strategy",
      inv_fin: "Financial Reports",
      inv_share: "Shareholder Center",
      inv_gov: "Disclosure",
      med_news: "Company News",
      med_press: "Press Releases",
      med_gallery: "Media Gallery"
    },
    footer: {
      tagline: "Leading the future of energy in Central Asia through advanced refining, sustainable practices, and strategic global partnerships. We are committed to powering the world responsibly.",
      quickLinks: "Quick Links",
      headquarters: "Headquarters",
      certifications: "Certifications",
      downloadBrochure: "Download Corporate Brochure",
      rights: "ALTAY RESOURCES, TOO. All Rights Reserved.",
      privacy: "Privacy Policy",
      terms: "Terms of Use",
      sitemap: "Sitemap",
      address_loc: "Industrial Zone 4, Building 22\nAtyrau Region, Kazakhstan"
    },
    home: {
      hero: {
        eyebrow: "Advanced Petroleum Refining",
        title: "ENERGY FOR \nTOMORROW.",
        subtitle: "Refining Kazakhstan's future through industrial excellence, strategic logistics, and an unwavering commitment to international quality standards. We bridge the gap between crude resources and global energy needs.",
        cta_products: "Explore Our Products",
        cta_investors: "Investor Relations"
      },
      stats: {
        capacity: { val: "4.5M", label: "Tons/Year Capacity" },
        tax: { val: "#1", label: "Regional Taxpayer" },
        safety: { val: "99.8%", label: "Safety Compliance" },
        standard: { val: "Euro-5", label: "Standard Products" }
      },
      partners_title: "Strategic Partners",
      mission: {
        label: "Our Mission",
        title: "Powering Industry with Integrity",
        p1: "ALTAY RESOURCES, TOO is a cornerstone of the Central Asian energy sector. We operate one of the region's most modernized refining complexes, transforming crude resources into high-value energy products including Diesel EN590, Jet Fuel, and High-Octane Gasoline. Our facility is a marvel of modern engineering, designed to maximize yield while minimizing environmental impact.",
        p2: "Our operations are driven by a commitment to operational efficiency, environmental stewardship, and the reliable supply of energy to global markets. We believe in building long-term relationships with our partners, grounded in trust, transparency, and mutual success. From the extraction site to the final delivery, every step is monitored for quality.",
        cta: "READ CORPORATE PROFILE",
        img_overlay_title: "30+ Years",
        img_overlay_desc: "Of operational excellence in the Kazakh oil and gas sector."
      },
      products: {
        title: "Core Refined Products",
        diesel: { title: "Diesel EN590", desc: "10 PPM Ultra-Low Sulphur Diesel for international export markets." },
        jet: { title: "Jet A-1 Fuel", desc: "Aviation turbine fuel meeting international ASTM D1655 standards." },
        gasoline: { title: "Premium Gasoline", desc: "High octane rating (95/98) unleaded gasoline for domestic and export use." },
        view_specs: "View Specs"
      },
      cta_section: {
        title: "Partnership Opportunities",
        text: "We are currently accepting inquiries from direct buyers and authorized distributors for the 2024-2025 fiscal year. Our allocation strategy prioritizes long-term contracts with partners who demonstrate financial stability and logistical capability. Contact our Logistics & Sales department for allocation availability.",
        btn: "Contact Sales Dept"
      }
    },
    about: {
      header: {
        title: "Corporate Profile",
        subtitle: "HISTORY • MISSION • LEADERSHIP"
      },
      main: {
        legacy_title: "A Legacy of Industrial Strength",
        p1: "Founded in 1995, ALTAY RESOURCES, TOO has evolved from a regional processing unit into one of Kazakhstan's premier oil refining and petrochemical complexes. Located strategically in the Atyrau region, the heart of the Caspian oil basin, our facility bridges the gap between raw natural resources and the global demand for high-quality energy products. We are a key node in the trans-continental energy infrastructure.",
        p2: "Over the past three decades, we have invested over $1.2B in modernization projects, upgrading our hydrocracking and catalytic reforming units to ensure all output meets the rigorous Euro-5 and international ASTM standards. Our continuous improvement philosophy means we are constantly adopting new technologies to improve efficiency and reduce our carbon footprint.",
        mission_title: "Our Mission",
        mission_text: "To refine energy responsibly, fueling economic growth while adhering to the highest standards of safety and environmental stewardship. We aim to be the benchmark for refining excellence in the CIS region.",
        vision_title: "Our Vision",
        vision_text: "To be the preferred partner in the Central Asian energy market, recognized for reliability, quality, and sustainable innovation. We envision a future where energy production and environmental care go hand in hand.",
        values_title: "Corporate Values",
        val1: { title: "Safety First", desc: "We operate with a zero-harm philosophy. The safety of our workforce and community is non-negotiable." },
        val2: { title: "Integrity", desc: "We conduct business with transparency, honoring contracts and regulatory requirements without exception." },
        val3: { title: "Quality", desc: "We do not compromise on product specifications. Every drop is tested and certified." }
      },
      sidebar: {
        key_figures: "Key Figures",
        employees: "Employees",
        capacity: "Tons Annual Refining Capacity",
        markets: "International Export Markets",
        leadership: "Leadership",
        leadership_text: "Our executive board is comprised of industry veterans with extensive experience in chemical engineering, international law, and logistics. Their collective expertise guides our strategic direction.",
        view_board: "View Board of Directors"
      }
    },
    operations: {
      header: {
        title: "Operations & Technology",
        subtitle: "State-of-the-art refining capabilities meeting global standards."
      },
      refining: {
        title: "Deep Conversion Refining",
        text: "Our complex utilizes advanced hydrocracking and catalytic reforming technologies to achieve a refining depth of over 92%. This efficiency allows us to maximize the yield of light petroleum products from heavy crude feedstock.",
        stats: { depth: "Refining Depth", standard: "Standard", monitor: "Monitoring" }
      },
      specs: {
        title: "Product Specifications",
        download: "Download Full Spec Sheet (PDF)",
        diesel: {
            name: "Diesel EN590",
            tag: "Export Grade",
            rows: [
                {k: "Density @ 15°C", v: "0.820-0.845 kg/l"},
                {k: "Sulphur Content", v: "max 10 ppm"},
                {k: "Flash Point", v: "> 55°C"},
                {k: "Cetane Number", v: "min 51.0"}
            ]
        },
        jet: {
            name: "Jet A-1 Fuel",
            tag: "Aviation Grade",
            rows: [
                {k: "Acidity", v: "max 0.10 mg KOH/g"},
                {k: "Sulphur Content", v: "max 0.30%"},
                {k: "Flash Point", v: "min 38°C"},
                {k: "Freezing Point", v: "max -47°C"}
            ]
        }
      },
      logistics: {
        title: "Global Logistics Network",
        text: "We operate an integrated supply chain that spans rail, pipeline, and marine transport. Our strategic location offers direct access to European and Asian markets via the Caspian Sea and the Russian rail network.",
        rail: { title: "Rail Transport", desc: "Private rolling stock of 2,000+ tank cars." },
        port: { title: "Marine Terminals", desc: "Direct access to Aktau and Atyrau ports." },
        map_btn: "View Interactive Logistics Map"
      }
    },
    sustainability: {
      header: {
        title: "Sustainability & CSR",
        subtitle: "Committed to a cleaner, safer future."
      },
      intro: "At Altay Resources, we recognize that our license to operate is grounded in our responsibility to the environment and the communities we serve. We are actively investing in green technologies to reduce emissions and improve energy efficiency.",
      pillars: {
        safety: { title: "Occupational Safety", desc: "Implementing the 'Life Saving Rules' program across all units." },
        env: { title: "Environmental Stewardship", desc: "Reducing greenhouse gas intensity by 15% by 2030." },
        social: { title: "Community Investment", desc: "Supporting local education, healthcare, and infrastructure projects." }
      },
      compliance: {
        title: "Regulatory Compliance",
        subtitle: "We meet or exceed all national and international environmental standards."
      }
    },
    investors: {
      header: { title: "Investor Relations" },
      chart: {
        title: "Production & Revenue Growth",
        output: "Production Output (M Tons)",
        revenue: "Revenue (Bn USD)",
        footnote: "Data represents fiscal year performance. 2024 projections pending final audit."
      },
      case: {
        title: "Investment Case",
        p1: "Altay Resources represents a stable, high-yield investment in the critical energy infrastructure of Central Asia. With zero long-term debt and consistent positive cash flow, we are positioned for sustainable growth.",
        p2: "Our strategic modernization program has completed its major capex phase, transitioning the company into a period of maximizing free cash flow and shareholder returns."
      },
      docs: {
        title: "Financial Documents",
        r1: "FY2023 Annual Report",
        r2: "Q4 2023 Financial Results",
        r3: "Corporate Governance Report"
      },
      contact: {
        title: "IR Contact",
        text: "For shareholder inquiries and analyst briefings, please contact our IR department."
      }
    },
    pages: {
      "history": {
        title: "Our History & Milestones",
        subtitle: "A timeline of growth and modernization.",
        sections: [
          { heading: "1995: Foundation", content: "Altay Resources was established during the formative years of independent Kazakhstan's energy sector. Initially a small condensate processing unit, we laid the groundwork for what would become a major industrial hub." },
          { heading: "2005: First Modernization", content: "We completed our first major capital overhaul, installing atmospheric distillation units that increased capacity to 1.5 million tons per year." },
          { heading: "2015: Euro-5 Standard", content: "A landmark year where we launched our catalytic cracking complex, enabling the production of high-octane gasoline and low-sulfur diesel that meets strict European environmental standards." },
          { heading: "2023: Petrochemical Expansion", content: "The beginning of Phase 4, marking our entry into the petrochemical market with the construction of a polypropylene production line." }
        ]
      },
      "leadership": {
        title: "Leadership Team",
        subtitle: "Guided by experience and vision.",
        sections: [
          { heading: "Executive Board", content: "Our management team brings together over 150 years of combined experience in the oil and gas sector. We are led by experts who understand the nuances of global energy markets and the technical complexities of refining. \n\nCEO: Mr. Azamat Nurgaliyev\nCTO: Mr. Viktor Petrov\nCFO: Ms. Aigerim Sadykova" },
          { heading: "Management Philosophy", content: "We believe in a decentralized management approach that empowers unit directors to make critical operational decisions, ensuring agility and responsiveness to market conditions." }
        ]
      },
      "governance": {
        title: "Corporate Governance",
        subtitle: "Transparency, Accountability, and Fairness.",
        sections: [
          { heading: "Structure", content: "Altay Resources adheres to a two-tier board structure consisting of the Management Board and the Board of Directors. This ensures a clear separation of operational management and strategic oversight." },
          { heading: "Committees", content: "Key committees include the Audit Committee, the Nomination and Remuneration Committee, and the Strategy and Sustainable Development Committee. Each committee is chaired by an Independent Director to ensure impartial decision-making." },
          { heading: "Compliance", content: "We fully comply with the laws of the Republic of Kazakhstan and international best practices, including the UK Corporate Governance Code where applicable to our international partnerships." }
        ]
      },
      "ethics": {
        title: "Code of Conduct & Ethics",
        subtitle: "Operating with unyielding integrity.",
        sections: [
          { heading: "Anti-Corruption", content: "We maintain a zero-tolerance policy towards bribery and corruption. All employees, contractors, and partners are required to sign and adhere to our Anti-Corruption Policy." },
          { heading: "Fair Competition", content: "We are committed to fair and open competition. We do not engage in price-fixing, bid-rigging, or any other anti-competitive practices." },
          { heading: "Whistleblowing", content: "We have established a confidential hotline available 24/7 for employees and stakeholders to report any unethical behavior without fear of retaliation." }
        ]
      },
      "careers": {
        title: "Careers at Altay Resources",
        subtitle: "Join the team powering the future.",
        sections: [
          { heading: "Why Work With Us?", content: "We offer more than just a job; we offer a career in a high-tech industry. Our employees enjoy competitive salaries, comprehensive health insurance, and opportunities for continuous professional development." },
          { heading: "Current Openings", content: "1. Senior Chemical Engineer (Hydrocracking Unit)\n2. Logistics Coordinator (Rail Operations)\n3. HSE Specialist\n\nPlease submit your CV to hr@atayresources.com." },
          { heading: "Graduate Program", content: "Our 'Future Energy Leaders' program recruits top graduates from technical universities in Kazakhstan and abroad for a 2-year rotational program across different business units." }
        ]
      },
      "modernization": {
        title: "Modernization Program",
        subtitle: "Investing in efficiency and yield.",
        sections: [
          { heading: "Phase 3 Completion", content: "The recently completed Phase 3 modernization involved the construction of a new Isomerization unit and the upgrade of our Vacuum Gas Oil (VGO) hydrotreater. This has allowed us to increase the production of high-octane gasoline by 35%." },
          { heading: "Current Projects", content: "We are currently implementing a comprehensive digital twin of the refinery. This project aims to optimize process parameters in real-time, reducing energy consumption by an estimated 8% annually." }
        ]
      },
      "technology": {
        title: "Technology & Licensing",
        subtitle: "Partnering with global technology leaders.",
        sections: [
          { heading: "Licensors", content: "We utilize licensed process technologies from world-renowned leaders including UOP (Honeywell), Axens, and Haldor Topsoe. This ensures our processes are safe, efficient, and capable of producing fuels that meet the strictest international specifications." },
          { heading: "R&D", content: "Our internal R&D department collaborates with the Kazakh-British Technical University to develop proprietary catalysts and additives designed specifically for the unique properties of Caspian crude oil." }
        ]
      },
      "quality": {
        title: "Quality Control Lab",
        subtitle: "Precision in every drop.",
        sections: [
          { heading: "ISO 17025 Accreditation", content: "Our central laboratory is fully accredited under ISO/IEC 17025. We perform over 1,500 tests daily, analyzing feedstock, intermediate streams, and final products." },
          { heading: "Equipment", content: "The lab is equipped with state-of-the-art gas chromatographs, mass spectrometers, and automatic distillation analyzers from manufacturers such as Agilent and Shimadzu." }
        ]
      },
      "digital": {
        title: "Digital Transformation",
        subtitle: "Industry 4.0 in action.",
        sections: [
          { heading: "Smart Refinery", content: "We are deploying Industrial Internet of Things (IIoT) sensors across 5,000 critical assets. These sensors feed data into our predictive maintenance system, significantly reducing unplanned downtime." },
          { heading: "Data Analytics", content: "Our centralized control center uses advanced analytics to balance mass and energy flows across the complex, optimizing margins in real-time based on market pricing." }
        ]
      },
      "lpg": {
        title: "Liquefied Petroleum Gas (LPG)",
        subtitle: "Clean energy for domestic and industrial use.",
        sections: [
          { heading: "Product Overview", content: "Our LPG is a mixture of propane and butane, produced during the refining process. It is a clean-burning fuel widely used for heating, cooking, and as an automotive fuel. We adhere to GOST 20448-90 standards." },
          { heading: "Applications", content: "Primary uses include residential heating, petrochemical feedstock, and automotive fuel (Autogas). We supply both bulk rail tank cars and bottled distribution centers." }
        ]
      },
      "bitumen": {
        title: "Road Bitumen",
        subtitle: "Building the infrastructure of tomorrow.",
        sections: [
          { heading: "Quality & Durability", content: "We produce viscous road bitumen grades BND 60/90 and 70/100. Our bitumen is characterized by high adhesion properties and resistance to temperature fluctuations, making it ideal for the extreme continental climate of Central Asia." },
          { heading: "Supply Chain", content: "We supply major road construction projects across Kazakhstan and neighboring Uzbekistan. Our heated loading terminals ensure rapid dispatch." }
        ]
      },
      "sulfur": {
        title: "Granulated Sulfur",
        subtitle: "High-purity byproduct for agriculture and industry.",
        sections: [
          { heading: "Production", content: "Sulfur is recovered from our hydrotreating units using the Claus process. We produce high-purity (99.9%) granulated sulfur, which is safer to transport and handle than molten sulfur." },
          { heading: "Markets", content: "Our sulfur is primarily exported to fertilizer manufacturers in China and North Africa, where it is used to produce sulfuric acid and phosphate fertilizers." }
        ]
      },
      "rail": {
        title: "Rail Infrastructure",
        subtitle: "The backbone of our logistics.",
        sections: [
          { heading: "Terminal Capabilities", content: "Altay Resources owns a private railway junction connecting to the national KTZ network. Our loading racks can simultaneously service 60 rail tank cars, with a daily throughput capacity of 12,000 tons." },
          { heading: "Fleet Management", content: "We operate a leased fleet of over 2,000 modern rail tank cars, ensuring we can deliver product to borders (DAP) or ports (FOB) without reliance on third-party availability." }
        ]
      },
      "marine": {
        title: "Marine Terminals",
        subtitle: "Gateway to global markets.",
        sections: [
          { heading: "Caspian Access", content: "We maintain strategic transshipment agreements with the ports of Aktau and Atyrau. This allows us to load tankers up to 12,000 DWT for transport across the Caspian Sea to Baku and Makhachkala." },
          { heading: "Export Routes", content: "From Baku, our products can access the Black Sea via rail or the BTC pipeline, opening up markets in the Mediterranean and Europe." }
        ]
      },
      "incoterms": {
        title: "Delivery Terms & Incoterms",
        subtitle: "Flexible shipping solutions.",
        sections: [
          { heading: "Standard Terms", content: "We generally offer products on the following terms:\n- FCA (Free Carrier) - Atyrau Refinery\n- DAP (Delivered at Place) - Border crossing points (Dostyk, Saryagash, etc.)\n- FOB (Free on Board) - Aktau Port" },
          { heading: "Payment", content: "For new international clients, we typically require an Irrevocable Documentary Letter of Credit (DLC) from a top-50 bank." }
        ]
      },
      "hse": {
        title: "HSE Policy",
        subtitle: "Health, Safety, and Environment.",
        sections: [
          { heading: "Zero Harm Commitment", content: "We believe that all accidents are preventable. Our 'Goal Zero' strategy focuses on identifying risks before they become incidents. Every employee has the authority to stop work if they perceive a safety threat." },
          { heading: "Environmental Standards", content: "We strictly monitor air quality, water discharge, and soil integrity. Our automated monitoring systems provide real-time data to regional environmental agencies." }
        ]
      },
      "social": {
        title: "Social Investments",
        subtitle: "Supporting our communities.",
        sections: [
          { heading: "Education", content: "We sponsor scholarships for local students pursuing engineering degrees and fund STEM programs in Atyrau high schools." },
          { heading: "Healthcare", content: "Altay Resources recently funded the renovation of the regional cardiology center and donated advanced diagnostic equipment." },
          { heading: "Local Content", content: "We prioritize local procurement, with 78% of our goods and services sourced from Kazakhstani companies." }
        ]
      },
      "carbon": {
        title: "Carbon Strategy",
        subtitle: "Towards a low-carbon future.",
        sections: [
          { heading: "2030 Goals", content: "We have committed to reducing our scope 1 and 2 greenhouse gas emissions by 15% by 2030 (relative to a 2018 baseline). This will be achieved through energy efficiency projects, flaring reduction, and the electrification of compressors." },
          { heading: "Blue Hydrogen", content: "We are actively conducting feasibility studies for Carbon Capture, Utilization, and Storage (CCUS) to produce 'blue' hydrogen for our hydrotreating processes." }
        ]
      },
      "shareholders": {
        title: "Shareholder Center",
        subtitle: "Information for equity holders.",
        sections: [
          { heading: "Share Structure", content: "Altay Resources is a private joint-stock company. Major shareholders include sovereign wealth funds and strategic international investors." },
          { heading: "Dividends", content: "The company has a history of paying stable dividends. The dividend policy targets a payout ratio of 30% of Net Income, subject to capital requirements for modernization projects." }
        ]
      },
      "disclosure": {
        title: "Regulatory Disclosure",
        subtitle: "Transparency is our policy.",
        sections: [
          { heading: "Filings", content: "We publish quarterly and annual financial statements in accordance with IFRS. These documents are audited by a Big 4 accounting firm." },
          { heading: "Material Events", content: "All material events that could impact the company's valuation or operations are promptly disclosed via the Kazakhstan Stock Exchange (KASE) and our corporate website." }
        ]
      }
    },
    contact: {
      header: { title: "Contact Us", subtitle: "Get in touch with our Sales, Logistics, or Corporate teams." },
      form: {
        title: "Send an Inquiry",
        success_title: "Thank you for your inquiry.",
        success_text: "Your message has been securely transmitted to partnerships@atayresources.com. Our team will review your request and contact you within 24 hours.",
        another: "Send another message",
        labels: {
            name: "Full Name",
            company: "Company Name",
            email: "Email Address",
            dept: "Department",
            msg: "Message"
        },
        placeholders: {
            name: "John Doe",
            company: "Energy Corp Ltd.",
            email: "john@company.com",
            msg: "Please specify product interest and volume..."
        },
        options: {
            sales: "Sales & Product Acquisition",
            logistics: "Logistics & Transportation",
            ir: "Investor Relations",
            hr: "Human Resources",
            gen: "General Inquiries"
        },
        btn: "Submit Inquiry"
      },
      info: {
        title: "Headquarters",
        address: { title: "Physical Address", val: "Industrial Zone 4, Building 22\nAtyrau Region, 060000\nRepublic of Kazakhstan" },
        phone: { title: "Phone", val: "Main: +7 (712) 555-0199\nSales: +7 (712) 555-0200" },
        email: { title: "Email", val: "General: info@atayresources.com\nPartnerships: partnerships@atayresources.com" },
        hours: { title: "Office Hours", val: "Mon - Fri: 08:00 - 18:00 (GMT+5)\nSat - Sun: Closed" }
      },
      map: "VIEW ON GOOGLE MAPS"
    }
  },
  RU: {
     nav: {
      corporate: "О компании",
      operations: "Производство",
      products: "Продукция",
      logistics: "Логистика",
      sustainability: "Устойчивость",
      investors: "Инвесторам",
      media: "Медиа",
      contact: "Контакты",
      partner: "Партнерство",
      lang: "ЯЗЫК",
      corp_about: "О нас",
      corp_history: "История",
      corp_leadership: "Руководство",
      corp_gov: "Корпоративное управление",
      corp_ethics: "Кодекс этики",
      corp_careers: "Карьера",
      op_refining: "Нефтепереработка",
      op_modern: "Модернизация",
      op_tech: "Технологии",
      op_lab: "Контроль качества",
      op_digital: "Цифровизация",
      prod_cat: "Каталог продукции",
      prod_diesel: "Дизель EN590",
      prod_jet: "Авиакеросин Jet A-1",
      prod_gas: "Бензин",
      prod_lpg: "СУГ",
      prod_fueloil: "Мазут",
      prod_bitumen: "Битум",
      prod_sulfur: "Сера",
      log_net: "Логистическая сеть",
      log_rail: "Ж/Д Инфраструктура",
      log_marine: "Морские терминалы",
      log_incoterms: "Условия поставки",
      sus_hse: "Политика ОЗТОС",
      sus_env: "Экология",
      sus_social: "Социальные инвестиции",
      sus_carbon: "Углеродная стратегия",
      inv_fin: "Финансовые отчеты",
      inv_share: "Акционерам",
      inv_gov: "Раскрытие информации",
      med_news: "Новости компании",
      med_press: "Пресс-релизы",
      med_gallery: "Галерея"
    },
    footer: {
      tagline: "Лидер энергетики Центральной Азии. Передовая переработка, устойчивое развитие и стратегическое глобальное партнерство.",
      quickLinks: "Быстрые ссылки",
      headquarters: "Штаб-квартира",
      certifications: "Сертификаты",
      downloadBrochure: "Скачать брошюру",
      rights: "АЛТАЙ РЕСУРСЫ, ТОО. Все права защищены.",
      privacy: "Политика конфиденциальности",
      terms: "Условия использования",
      sitemap: "Карта сайта",
      address_loc: "Индустриальная зона 4,\nАтырауская область, Казахстан"
    },
    home: {
      hero: {
        eyebrow: "Передовая нефтепереработка",
        title: "ЭНЕРГИЯ \nБУДУЩЕГО.",
        subtitle: "Формируем будущее Казахстана через промышленное совершенство, стратегическую логистику и приверженность международным стандартам качества.",
        cta_products: "Продукция",
        cta_investors: "Инвесторам"
      },
      stats: {
        capacity: { val: "4.5М", label: "Тонн/Год Мощность" },
        tax: { val: "#1", label: "Налогоплательщик региона" },
        safety: { val: "99.8%", label: "Безопасность" },
        standard: { val: "Euro-5", label: "Стандарты качества" }
      },
      partners_title: "Стратегические Партнеры",
      mission: {
        label: "Наша миссия",
        title: "Промышленность с честностью",
        p1: "«АЛТАЙ РЕСУРСЫ» — краеугольный камень энергетического сектора Центральной Азии. Мы управляем одним из самых модернизированных перерабатывающих комплексов региона, преобразуя сырьевые ресурсы в высококачественные энергетические продукты, включая дизельное топливо EN590, авиакеросин и высокооктановый бензин.",
        p2: "Наша деятельность основана на приверженности операционной эффективности, экологической ответственности и надежности поставок на мировые рынки.",
        cta: "КОРПОРАТИВНЫЙ ПРОФИЛЬ",
        img_overlay_title: "30+ Лет",
        img_overlay_desc: "Операционного совершенства в нефтегазовом секторе Казахстана."
      },
      products: {
        title: "Основные продукты",
        diesel: { title: "Дизель EN590", desc: "Ультранизкосернистый дизель (10 PPM) для международных экспортных рынков." },
        jet: { title: "Топливо Jet A-1", desc: "Авиационное турбинное топливо, соответствующее стандартам ASTM D1655." },
        gasoline: { title: "Бензин Премиум", desc: "Неэтилированный бензин с высоким октановым числом (95/98) для внутреннего и экспортного использования." },
        view_specs: "Характеристики"
      },
      cta_section: {
        title: "Возможности партнерства",
        text: "Мы принимаем заявки от прямых покупателей и авторизованных дистрибьюторов на 2024-2025 финансовый год. Свяжитесь с отделом логистики и продаж для уточнения квот.",
        btn: "Связаться с отделом продаж"
      }
    },
    about: {
      header: {
        title: "Корпоративный профиль",
        subtitle: "ИСТОРИЯ • МИССИЯ • РУКОВОДСТВО"
      },
      main: {
        legacy_title: "Наследие промышленной мощи",
        p1: "Основанная в 1995 году, компания «АЛТАЙ РЕСУРСЫ» выросла из регионального перерабатывающего узла в один из ведущих нефтеперерабатывающих и нефтехимических комплексов Казахстана. Расположенный стратегически в Атырауской области, сердце Каспийского нефтяного бассейна, наш завод связывает сырьевые ресурсы с глобальным спросом на качественную энергию.",
        p2: "За последние три десятилетия мы инвестировали более $1.2 млрд в модернизацию, обновив установки гидрокрекинга и каталитического риформинга, чтобы вся продукция соответствовала строгим стандартам Euro-5 и ASTM.",
        mission_title: "Наша миссия",
        mission_text: "Ответственно перерабатывать энергию, способствуя экономическому росту при соблюдении высочайших стандартов безопасности и экологии.",
        vision_title: "Наше видение",
        vision_text: "Быть предпочтительным партнером на энергетическом рынке Центральной Азии, признанным за надежность, качество и инновации.",
        values_title: "Корпоративные ценности",
        val1: { title: "Безопасность", desc: "Мы работаем по принципу нулевого вреда. Безопасность сотрудников и общества не подлежит обсуждению." },
        val2: { title: "Честность", desc: "Мы ведем бизнес прозрачно, соблюдая контракты и нормативные требования без исключений." },
        val3: { title: "Качество", desc: "Мы не идем на компромиссы в спецификациях. Каждая капля проверена и сертифицирована." }
      },
      sidebar: {
        key_figures: "Ключевые показатели",
        employees: "Сотрудников",
        capacity: "Тонн годовой мощности",
        markets: "Экспортных рынков",
        leadership: "Руководство",
        leadership_text: "Наш совет директоров состоит из ветеранов отрасли с обширным опытом в химической инженерии, международном праве и логистике.",
        view_board: "Совет директоров"
      }
    },
    operations: {
      header: {
        title: "Производство и Технологии",
        subtitle: "Передовые нефтеперерабатывающие мощности, соответствующие мировым стандартам."
      },
      refining: {
        title: "Глубокая переработка нефти",
        text: "Наш комплекс использует передовые технологии гидрокрекинга и каталитического риформинга, достигая глубины переработки более 92%.",
        stats: { depth: "Глубина переработки", standard: "Стандарт", monitor: "Мониторинг" }
      },
      specs: {
        title: "Спецификации продукции",
        download: "Скачать спецификацию (PDF)",
        diesel: {
            name: "Дизель EN590",
            tag: "Экспортный класс",
            rows: [
                {k: "Плотность @ 15°C", v: "0.820-0.845 кг/л"},
                {k: "Содержание серы", v: "макс 10 ppm"},
                {k: "Температура вспышки", v: "> 55°C"},
                {k: "Цетановое число", v: "мин 51.0"}
            ]
        },
        jet: {
            name: "Топливо Jet A-1",
            tag: "Авиационное",
            rows: [
                {k: "Кислотность", v: "макс 0.10 мг KOH/г"},
                {k: "Содержание серы", v: "макс 0.30%"},
                {k: "Температура вспышки", v: "мин 38°C"},
                {k: "Температура замерзания", v: "макс -47°C"}
            ]
        }
      },
      logistics: {
        title: "Глобальная логистическая сеть",
        text: "Мы управляем интегрированной цепочкой поставок, охватывающей железнодорожный, трубопроводный и морской транспорт.",
        rail: { title: "Ж/Д Транспорт", desc: "Собственный парк из 2,000+ цистерн." },
        port: { title: "Морские терминалы", desc: "Прямой доступ к портам Актау и Атырау." },
        map_btn: "Интерактивная карта"
      }
    },
    sustainability: {
      header: {
        title: "Устойчивое развитие",
        subtitle: "Стремление к чистому и безопасному будущему."
      },
      intro: "В «Алтай Ресурсы» мы понимаем, что наше право на деятельность основано на ответственности перед окружающей средой.",
      pillars: {
        safety: { title: "Безопасность труда", desc: "Внедрение программы 'Жизненно важные правила'." },
        env: { title: "Экология", desc: "Снижение выбросов парниковых газов на 15% к 2030 году." },
        social: { title: "Общество", desc: "Поддержка местного образования и здравоохранения." }
      },
      compliance: {
        title: "Соответствие нормам",
        subtitle: "Мы соответствуем всем национальным и международным экологическим стандартам."
      }
    },
    investors: {
      header: { title: "Инвесторам" },
      chart: {
        title: "Рост производства и выручки",
        output: "Производство (Млн тонн)",
        revenue: "Выручка (Млрд USD)",
        footnote: "Данные представляют результаты финансового года."
      },
      case: {
        title: "Инвестиционный кейс",
        p1: "«Алтай Ресурсы» представляет собой стабильную инвестицию в критически важную энергетическую инфраструктуру.",
        p2: "Наша программа стратегической модернизации завершила основную фазу капитальных вложений."
      },
      docs: {
        title: "Финансовые документы",
        r1: "Годовой отчет 2023",
        r2: "Финансовые результаты Q4 2023",
        r3: "Отчет о корпоративном управлении"
      },
      contact: {
        title: "Контакты IR",
        text: "По вопросам акционеров обращайтесь в наш департамент по связям с инвесторами."
      }
    },
    pages: {
       "history": {
        title: "История и вехи",
        subtitle: "Хронология роста и модернизации.",
        sections: [
          { heading: "1995: Основание", content: "Компания была основана в годы становления независимого энергетического сектора Казахстана." },
          { heading: "2015: Стандарт Евро-5", content: "Знаковый год запуска комплекса каталитического крекинга." }
        ]
      },
      "leadership": {
        title: "Руководство",
        subtitle: "Опыт и видение.",
        sections: [
          { heading: "Совет директоров", content: "Наша управленческая команда объединяет более 150 лет совокупного опыта в нефтегазовом секторе." }
        ]
      },
      "governance": {
        title: "Корпоративное управление",
        subtitle: "Прозрачность и Ответственность.",
        sections: [
            { heading: "Структура", content: "Компания следует двухуровневой структуре управления." }
        ]
      },
      "ethics": {
        title: "Кодекс этики",
        subtitle: "Честность в каждой сделке.",
        sections: [
            { heading: "Антикоррупция", content: "Мы придерживаемся политики нулевой терпимости к коррупции." }
        ]
      },
      "careers": {
        title: "Карьера",
        subtitle: "Присоединяйтесь к лидерам.",
        sections: [
            { heading: "Вакансии", content: "Отправьте резюме на hr@atayresources.com" }
        ]
      },
      "modernization": {
        title: "Модернизация",
        subtitle: "Инвестиции в эффективность.",
        sections: [
            { heading: "Фаза 3", content: "Завершено строительство установки изомеризации." }
        ]
      },
      "technology": {
        title: "Технологии",
        subtitle: "Партнерство с лидерами.",
        sections: [
            { heading: "Лицензии", content: "Мы используем технологии UOP и Axens." }
        ]
      },
      "quality": {
        title: "Контроль качества",
        subtitle: "Лаборатория ISO 17025.",
        sections: [
            { heading: "Анализ", content: "Ежедневно проводится более 1500 тестов." }
        ]
      },
      "digital": {
        title: "Цифровая трансформация",
        subtitle: "Индустрия 4.0",
        sections: [
            { heading: "Умный завод", content: "Внедрение датчиков IoT для предиктивного ремонта." }
        ]
      },
      "lpg": {
        title: "Сжиженный углеводородный газ (СУГ)",
        subtitle: "Чистая энергия для бытового и промышленного использования.",
        sections: [
          { heading: "Обзор продукта", content: "Наш СУГ представляет собой смесь пропана и бутана, произведенную в процессе переработки. Соответствует ГОСТ 20448-90." }
        ]
      },
      "bitumen": {
        title: "Дорожный битум",
        subtitle: "Строим инфраструктуру завтрашнего дня.",
        sections: [
          { heading: "Качество", content: "Мы производим вязкие дорожные битумы марок БНД 60/90 и 70/100." }
        ]
      },
      "sulfur": {
        title: "Сера",
        subtitle: "Промышленное сырье.",
        sections: [
            { heading: "Производство", content: "Гранулированная сера чистотой 99.9%." }
        ]
      },
      "rail": {
        title: "Ж/Д Инфраструктура",
        subtitle: "Основа нашей логистики.",
        sections: [
          { heading: "Терминал", content: "Собственный железнодорожный узел, соединяющийся с сетью КТЖ." }
        ]
      },
      "marine": {
        title: "Морские терминалы",
        subtitle: "Доступ к Каспию.",
        sections: [
            { heading: "Порты", content: "Перевалка через Актау и Атырау." }
        ]
      },
      "incoterms": {
        title: "Условия поставки",
        subtitle: "Incoterms 2020.",
        sections: [
            { heading: "Базисы", content: "FCA, DAP, FOB." }
        ]
      },
      "hse": {
        title: "Политика ОЗТОС",
        subtitle: "Здоровье, Безопасность и Окружающая среда.",
        sections: [
          { heading: "Цель Ноль", content: "Мы верим, что все аварии можно предотвратить." }
        ]
      },
      "social": {
        title: "Социальные инвестиции",
        subtitle: "Поддержка общества.",
        sections: [
            { heading: "Образование", content: "Стипендии и гранты для студентов." }
        ]
      },
      "carbon": {
        title: "Углеродная стратегия",
        subtitle: "Снижение выбросов.",
        sections: [
            { heading: "2030", content: "Снижение CO2 на 15%." }
        ]
      },
      "shareholders": {
        title: "Акционерам",
        subtitle: "Центр информации.",
        sections: [
            { heading: "Структура", content: "Информация о структуре владения." }
        ]
      },
      "disclosure": {
        title: "Раскрытие информации",
        subtitle: "Отчетность.",
        sections: [
            { heading: "Документы", content: "Квартальные и годовые отчеты." }
        ]
      }
    },
    contact: {
      header: { title: "Контакты", subtitle: "Свяжитесь с нашими отделами продаж, логистики или корпоративным центром." },
      form: {
        title: "Отправить запрос",
        success_title: "Спасибо за ваш запрос.",
        success_text: "Ваше сообщение было безопасно передано на partnerships@atayresources.com. Наша команда свяжется с вами в течение 24 часов.",
        another: "Отправить еще",
        labels: {
            name: "ФИО",
            company: "Название компании",
            email: "Email адрес",
            dept: "Отдел",
            msg: "Сообщение"
        },
        placeholders: {
            name: "Иван Иванов",
            company: "Energy Corp Ltd.",
            email: "ivan@company.com",
            msg: "Укажите интересующий продукт и объем..."
        },
        options: {
            sales: "Продажи и закупки",
            logistics: "Логистика и транспорт",
            ir: "Инвесторам",
            hr: "Кадры",
            gen: "Общие вопросы"
        },
        btn: "Отправить"
      },
      info: {
        title: "Штаб-квартира",
        address: { title: "Физический адрес", val: "Индустриальная зона 4, Здание 22\nАтырауская область, 060000\nРеспублика Казахстан" },
        phone: { title: "Телефон", val: "Главный: +7 (712) 555-0199\nПродажи: +7 (712) 555-0200" },
        email: { title: "Email", val: "Общий: info@atayresources.com\nПартнерство: partnerships@atayresources.com" },
        hours: { title: "Часы работы", val: "Пн - Пт: 08:00 - 18:00 (GMT+5)\nСб - Вс: Закрыто" }
      },
      map: "ОТКРЫТЬ GOOGLE MAPS"
    }
  },
  KZ: {
    nav: {
      corporate: "Компания",
      operations: "Өндіріс",
      products: "Өнімдер",
      logistics: "Логистика",
      sustainability: "Тұрақтылық",
      investors: "Инвесторлар",
      media: "Медиа",
      contact: "Байланыс",
      partner: "Серіктестік",
      lang: "ТІЛ",
      corp_about: "Біз туралы",
      corp_history: "Тарих",
      corp_leadership: "Басшылық",
      corp_gov: "Корпоративтік басқару",
      corp_ethics: "Әдеп кодексі",
      corp_careers: "Мансап",
      op_refining: "Мұнай өңдеу",
      op_modern: "Жаңғырту",
      op_tech: "Технологиялар",
      op_lab: "Сапаны бақылау",
      op_digital: "Цифрландыру",
      prod_cat: "Өнім каталогы",
      prod_diesel: "Дизель EN590",
      prod_jet: "Jet A-1",
      prod_gas: "Бензин",
      prod_lpg: "Сұйытылған газ",
      prod_fueloil: "Мазут",
      prod_bitumen: "Битум",
      prod_sulfur: "Күкірт",
      log_net: "Логистикалық желі",
      log_rail: "ТЖ Инфрақұрылымы",
      log_marine: "Теңіз терминалдары",
      log_incoterms: "Жеткізу шарттары",
      sus_hse: "Еңбекті қорғау",
      sus_env: "Экология",
      sus_social: "Әлеуметтік инвестициялар",
      sus_carbon: "Көміртек стратегиясы",
      inv_fin: "Қаржылық есептер",
      inv_share: "Акционерлерге",
      inv_gov: "Ақпаратты ашу",
      med_news: "Жаңалықтар",
      med_press: "Баспасөз релиздері",
      med_gallery: "Галерея"
    },
    footer: {
      tagline: "Орталық Азия энергетикасының көшбасшысы. Жетілдірілген өңдеу, тұрақты даму және стратегиялық жаһандық серіктестік.",
      quickLinks: "Сілтемелер",
      headquarters: "Бас кеңсе",
      certifications: "Сертификаттар",
      downloadBrochure: "Брошюраны жүктеу",
      rights: "АЛТАЙ РЕСУРСЫ, ЖШС. Барлық құқықтар қорғалған.",
      privacy: "Құпиялылық саясаты",
      terms: "Пайдалану шарттары",
      sitemap: "сайт картасы",
      address_loc: "Индустриялық аймақ 4,\nАтырау облысы, Қазақстан"
    },
    home: {
      hero: {
        eyebrow: "Жетілдірілген мұнай өңдеу",
        title: "БОЛАШАҚ \nЭНЕРГИЯСЫ.",
        subtitle: "Өнеркәсіптік жетістіктер, стратегиялық логистика және халықаралық сапа стандарттарына адалдық арқылы Қазақстанның болашағын қалыптастыру.",
        cta_products: "Өнімдер",
        cta_investors: "Инвесторлар"
      },
      stats: {
        capacity: { val: "4.5М", label: "Тонна/Жыл Қуаты" },
        tax: { val: "#1", label: "Аймақтық салық төлеуші" },
        safety: { val: "99.8%", label: "Қауіпсіздік" },
        standard: { val: "Euro-5", label: "Сапа стандарттары" }
      },
      partners_title: "Стратегиялық серіктестер",
      mission: {
        label: "Біздің миссиямыз",
        title: "Адал өнеркәсіп",
        p1: "«АЛТАЙ РЕСУРСЫ» — Орталық Азияның энергетикалық секторының іргетасы. Біз аймақтағы ең заманауи өңдеу кешендерінің бірін басқарамыз, шикізат ресурстарын EN590 дизель отыны, авиакеросин және жоғары октанды бензинді қоса алғанда, жоғары сапалы энергетикалық өнімдерге айналдырамыз.",
        p2: "Біздің қызметіміз операциялық тиімділікке, экологиялық жауапкершілікке және әлемдік нарықтарға энергияны сенімді жеткізуге негізделген.",
        cta: "КОРПОРАТИВТІК ПРОФИЛЬ",
        img_overlay_title: "30+ Жыл",
        img_overlay_desc: "Қазақстанның мұнай-газ секторындағы операциялық жетістіктер."
      },
      products: {
        title: "Негізгі өнімдер",
        diesel: { title: "Дизель EN590", desc: "Халықаралық экспорттық нарықтарға арналған ультра төмен күкіртті дизель (10 PPM)." },
        jet: { title: "Jet A-1 Отыны", desc: "ASTM D1655 стандарттарына сәйкес келетін авиациялық турбиналық отын." },
        gasoline: { title: "Премиум Бензин", desc: "Ішкі және экспорттық пайдалануға арналған жоғары октанды (95/98) қорғасынсыз бензин." },
        view_specs: "Сипаттамалар"
      },
      cta_section: {
        title: "Серіктестік мүмкіндіктері",
        text: "Біз 2024-2025 қаржы жылына тікелей сатып алушылар мен уәкілетті дистрибьюторлардан өтінімдер қабылдаймыз. Квоталарды нақтылау үшін логистика және сату бөліміне хабарласыңыз.",
        btn: "Сату бөліміне хабарласу"
      }
    },
    about: {
      header: {
        title: "Корпоративтік профиль",
        subtitle: "ТАРИХ • МИССИЯ • БАСШЫЛЫҚ"
      },
      main: {
        legacy_title: "Өнеркәсіптік қуат мұрасы",
        p1: "1995 жылы негізі қаланған «АЛТАЙ РЕСУРСЫ» ЖШС аймақтық өңдеу торабынан Қазақстанның жетекші мұнай өңдеу және мұнай-химия кешендерінің біріне айналды. Каспий мұнай бассейнінің жүрегі Атырау облысында стратегиялық орналасқан біздің зауыт шикізат ресурстары мен сапалы энергияға деген жаһандық сұранысты байланыстырады.",
        p2: "Соңғы үш онжылдықта біз жаңғыртуға 1,2 миллиард доллардан астам инвестиция салдық, барлық өнімдер қатаң Euro-5 және ASTM стандарттарына сәйкес келуі үшін гидрокрекинг және каталитикалық риформинг қондырғыларын жаңарттық.",
        mission_title: "Біздің миссиямыз",
        mission_text: "Қауіпсіздік пен экологияның ең жоғары стандарттарын сақтай отырып, экономикалық өсуге ықпал ету және энергияны жауапкершілікпен өңдеу.",
        vision_title: "Біздің пайымдауымыз",
        vision_text: "Сенімділік, сапа және тұрақты инновациялар үшін танымал Орталық Азия энергетикалық нарығындағы таңдаулы серіктес болу.",
        values_title: "Корпоративтік құндылықтар",
        val1: { title: "Қауіпсіздік", desc: "Біз «нөлдік зиян» қағидаты бойынша жұмыс істейміз. Қызметкерлер мен қоғамның қауіпсіздігі талқыланбайды." },
        val2: { title: "Адалдық", desc: "Біз бизнесті ашық жүргіземіз, келісімшарттар мен нормативтік талаптарды ерекшеліксіз сақтаймыз." },
        val3: { title: "Сапа", desc: "Біз өнім сипаттамаларына қатысты ымыраға келмейміз. Әрбір тамшы тексеріліп, сертификатталған." }
      },
      sidebar: {
        key_figures: "Негізгі көрсеткіштер",
        employees: "Қызметкерлер",
        capacity: "Тонна жылдық қуаты",
        markets: "Экспорттық нарықтар",
        leadership: "Басшылық",
        leadership_text: "Біздің директорлар кеңесі химиялық инженерия, халықаралық құқық және логистика саласында үлкен тәжірибесі бар сала ардагерлерінен тұрады.",
        view_board: "Директорлар кеңесі"
      }
    },
    operations: {
      header: {
        title: "Өндіріс және технологиялар",
        subtitle: "Әлемдік стандарттарға сәйкес келетін заманауи мұнай өңдеу мүмкіндіктері."
      },
      refining: {
        title: "Мұнайды терең өңдеу",
        text: "Біздің кешен гидрокрекинг пен каталитикалық риформингтің озық технологияларын қолдана отырып, өңдеу тереңдігін 92%-дан асырады.",
        stats: { depth: "Өңдеу тереңдігі", standard: "Стандарт", monitor: "Мониторинг" }
      },
      specs: {
        title: "Өнім сипаттамалары",
        download: "Сипаттаманы жүктеу (PDF)",
        diesel: {
            name: "Дизель EN590",
            tag: "Экспорттық класс",
            rows: [
                {k: "Тығыздық @ 15°C", v: "0.820-0.845 кг/л"},
                {k: "Күкірт мөлшері", v: "макс 10 ppm"},
                {k: "Тұтану температурасы", v: "> 55°C"},
                {k: "Цетан саны", v: "мин 51.0"}
            ]
        },
        jet: {
            name: "Jet A-1 Отыны",
            tag: "Авиациялық",
            rows: [
                {k: "Қышқылдық", v: "макс 0.10 мг KOH/г"},
                {k: "Күкірт мөлшері", v: "макс 0.30%"},
                {k: "Тұтану температурасы", v: "мин 38°C"},
                {k: "Қату температурасы", v: "макс -47°C"}
            ]
        }
      },
      logistics: {
        title: "Жаһандық логистикалық желі",
        text: "Біз теміржол, құбыр және теңіз көлігін қамтитын біріктірілген жеткізу тізбегін басқарамыз.",
        rail: { title: "ТЖ Көлігі", desc: "2,000+ цистернадан тұратын жеке парк." },
        port: { title: "Теңіз терминалдары", desc: "Ақтау және Атырау порттарына тікелей шығу." },
        map_btn: "Интерактивті карта"
      }
    },
    sustainability: {
      header: {
        title: "Тұрақты даму",
        subtitle: "Таза және қауіпсіз болашаққа ұмтылу."
      },
      intro: "«Алтай Ресурсы» компаниясында біз жұмыс істеу құқығымыз қоршаған орта алдындағы жауапкершілікке негізделгенін түсінеміз.",
      pillars: {
        safety: { title: "Еңбек қауіпсіздігі", desc: "'Өмірлік маңызды ережелер' бағдарламасын енгізу." },
        env: { title: "Экология", desc: "2030 жылға қарай парниктік газдар шығарындыларын 15%-ға азайту." },
        social: { title: "Қоғам", desc: "Жергілікті білім беру мен денсаулық сақтауды қолдау." }
      },
      compliance: {
        title: "Нормаларға сәйкестік",
        subtitle: "Біз барлық ұлттық және халықаралық экологиялық стандарттарға сәйкес келеміз."
      }
    },
    investors: {
      header: { title: "Инвесторларға" },
      chart: {
        title: "Өндіріс пен табыстың өсуі",
        output: "Өндіріс (Млн тонна)",
        revenue: "Табыс (Млрд USD)",
        footnote: "Деректер қаржы жылының нәтижелерін көрсетеді."
      },
      case: {
        title: "Инвестициялық кейс",
        p1: "«Алтай Ресурсы» Орталық Азияның маңызды энергетикалық инфрақұрылымына тұрақты инвестицияны білдіреді.",
        p2: "Біздің стратегиялық жаңғырту бағдарламамыз күрделі салымдардың негізгі кезеңін аяқтады."
      },
      docs: {
        title: "Қаржылық құжаттар",
        r1: "Жылдық есеп 2023",
        r2: "Қаржылық нәтижелер Q4 2023",
        r3: "Корпоративтік басқару есебі"
      },
      contact: {
        title: "IR Байланыс",
        text: "Акционерлердің сұрақтары бойынша біздің инвесторлармен байланыс бөліміне хабарласыңыз."
      }
    },
     pages: {
       "history": {
        title: "Тарих",
        subtitle: "Даму хронологиясы.",
        sections: [
          { heading: "1995: Құрылу", content: "Компания Қазақстанның энергетикалық секторының қалыптасу жылдарында құрылды." }
        ]
      },
      "leadership": {
        title: "Басшылық",
        subtitle: "Тәжірибе және пайымдау.",
        sections: [
          { heading: "Директорлар кеңесі", content: "Біздің басқару тобымыз мұнай-газ секторындағы 150 жылдан астам тәжірибені біріктіреді." }
        ]
      },
      "governance": {
        title: "Корпоративтік басқару",
        subtitle: "Ашықтық.",
        sections: [
            { heading: "Құрылым", content: "Екі деңгейлі басқару құрылымы." }
        ]
      },
      "ethics": {
        title: "Әдеп кодексі",
        subtitle: "Адалдық.",
        sections: [
            { heading: "Сыбайлас жемқорлыққа қарсы", content: "Нөлдік төзімділік." }
        ]
      },
      "careers": {
        title: "Мансап",
        subtitle: "Бізге қосылыңыз.",
        sections: [
            { heading: "Бос орындар", content: "Түйіндемені hr@atayresources.com мекенжайына жіберіңіз." }
        ]
      },
      "modernization": {
        title: "Жаңғырту",
        subtitle: "Тиімділікке инвестиция.",
        sections: [
            { heading: "3-кезең", content: "Изомеризация қондырғысы іске қосылды." }
        ]
      },
      "technology": {
        title: "Технологиялар",
        subtitle: "Лицензиялар.",
        sections: [
            { heading: "Серіктестер", content: "UOP және Axens технологиялары." }
        ]
      },
      "quality": {
        title: "Сапаны бақылау",
        subtitle: "ISO 17025.",
        sections: [
            { heading: "Талдау", content: "Күн сайын 1500-ден астам сынақ." }
        ]
      },
      "digital": {
        title: "Цифрландыру",
        subtitle: "Индустрия 4.0",
        sections: [
            { heading: "Ақылды зауыт", content: "IoT датчиктерін енгізу." }
        ]
      },
      "lpg": {
        title: "Сұйытылған мұнай газы",
        subtitle: "Тұрмыстық және өнеркәсіптік пайдалануға арналған таза энергия.",
        sections: [
          { heading: "Өнімге шолу", content: "Біздің СМГ - өңдеу процесінде өндірілетін пропан мен бутан қоспасы. ГОСТ 20448-90 сәйкес келеді." }
        ]
      },
      "bitumen": {
        title: "Жол битумы",
        subtitle: "Болашақтың инфрақұрылымын салу.",
        sections: [
          { heading: "Сапа", content: "Біз БНД 60/90 және 70/100 маркалы тұтқыр жол битумдарын шығарамыз." }
        ]
      },
      "sulfur": {
        title: "Күкірт",
        subtitle: "Шикізат.",
        sections: [
            { heading: "Өндіріс", content: "Тазалығы 99.9% түйіршіктелген күкірт." }
        ]
      },
      "rail": {
        title: "ТЖ Инфрақұрылымы",
        subtitle: "Логистикамыздың негізі.",
        sections: [
          { heading: "Терминал", content: "ҚТЖ желісіне қосылатын жеке теміржол торабы." }
        ]
      },
      "marine": {
        title: "Теңіз терминалдары",
        subtitle: "Экспорт.",
        sections: [
            { heading: "Порттар", content: "Ақтау және Атырау арқылы тасымалдау." }
        ]
      },
      "incoterms": {
        title: "Жеткізу шарттары",
        subtitle: "Incoterms 2020.",
        sections: [
            { heading: "Негіздер", content: "FCA, DAP, FOB." }
        ]
      },
      "hse": {
        title: "ЕҚ, ҚТ және ҚОҚ",
        subtitle: "Денсаулық, қауіпсіздік және қоршаған орта.",
        sections: [
          { heading: "Нөлдік Мақсат", content: "Біз барлық жазатайым оқиғалардың алдын алуға болатынына сенеміз." }
        ]
      },
      "social": {
        title: "Әлеуметтік инвестициялар",
        subtitle: "Қоғамды қолдау.",
        sections: [
            { heading: "Білім беру", content: "Студенттерге арналған гранттар." }
        ]
      },
      "carbon": {
        title: "Көміртек стратегиясы",
        subtitle: "Шығарындыларды азайту.",
        sections: [
            { heading: "2030", content: "CO2-ні 15%-ға азайту." }
        ]
      },
      "shareholders": {
        title: "Акционерлерге",
        subtitle: "Ақпарат орталығы.",
        sections: [
            { heading: "Құрылым", content: "Иелік ету құрылымы туралы ақпарат." }
        ]
      },
      "disclosure": {
        title: "Ақпаратты ашу",
        subtitle: "Есептілік.",
        sections: [
            { heading: "Құжаттар", content: "Тоқсандық және жылдық есептер." }
        ]
      }
    },
    contact: {
      header: { title: "Байланыс", subtitle: "Сату, логистика немесе корпоративтік бөлімдермен байланысыңыз." },
      form: {
        title: "Сұраныс жіберу",
        success_title: "Сұранысыңызға рахмет.",
        success_text: "Сіздің хабарламаңыз partnerships@atayresources.com мекенжайына қауіпсіз жіберілді. Біздің команда сізбен 24 сағат ішінде хабарласады.",
        another: "Тағы жіберу",
        labels: {
            name: "Аты-жөні",
            company: "Компания атауы",
            email: "Email мекенжайы",
            dept: "Бөлім",
            msg: "Хабарлама"
        },
        placeholders: {
            name: "Асқар Асқаров",
            company: "Energy Corp Ltd.",
            email: "askar@company.com",
            msg: "Қызықтыратын өнім мен көлемді көрсетіңіз..."
        },
        options: {
            sales: "Сату және сатып алу",
            logistics: "Логистика және тасымалдау",
            ir: "Инвесторлармен байланыс",
            hr: "Кадрлар бөлімі",
            gen: "Жалпы сұрақтар"
        },
        btn: "Жіберу"
      },
      info: {
        title: "Бас кеңсе",
        address: { title: "Мекенжай", val: "Индустриялық аймақ 4, Ғимарат 22\nАтырау облысы, 060000\nҚазақстан Республикасы" },
        phone: { title: "Телефон", val: "Бас: +7 (712) 555-0199\nСату: +7 (712) 555-0200" },
        email: { title: "Email", val: "Жалпы: info@atayresources.com\nСеріктестік: partnerships@atayresources.com" },
        hours: { title: "Жұмыс уақыты", val: "Дс - Жм: 08:00 - 18:00 (GMT+5)\nСб - Жк: Жабық" }
      },
      map: "GOOGLE MAPS-ТАН КӨРУ"
    }
  }
};