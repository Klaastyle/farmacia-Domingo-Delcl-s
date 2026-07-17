// JavaScript for Farmacia Anna Domingo Delclós website

document.addEventListener('DOMContentLoaded', () => {
    // Theme Switcher
    const themeToggle = document.getElementById('theme-toggle');
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const currentTheme = localStorage.getItem('theme') || systemTheme;
    
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);

    themeToggle.addEventListener('click', () => {
        const activeTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        showToast(`Modo ${newTheme === 'dark' ? 'oscuro' : 'claro'} activado`);
    });

    function updateThemeIcon(theme) {
        const sunIcon = themeToggle.querySelector('.sun-icon');
        const moonIcon = themeToggle.querySelector('.moon-icon');
        if (theme === 'dark') {
            sunIcon.style.display = 'block';
            moonIcon.style.display = 'none';
        } else {
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
        }
    }

    // Scroll Effect on Header
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        highlightNavLink();
    });

    // Mobile Navbar Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    const menuIcon = mobileToggle.querySelector('.menu-icon');
    const closeIcon = mobileToggle.querySelector('.close-icon');

    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        const isOpen = navLinks.classList.contains('open');
        menuIcon.style.display = isOpen ? 'none' : 'block';
        closeIcon.style.display = isOpen ? 'block' : 'none';
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            menuIcon.style.display = 'block';
            closeIcon.style.display = 'none';
        });
    });

    // Active link highlighting on scroll
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-link');

    function highlightNavLink() {
        // Only run scroll highlighting if we are on the homepage (where #inicio exists)
        if (!document.getElementById('inicio')) return;

        let currentSectionId = '';
        sections.forEach(section => {
            if (section.offsetTop) {
                const sectionTop = section.offsetTop - 120;
                if (window.scrollY >= sectionTop) {
                    currentSectionId = section.getAttribute('id');
                }
            }
        });

        navItems.forEach(item => {
            const href = item.getAttribute('href');
            if (href === `#${currentSectionId}` || href === `index.html#${currentSectionId}`) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            // Close other items
            faqItems.forEach(i => i.classList.remove('active'));
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // Base de datos de productos representativos del catálogo (Bilingüe)
    const products = [
        // Dermocosmética
        {
            id: 'd1',
            brand: 'Lierac',
            category: 'dermocosmetica',
            subcategory: { ca: 'Dermocosmètica Facial', es: 'Dermocosmética Facial' },
            name: { ca: 'Lift Integral Crema de Dia', es: 'Lift Integral Crema de Día' },
            desc: { ca: 'Crema de dia antiedat i reafirmant amb efecte tensor per definir el contorn facial.', es: 'Crema de día antiedad y reafirmante con efecto tensor para definir el contorno facial.' },
            tag: { ca: 'Recomanat', es: 'Recomendado' },
            image: 'assets/dermo/lierac/WhatsApp_Image_2024-12-02_at_12.53.08.jpeg'
        },
        {
            id: 'd2',
            brand: 'Lierac',
            category: 'dermocosmetica',
            subcategory: { ca: 'Dermocosmètica Facial', es: 'Dermocosmética Facial' },
            name: { ca: 'Hydragenist Crema Hidratant', es: 'Hydragenist Crema Hidratante' },
            desc: { ca: 'Crema hidratant profunda amb oxigen actiu i àcid hialurònic per rellenar la pell.', es: 'Crema hidratante profunda con oxígeno activo y ácido hialurónico para rellenar la piel.' },
            tag: { ca: 'Hidratació', es: 'Hidratación' },
            image: 'assets/dermo/lierac/WhatsApp_Image_2024-12-02_at_12.53.19.jpeg'
        },
        {
            id: 'd3',
            brand: 'Uriage',
            category: 'dermocosmetica',
            subcategory: { ca: 'Dermocosmètica Facial', es: 'Dermocosmética Facial' },
            name: { ca: 'Roséliane Crema Anti-Vermellors', es: 'Roséliane Crema Anti-Rojeces' },
            desc: { ca: 'Crema calmant que limita els factors desencadenants de la cuperosi i vermellors.', es: 'Crema calmante que limita los factores desencadenantes de la cuperosis y rojeces.' },
            tag: { ca: 'Pell Sensible', es: 'Piel Sensible' },
            image: 'assets/dermo/uriage/WhatsApp_Image_2024-12-02_at_12.54.06.jpeg'
        },
        {
            id: 'd4',
            brand: 'ISDIN',
            category: 'dermocosmetica',
            subcategory: { ca: 'Dermocosmètica Corporal', es: 'Dermocosmética Corporal' },
            name: { ca: 'Ureadin Podos Gel Oil', es: 'Ureadin Podos Gel Oil' },
            desc: { ca: "Gel d'oli hidratant per reparar talons esquerdats i zones seques del peu.", es: 'Gel de aceite hidratante para reparar talones agrietados y zonas secas del pie.' },
            tag: { ca: 'Reparador', es: 'Reparador' },
            image: 'assets/dermo/isdin/WhatsApp_Image_2024-12-02_at_12.55.40.jpeg'
        },
        
        // Capilar
        {
            id: 'c1',
            brand: 'Phyto',
            category: 'capilar',
            subcategory: { ca: 'Anticaiguda', es: 'Anticaída' },
            name: { ca: 'Phytocyane Ampolles Anticaiguda Dona', es: 'Phytocyane Ampollas Anticaída Mujer' },
            desc: { ca: 'Tractament anticaiguda estacional per a dones. Aporta densitat, volum i brillantor.', es: 'Tratamiento anticaída estacional para mujeres. Aporta densidad, volumen y brillo.' },
            tag: { ca: 'Més Venut', es: 'Top Ventas' },
            image: 'assets/dermo/phyto/WhatsApp_Image_2024-12-02_at_12.50.58.jpeg'
        },
        {
            id: 'c2',
            brand: 'Phyto',
            category: 'capilar',
            subcategory: { ca: 'Anticaiguda', es: 'Anticaída' },
            name: { ca: 'Phytophanère Cabell i Ungles (2x1)', es: 'Phytophanère Cabello & Uñas (2x1)' },
            desc: { ca: 'Complement alimentari que aporta força i creixement a cabells i ungles febles.', es: 'Complemento alimenticio que aporta fuerza y crecimiento a cabellos y uñas débiles.' },
            tag: { ca: 'Oferta 2x1', es: 'Oferta 2x1' },
            image: 'assets/dermo/phyto/WhatsApp_Image_2024-12-02_at_12.51.07.jpeg'
        },
        {
            id: 'c3',
            brand: 'Be+',
            category: 'capilar',
            subcategory: { ca: 'Anticaiguda', es: 'Anticaída' },
            name: { ca: 'Be+ Anticaiguda Estacional', es: 'Be+ Anticaída Estacional' },
            desc: { ca: "Tractament fortificant per frenar la caiguda del cabell per estrès o canvi d'estació.", es: 'Tratamiento fortificante para frenar la caída del cabello por estrés o cambio de estación.' },
            tag: { ca: 'Nou', es: 'Nuevo' },
            image: 'assets/dermo/bella_aurora/WhatsApp_Image_2024-12-02_at_12.54.54.jpeg'
        },
        
        // Bucal
        {
            id: 'b1',
            brand: 'Bexident',
            category: 'bucal',
            subcategory: { ca: 'Cura de Gengives', es: 'Cuidado Encías' },
            name: { ca: 'Bexident Gengives Col·lutori Diari', es: 'Bexident Encías Colutorio Diario' },
            desc: { ca: 'Col·lutori per prevenir la inflamació i el sagnat de gengives per gingivitis.', es: 'Colutorio para prevenir la inflamación y el sangrado de encías por gingivitis.' },
            tag: { ca: 'Recomanat', es: 'Recomendado' },
            image: 'assets/productos/CEPILLOS_Y_VARIOS_GUM.jpeg'
        },
        {
            id: 'b2',
            brand: 'Lacer',
            category: 'bucal',
            subcategory: { ca: 'Cura de Gengives', es: 'Cuidado Encías' },
            name: { ca: 'Gingi Lacer Pasta Dentifrica', es: 'Gingi Lacer Pasta Dentífrica' },
            desc: { ca: "Pasta de dents d'ús diari per reduir el sagnat de les gengives en 48 hores.", es: 'Pasta de dientes de uso diario para reducir el sangrado de las encías en 48 horas.' },
            tag: { ca: 'Ús Diari', es: 'Uso Diario' },
            image: 'assets/productos/CEPILLOS_AND_VARIOS_GUM___KIN.jpeg'
        },
        {
            id: 'b3',
            brand: 'KIN',
            category: 'bucal',
            subcategory: { ca: 'Higiene Bucal', es: 'Higiene Bucal' },
            name: { ca: 'Col·lutori Oral KIN Zero', es: 'Colutorio Oral KIN Zero' },
            desc: { ca: 'Enbandidor bucal diari sense alcohol per a una òptima higiene i frescor prolongada.', es: 'Enjuague bucal diario sin alcohol para una óptima higiene y frescor prolongado.' },
            tag: { ca: 'Sense Alcohol', es: 'Sin Alcohol' },
            image: 'assets/productos/CEPILLOS_AND_VARIOS_GUM___KIN.jpeg'
        },
        
        // Pediatría
        {
            id: 'p1',
            brand: 'Mustela',
            category: 'pediatria',
            subcategory: { ca: 'Higiene Infantil', es: 'Higiene Infantil' },
            name: { ca: 'Gel Rentador Suau Nadó', es: 'Gel Lavante Suave Bebé' },
            desc: { ca: 'Gel de bany espumós per a cos i cabell, ideal per a la pell delicada del nadó des del naixement.', es: 'Gel de baño espumoso para cuerpo y cabello, ideal para la piel delicada del recién nacido.' },
            tag: { ca: 'Pell Delicada', es: 'Piel Delicada' },
            image: 'assets/productos/INFANTIL_-_MUSTELA.jpeg'
        },
        {
            id: 'p2',
            brand: 'MAM',
            category: 'pediatria',
            subcategory: { ca: 'Accessoris Nadó', es: 'Accesorios Bebé' },
            name: { ca: 'Biberó Easy Start Anti-Colic', es: 'Biberón Easy Start Anti-Colic' },
            desc: { ca: "Biberó autoesterilitzable amb tetina de silicona ultra suau que evita la ingesta d'aire.", es: 'Biberón autoesterilizable con tetina de silicona ultrasuave que evita la ingesta de aire.' },
            tag: { ca: 'Anti-Cólic', es: 'Anti-Cólico' },
            image: 'assets/productos/BIBERONES_CUCHARAS_MAM.jpeg'
        },
        {
            id: 'p3',
            brand: 'HiPP Bio',
            category: 'pediatria',
            subcategory: { ca: 'Alimentació Infantil', es: 'Alimentación Infantil' },
            name: { ca: 'Cereals Sense Gluten Bio', es: 'Cereales Sin Gluten Bio' },
            desc: { ca: 'Farina de cereals ecològics sense sucres afegits per a nadons a partir de 4 mesos.', es: 'Papilla de cereales ecológicos sin azúcares añadidos para bebés a partir de 4 meses.' },
            tag: { ca: '100% Ecològic', es: '100% Ecológico' },
            image: 'assets/productos/INFANTIL_-_ALIMENTACI_N.jpeg'
        },
        
        // Bienestar (Complementos)
        {
            id: 'bi1',
            brand: 'Aboca',
            category: 'bienestar',
            subcategory: { ca: 'Suplements', es: 'Suplementos' },
            name: { ca: 'Neo Bianacid Acidesa i Reflux', es: 'Neo Bianacid Acidez y Reflujo' },
            desc: { ca: "Comprimits per mastegar que protegeixen la mucosa gastroesofàgica contra l'acidesa i el reflux.", es: 'Comprimidos masticables que protegen la mucosa gastroesofágica contra la acidez y el reflujo.' },
            tag: { ca: 'Natural', es: 'Natural' },
            image: 'assets/productos/FITOTERAPIA_-_ABOCA.jpeg'
        },
        {
            id: 'bi2',
            brand: 'Nutralie',
            category: 'bienestar',
            subcategory: { ca: 'Suplements', es: 'Suplementos' },
            name: { ca: 'Collagen Complex', es: 'Collagen Complex' },
            desc: { ca: 'Càpsules de col·lagen hidrolitzat amb àcid hialurònic i vitamines per a la pell i articulacions.', es: 'Cápsulas de colágeno hidrolizado con ácido hialurónico y vitaminas para la piel y articulaciones.' },
            tag: { ca: 'Antienvelliment', es: 'Antienvejecimiento' },
            image: 'assets/productos/NUTRIALE_-_SUPLEMENTOS_ALIMENTICIOS.jpeg'
        },
        {
            id: 'bi3',
            brand: 'ZzzQuil',
            category: 'bienestar',
            subcategory: { ca: 'Son', es: 'Sueño' },
            name: { ca: 'ZzzQuil Natura Melatonina', es: 'ZzzQuil Natura Melatonina' },
            desc: { ca: 'Gominoles amb melatonina i extractes de plantes que ajuden a agafar el son ràpidament.', es: 'Gominolas con melatonina y extractos de plantas que ayudan a conciliar el sueño rápidamente.' },
            tag: { ca: 'Son Natural', es: 'Sueño Natural' },
            image: 'assets/productos/MELATONINA_-_SAKAI_NUTRITIONAL_SYSTEM__VICKS__EPAPLUS__SUAVIDOR.jpeg'
        },
        
        // Respiratorio / Primeros Auxilios
        {
            id: 'r1',
            brand: 'Frenadol',
            category: 'respiratorio',
            subcategory: { ca: 'Antigripal', es: 'Antigripal' },
            name: { ca: 'Frenadol Complex Sobres', es: 'Frenadol Complex Sobres' },
            desc: { ca: 'Alleviament símptomàtic de refredats i grips amb congestió nasal, tos i febre.', es: 'Alivio sintomático de catarros y gripes con congestión nasal, tos y fiebre.' },
            tag: { ca: 'Medicament', es: 'Medicamento' },
            image: 'assets/productos/RESFRIADO.jpeg'
        },
        {
            id: 'r2',
            brand: 'Fluimucil',
            category: 'respiratorio',
            subcategory: { ca: 'Tos i Mucositat', es: 'Tos y Mucosidad' },
            name: { ca: 'Fluimucil Forte 600 mg', es: 'Fluimucil Forte 600 mg' },
            desc: { ca: "Comprimits efervescents per disminuir la viscositat dels mocs i facilitar l'expectoració.", es: 'Comprimidos efervescentes para disminuir la viscosidad de los mocos y facilitar la expectoración.' },
            tag: { ca: 'Medicament', es: 'Medicamento' },
            image: 'assets/productos/RESFRIADO_TOS.jpeg'
        },
        {
            id: 'r3',
            brand: 'Lizipaina',
            category: 'respiratorio',
            subcategory: { ca: 'Coll', es: 'Garganta' },
            name: { ca: 'Lizipaina Pastilles per a Chupar', es: 'Lizipaina Pastillas para Chupar' },
            desc: { ca: 'Pastilles bucofaríngies que alleugen el dolor de coll lleu i la irritació local.', es: 'Pastillas bucofaríngeas que alivian el dolor de garganta leve y la irritación local.' },
            tag: { ca: 'Dolor de Coll', es: 'Dolor Garganta' },
            image: 'assets/productos/RESFRIADO_TOS_Y_CUELLO.jpeg'
        },
        {
            id: 'r4',
            brand: 'Voltadol',
            category: 'respiratorio',
            subcategory: { ca: 'Dolor Muscular', es: 'Dolor Muscular' },
            name: { ca: 'Voltadol Forte Gel Tòpic', es: 'Voltadol Forte Gel Tópico' },
            desc: { ca: "Gel antiinflamatori per alleujar el dolor muscular i d'articulacions per cops lleus.", es: 'Gel antiinflamatorio para aliviar el dolor muscular y de articulaciones por golpes leves.' },
            tag: { ca: 'Tòpic', es: 'Tópico' },
            image: 'assets/productos/HUESOS_Y_ARTICULACIONES.jpeg'
        },
        
        // Sexual
        {
            id: 's1',
            brand: 'Control',
            category: 'sexual',
            subcategory: { ca: 'Higiene Sexual', es: 'Higiene Sexual' },
            name: { ca: 'Finissimo Preservatius', es: 'Finissimo Preservativos' },
            desc: { ca: 'Preservatius de gruix superfí per a una màxima sensibilitat i confort.', es: 'Preservativos de grosor superfino para una máxima sensibilidad y confort.' },
            tag: { ca: 'Segur', es: 'Seguro' },
            image: 'assets/productos/SALUD_SEXUAL_-_PRESERVATIVOS_CONTROL.jpeg'
        }
    ];

    // Contenedores del catálogo
    const productsGrid = document.querySelector('.products-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('catalog-search');

    // Función para obtener SVG según categoría
    function getProductSVG(category) {
        switch(category) {
            case 'dermocosmetica':
                return `
                    <svg class="product-svg-icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="35" y="30" width="30" height="55" rx="6" fill="var(--primary-light)" stroke="var(--primary)" stroke-width="3"/>
                        <path d="M43 20 H57 V30 H43 Z" fill="var(--secondary)" />
                        <circle cx="50" cy="58" r="8" fill="var(--success)"/>
                    </svg>
                `;
            case 'capilar':
                return `
                    <svg class="product-svg-icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="32" y="25" width="36" height="60" rx="8" fill="var(--primary-light)" stroke="var(--primary)" stroke-width="3"/>
                        <path d="M42 12 C42 12 50 8 50 18 C50 25 42 25 42 12 Z" fill="var(--accent)"/>
                        <path d="M40 45 Q50 40 60 45" stroke="var(--primary)" stroke-width="2"/>
                    </svg>
                `;
            case 'bucal':
                return `
                    <svg class="product-svg-icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M50 20 C35 20 30 35 30 50 C30 65 35 80 50 80 C65 80 70 65 70 50 C70 35 65 20 50 20 Z" fill="var(--primary-light)" stroke="var(--primary)" stroke-width="3"/>
                        <path d="M42 50 A8 8 0 1 0 58 50 A8 8 0 1 0 42 50 Z" fill="white"/>
                    </svg>
                `;
            case 'pediatria':
                return `
                    <svg class="product-svg-icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="32" y="35" width="36" height="50" rx="6" fill="var(--accent-light)" stroke="var(--accent)" stroke-width="3"/>
                        <rect x="42" y="25" width="16" height="10" rx="2" fill="var(--accent)" />
                        <circle cx="50" cy="18" r="6" fill="var(--primary)" />
                    </svg>
                `;
            case 'bienestar':
                return `
                    <svg class="product-svg-icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="30" y="25" width="40" height="60" rx="10" fill="var(--primary-light)" stroke="var(--primary)" stroke-width="3"/>
                        <rect x="35" y="15" width="30" height="10" rx="3" fill="var(--primary)" />
                        <circle cx="50" cy="55" r="12" fill="var(--accent-light)"/>
                        <path d="M50 49 V61 M44 55 H56" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"/>
                    </svg>
                `;
            case 'respiratorio':
                return `
                    <svg class="product-svg-icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="25" y="35" width="50" height="40" rx="6" fill="var(--accent-light)" stroke="var(--accent)" stroke-width="3"/>
                        <rect x="42" y="25" width="16" height="10" rx="2" fill="var(--accent)" />
                        <path d="M35 55 H65" stroke="var(--secondary)" stroke-width="3"/>
                    </svg>
                `;
            case 'sexual':
                return `
                    <svg class="product-svg-icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="30" y="30" width="40" height="50" rx="5" fill="var(--primary-light)" stroke="var(--primary)" stroke-width="3"/>
                        <path d="M50 45 C46 38 37 42 50 60 C63 42 54 38 50 45 Z" fill="var(--primary)"/>
                    </svg>
                `;
            default:
                return `
                    <svg class="product-svg-icon" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="25" y="25" width="50" height="50" rx="8" fill="var(--bg-tertiary)" stroke="var(--text-muted)" stroke-width="3"/>
                    </svg>
                `;
        }
    }

    // Renderizar productos en la página principal
    function renderProducts(filterCategory = 'all', searchText = '') {
        if (!productsGrid) return;

        const lang = document.documentElement.lang || 'ca';

        const filtered = products.filter(p => {
            const name = p.name[lang] || p.name.ca;
            const subcategory = p.subcategory[lang] || p.subcategory.ca;
            
            const matchesCategory = filterCategory === 'all' || p.category === filterCategory;
            const matchesSearch = name.toLowerCase().includes(searchText.toLowerCase()) || 
                                  p.brand.toLowerCase().includes(searchText.toLowerCase()) ||
                                  subcategory.toLowerCase().includes(searchText.toLowerCase());
            return matchesCategory && matchesSearch;
        });

        if (filtered.length === 0) {
            const noResultsMsg = lang === 'ca'
                ? 'No s\'han trobat productes'
                : 'No se encontraron productos';
            const noResultsSubMsg = lang === 'ca'
                ? 'Intenteu-ho amb una altra cerca o filtre.'
                : 'Intente con otra búsqueda o filtro.';
                
            productsGrid.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-secondary);">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" style="margin: 0 auto 16px; opacity: 0.5;">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <p style="font-weight: 600;">${noResultsMsg}</p>
                    <p style="font-size: 0.9rem; margin-top: 8px;">${noResultsSubMsg}</p>
                </div>
            `;
            return;
        }

        productsGrid.innerHTML = filtered.map(p => {
            const name = p.name[lang] || p.name.ca;
            const subcategory = p.subcategory[lang] || p.subcategory.ca;
            const desc = p.desc[lang] || p.desc.ca;
            const tag = p.tag ? (p.tag[lang] || p.tag.ca) : null;
            const tagHTML = tag ? `<span class="badge badge-primary product-tag">${tag}</span>` : '';
            
            const buttonText = lang === 'ca' ? 'Consultar' : 'Consultar';

            // Mensaje de WhatsApp dinámico
            const waMessage = lang === 'ca'
                ? encodeURIComponent(`Hola! He vist el vostre catàleg web i m'agradaria consultar la disponibilitat de: ${name} (${p.brand}) de la categoria ${subcategory}. Moltes gràcies!`)
                : encodeURIComponent(`¡Hola! He visto vuestro catálogo web y me gustaría consultar disponibilidad de: ${name} (${p.brand}) de la categoría ${subcategory}. ¡Gracias!`);
            const waLink = `https://wa.me/34606898749?text=${waMessage}`;

            // Obtener la ruta relativa a la raíz a partir de la ubicación de app.js en el HTML actual
            const scriptTag = document.querySelector('script[src*="app.js"]');
            const rootPath = scriptTag ? scriptTag.getAttribute('src').replace('app.js', '') : '';
            const imgPath = rootPath + (p.image || `assets/cat-${p.category}.jpg`);

            return `
                <article class="product-card" data-category="${p.category}">
                    ${tagHTML}
                    <div class="product-img-box">
                        <img src="${imgPath}" alt="${name}" class="product-img" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; z-index: 2;" onerror="this.style.display='none';" />
                        <div class="product-svg-fallback" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; z-index: 1;">
                            ${getProductSVG(p.category)}
                        </div>
                    </div>
                    <div class="product-info">
                        <span class="product-cat">${p.brand} • ${subcategory}</span>
                        <h3 class="product-title">${name}</h3>
                        <p class="product-desc">${desc}</p>
                        <div class="product-action">
                            <a href="${waLink}" target="_blank" rel="noopener" class="btn btn-whatsapp" style="width: 100%; justify-content: center;">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                                ${buttonText}
                            </a>
                        </div>
                    </div>
                </article>
            `;
        }).join('');
    }

    // Inicializar Catalog Logic
    if (productsGrid) {
        renderProducts();

        // Controladores de filtros de categoría
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const category = btn.getAttribute('data-filter');
                const searchVal = searchInput ? searchInput.value : '';
                renderProducts(category, searchVal);
            });
        });

        // Búsqueda en vivo
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const activeFilterBtn = document.querySelector('.filter-btn.active');
                const category = activeFilterBtn ? activeFilterBtn.getAttribute('data-filter') : 'all';
                renderProducts(category, e.target.value);
            });
        }
    }

    // Appointment Booking Modal Logic
    const bookBtns = document.querySelectorAll('.book-service-btn, .btn-hero-book');
    const bookingModal = document.getElementById('booking-modal');
    const closeModal = document.getElementById('close-modal');
    const serviceSelect = document.getElementById('modal-service');

    bookBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const preselectedService = btn.getAttribute('data-service');
            if (preselectedService && serviceSelect) {
                serviceSelect.value = preselectedService;
            }
            bookingModal.classList.add('open');
        });
    });

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            bookingModal.classList.remove('open');
        });
    }

    // Close modal clicking outside
    if (bookingModal) {
        bookingModal.addEventListener('click', (e) => {
            if (e.target === bookingModal) {
                bookingModal.classList.remove('open');
            }
        });
    }

    // Handle Appointment Booking Submission
    const appointmentForm = document.getElementById('appointment-form');
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('modal-name').value;
            const phone = document.getElementById('modal-phone').value;
            const service = document.getElementById('modal-service').value;
            const date = document.getElementById('modal-date').value;
            const time = document.getElementById('modal-time').value;

            if (!name || !phone || !service || !date || !time) {
                showToast('Por favor, rellene todos los campos', 'error');
                return;
            }

            // Simulate API request
            showToast('¡Cita solicitada! Le llamaremos en breve para confirmar.');
            bookingModal.classList.remove('open');
            appointmentForm.reset();
        });
    }

    // Contact Form Submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name').value;
            const email = document.getElementById('contact-email').value;
            const message = document.getElementById('contact-message').value;

            if (!name || !email || !message) {
                showToast('Por favor, rellene todos los campos', 'error');
                return;
            }

            showToast('¡Mensaje enviado! Nos pondremos en contacto con usted.');
            contactForm.reset();
        });
    }

    // Newsletter Submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input').value;
            if (email) {
                showToast('¡Gracias por suscribirse a nuestro boletín!');
                newsletterForm.reset();
            }
        });
    }

    // Toast Notification Maker
    function showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        let icon = `
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
        `;

        if (type === 'error') {
            icon = `
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="15" y1="9" x2="9" y2="15"></line>
                    <line x1="9" y1="9" x2="15" y2="15"></line>
                </svg>
            `;
        } else if (type === 'info') {
            icon = `
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="16" x2="12" y2="12"></line>
                    <line x1="12" y1="8" x2="12.01" y2="8"></line>
                </svg>
            `;
        }

        toast.innerHTML = `
            ${icon}
            <span class="toast-message">${message}</span>
        `;

        container.appendChild(toast);
        
        // Trigger reflow for animation
        toast.offsetHeight; 
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 3500);
    }
});
