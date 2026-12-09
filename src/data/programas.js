// Datos confirmados para la versión 2. Las rutas son relativas a public.
const programas = [
    {
        id: 1,
        slug: "luzu-te-activa",
        nombre: "LUZU Te Activa",
        tipo: "en-vivo",
        dias: ["lunes", "martes", "miercoles", "jueves", "viernes"],
        inicio: "06:50",
        fin: "07:00",
        instagram: "https://www.instagram.com/luzuteactiva/",
        integrantes: [
            {
                id: "lucas-ortega",
                nombre: "Lucas Ortega",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/lucas-ortega.webp",
                    sinFondo: null,
                },
            },
        ],
        integrantesPendientes: false,
        imagenes: {
            logo: "v2/programas/luzu-te-activa/logo-luzu-te-activa-v2.webp",
            banner: "v2/programas/luzu-te-activa/banner-luzu-te-activa-v2.webp",
            elenco: "v2/programas/luzu-te-activa/elenco-luzu-te-activa-v2.webp",
            heroDesktop: "v2/programas/luzu-te-activa/hero-desktop-luzu-te-activa-v2.webp",
            heroMobile: "v2/programas/luzu-te-activa/hero-mobile-luzu-te-activa-v2.webp",
        },
    },
    {
        id: 2,
        slug: "fm-luzu",
        nombre: "FM LUZU",
        tipo: "en-vivo",
        dias: ["lunes", "martes", "miercoles", "jueves", "viernes"],
        inicio: "07:00",
        fin: "08:00",
        instagram: "https://www.instagram.com/fmluzu_/",
        integrantes: [
            {
                id: "cris-vanadia",
                nombre: "Cristian Vanadía",
                apodo: "Cris",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/cristian-vanadia-cris.webp",
                    sinFondo: null,
                },
            },
        ],
        integrantesPendientes: false,
        imagenes: {
            logo: "v2/programas/fm-luzu/logo-fm-luzu-v2.webp",
            banner: "v2/programas/fm-luzu/banner-fm-luzu-v2.webp",
            elenco: "v2/programas/fm-luzu/elenco-fm-luzu-v2.webp",
            heroDesktop: "v2/programas/fm-luzu/hero-desktop-fm-luzu-v2.webp",
            heroMobile: "v2/programas/fm-luzu/hero-mobile-fm-luzu-v2.webp",
        },
    },
    {
        id: 3,
        slug: "antes-que-nadie",
        nombre: "Antes Que Nadie",
        tipo: "en-vivo",
        dias: ["lunes", "martes", "miercoles", "jueves", "viernes"],
        inicio: "08:00",
        fin: "10:00",
        instagram: "https://www.instagram.com/antesquenadie__/",
        integrantes: [
            {
                id: "diego-leuco",
                nombre: "Diego Leuco",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/diego-leuco.webp",
                    sinFondo: null,
                },
            },
            {
                id: "el-trinche",
                nombre: "Martín Dardik",
                apodo: "El Trinche",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/martin-drinck-trinche.webp",
                    sinFondo: null,
                },
            },
            {
                id: "yoyi-francella",
                nombre: "Johanna Francella",
                apodo: "Yoyi",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/johanna-francella-yoyi.webp",
                    sinFondo: null,
                },
            },
            {
                id: "mica-vazquez",
                nombre: "Micaela Vázquez",
                apodo: "Mica",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/micaela-vazquez-mica.webp",
                    sinFondo: null,
                },
            },
        ],
        integrantesPendientes: false,
        imagenes: {
            logo: "v2/programas/antes-que-nadie/logo-antes-que-nadie-v2.webp",
            banner: "v2/programas/antes-que-nadie/banner-antes-que-nadie-v2.webp",
            elenco: "v2/programas/antes-que-nadie/elenco-antes-que-nadie-v2.webp",
            heroDesktop: "v2/programas/antes-que-nadie/hero-desktop-antes-que-nadie-v2.webp",
            heroMobile: "v2/programas/antes-que-nadie/hero-mobile-antes-que-nadie-v2.webp",
        },
    },
    {
        id: 4,
        slug: "nadie-dice-nada",
        nombre: "Nadie Dice Nada",
        tipo: "en-vivo",
        dias: ["lunes", "martes", "miercoles", "jueves", "viernes"],
        inicio: "10:00",
        fin: "12:30",
        instagram: "https://www.instagram.com/nadiedicenada/",
        integrantes: [
            {
                id: "nico-occhiato",
                nombre: "Nicolás Occhiato",
                apodo: "Nico",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/nicolas-occhiato-nico.webp",
                    sinFondo: null,
                },
            },
            {
                id: "flor-jazmin-pena",
                nombre: "Flor Jazmín Peña",
                apodo: "Flor",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/flor-jazmin-peña-flor.webp",
                    sinFondo: null,
                },
            },
            {
                id: "momi-giardina",
                nombre: "Romina Giardina",
                apodo: "Momi",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/romina-giardina-momi.webp",
                    sinFondo: null,
                },
            },
            {
                id: "santi-talledo",
                nombre: "Santiago Talledo",
                apodo: "Santi",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/santiago-talledo-santi.webp",
                    sinFondo: null,
                },
            },
            {
                id: "martin-garabal",
                nombre: "Martín Garabal",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/martin-garabal.webp",
                    sinFondo: null,
                },
            },
            {
                id: "angela-torres",
                nombre: "Ángela Torres",
                apodo: "Angelita",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/angela-torres-angelita.webp",
                    sinFondo: null,
                },
            },
            {
                id: "marcos-giles",
                nombre: "Marcos Giles",
                apodo: "Marcos",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/marcos-giles-marcos.webp",
                    sinFondo: null,
                },
            },
        ],
        integrantesPendientes: false,
        imagenes: {
            logo: "v2/programas/nadie-dice-nada/logo-nadie-dice-nada-v2.webp",
            banner: "v2/programas/nadie-dice-nada/banner-nadie-dice-nada-v2.webp",
            elenco: "v2/programas/nadie-dice-nada/elenco-nadie-dice-nada-v2.webp",
            heroDesktop: "v2/programas/nadie-dice-nada/hero-desktop-nadie-dice-nada-v2.webp",
            heroMobile: "v2/programas/nadie-dice-nada/hero-mobile-nadie-dice-nada-v2.webp",
        },
    },
    {
        id: 5,
        slug: "un-mediodia-mejor",
        nombre: "Un Mediodía Mejor",
        tipo: "en-vivo",
        dias: ["lunes", "martes", "miercoles", "jueves", "viernes"],
        inicio: "12:30",
        fin: "13:30",
        instagram: "https://www.instagram.com/unmediodiamejor/",
        integrantes: [
            {
                id: "pollo-alvarez",
                nombre: "Joaquín Álvarez",
                apodo: "El Pollo",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/joaquin-alvarez-el-pollo.webp",
                    sinFondo: null,
                },
            },
            {
                id: "mica-vazquez",
                nombre: "Micaela Vázquez",
                apodo: "Mica",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/micaela-vazquez-mica.webp",
                    sinFondo: null,
                },
            },
        ],
        integrantesPendientes: false,
        imagenes: {
            logo: null,
            banner: null,
            elenco: null,
            heroDesktop: null,
            heroMobile: null,
        },
    },
    {
        id: 6,
        slug: "patria-y-familia",
        nombre: "Patria y Familia",
        tipo: "en-vivo",
        dias: ["lunes", "martes", "miercoles", "jueves", "viernes"],
        inicio: "13:30",
        fin: "15:30",
        instagram: "https://www.instagram.com/patriayfamilia_/",
        integrantes: [
            {
                id: "fede-popgold",
                nombre: "Fede Barriero",
                apodo: "Popgold",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/federico-bareiro-fede-popgold.webp",
                    sinFondo: null,
                },
            },
            {
                id: "anita-esposito",
                nombre: "Ana Laura Espósito",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/ana-espocito-anita.webp",
                    sinFondo: null,
                },
                apodo: "Anita",
            },
            {
                id: "lucas-spadafora",
                nombre: "Lucas Spadafora",
                apodo: "La Garza",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/lucas-spadafora-la-garza.webp",
                    sinFondo: null,
                },
            },
            {
                id: "camila-mayan",
                nombre: "Camila Mayan",
                apodo: "Cami",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/camila-mayan-cami.webp",
                    sinFondo: null,
                },
            },
            {
                id: "julieta-castro",
                nombre: "Julieta Castro",
                apodo: "Juli",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/julieta-castro-juli.webp",
                    sinFondo: null,
                },
            },
            {
                id: "daniela-celis",
                nombre: "Daniela Celis",
                apodo: "Pestañela",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/daniela-celis-pestañela.webp",
                    sinFondo: null,
                },
            },
            {
                id: "agustin-rodriguez",
                nombre: "Agustín Rodríguez",
                apodo: "Agusneta",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/agustin-rodriguez-panceta-agustneta.webp",
                    sinFondo: null,
                },
            },
        ],
        integrantesPendientes: true,
        imagenes: {
            logo: "v2/programas/patria-y-familia/logo-patria-y-familia-v2.webp",
            banner: "v2/programas/patria-y-familia/banner-patria-y-familia-v2.webp",
            elenco: "v2/programas/patria-y-familia/elenco-patria-y-familia-v2.webp",
            heroDesktop: "v2/programas/patria-y-familia/hero-desktop-patria-y-familia-v2.webp",
            heroMobile: "v2/programas/patria-y-familia/hero-mobile-patria-y-familia-v2.webp",
        },
    },
    {
        id: 7,
        slug: "se-fue-larga",
        nombre: "Se Fue Larga",
        tipo: "en-vivo",
        dias: ["lunes", "martes", "miercoles", "jueves", "viernes"],
        inicio: "15:30",
        fin: "17:30",
        instagram: "https://www.instagram.com/sefuelarga/",
        integrantes: [
            {
                id: "ferbo",
                nombre: "Fermín Bo",
                apodo: "Ferbo",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/fermin-bo-ferbo.webp",
                    sinFondo: null,
                },
            },
            {
                id: "domi-faena",
                nombre: "Dominique Faena",
                apodo: "Domi",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/dominique-faena-domi.webp",
                    sinFondo: null,
                },
            },
            {
                id: "belen-negri",
                nombre: "Belén Negri",
                apodo: "La Chilena",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/belen-negri-la-chilena.webp",
                    sinFondo: null,
                },
            },
            {
                id: "lucas-lezin",
                nombre: "Lucas Lezin",
                apodo: "Luqui",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/lucas-lezin-luqui.webp",
                    sinFondo: null,
                },
            },
            {
                id: "teo-delia",
                nombre: "Teo D'Elía",
                apodo: "Teo",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/teo-d'elia-teo.webp",
                    sinFondo: null,
                },
            },
        ],
        integrantesPendientes: false,
        imagenes: {
            logo: "v2/programas/se-fue-larga/logo-se-fue-larga-v2.webp",
            banner: "v2/programas/se-fue-larga/banner-se-fue-larga-v2.webp",
            elenco: "v2/programas/se-fue-larga/elenco-se-fue-larga-v2.webp",
            heroDesktop: "v2/programas/se-fue-larga/hero-desktop-se-fue-larga-v2.webp",
            heroMobile: "v2/programas/se-fue-larga/hero-mobile-se-fue-larga-v2.webp",
        },
    },
    {
        id: 8,
        slug: "fm-luzu-al-atardecer",
        nombre: "FM LUZU",
        tipo: "en-vivo",
        dias: ["lunes", "martes", "miercoles", "jueves", "viernes"],
        inicio: "17:30",
        fin: "18:30",
        instagram: "https://www.instagram.com/fmluzu_/",
        integrantes: [
            {
                id: "cris-vanadia",
                nombre: "Cristian Vanadía",
                apodo: "Cris",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/cristian-vanadia-cris.webp",
                    sinFondo: null,
                },
            },
        ],
        integrantesPendientes: false,
        imagenes: {
            logo: "v2/programas/fm-luzu-al-atardecer/logo-fm-luzu-al-atardecer-v2.webp",
            banner: "v2/programas/fm-luzu-al-atardecer/banner-fm-luzu-al-atardecer-v2.webp",
            elenco: "v2/programas/fm-luzu-al-atardecer/elenco-fm-luzu-al-atardecer-v2.webp",
            heroDesktop: "v2/programas/fm-luzu-al-atardecer/hero-desktop-fm-luzu-al-atardecer-v2.webp",
            heroMobile: "v2/programas/fm-luzu-al-atardecer/hero-mobile-fm-luzu-al-atardecer-v2.webp",
        },
    },
    {
        id: 9,
        slug: "la-novela",
        nombre: "La Novela",
        tipo: "en-vivo",
        dias: ["lunes", "miercoles"],
        inicio: "18:30",
        fin: "20:00",
        instagram: "https://www.instagram.com/lanovela__/",
        integrantes: [
            {
                id: "carina-zampini",
                nombre: "Carina Zampini",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/cina-zampini.webp",
                    sinFondo: null,
                },
            },
            {
                id: "diego-castro",
                nombre: "Diego Castro",
                apodo: "La Castro",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/diego-castro-la-castro.webp",
                    sinFondo: null,
                },
            },
            {
                id: "gabriel-schultz",
                nombre: "Gabriel Schultz",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/gabriel-schultz.webp",
                    sinFondo: null,
                },
            },
            {
                id: "agustin-battioni",
                nombre: "Agustín Battioni",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/agustin-battioni.webp",
                    sinFondo: null,
                },
            },
        ],
        integrantesPendientes: true,
        imagenes: {
            logo: "v2/programas/la-novela/logo-la-novela-v2.webp",
            banner: "v2/programas/la-novela/banner-la-novela-v2.webp",
            elenco: "v2/programas/la-novela/elenco-la-novela-v2.webp",
            heroDesktop: "v2/programas/la-novela/hero-desktop-la-novela-v2.webp",
            heroMobile: "v2/programas/la-novela/hero-mobile-la-novela-v2.webp",
        },
    },
    {
        id: 10,
        slug: "los-del-fondo",
        nombre: "Los del Fondo",
        tipo: "en-vivo",
        dias: ["martes"],
        inicio: "18:30",
        fin: "20:00",
        instagram: "https://www.instagram.com/losdelfondoluzu/",
        integrantes: [
            {
                id: "pollo-alvarez",
                nombre: "Joaquín Álvarez",
                apodo: "El Pollo",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/joaquin-alvarez-el-pollo.webp",
                    sinFondo: null,
                },
            },
            {
                id: "jose-gimenez-zapiola",
                nombre: "José Giménez Zapiola",
                apodo: "El Purre",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/jose-giménez-zapiola-el-purre.webp",
                    sinFondo: null,
                },
            },
        ],
        integrantesPendientes: false,
        imagenes: {
            logo: "v2/programas/los-del-fondo/logo-los-del-fondo-v2.webp",
            banner: "v2/programas/los-del-fondo/banner-los-del-fondo-v2.webp",
            elenco: "v2/programas/los-del-fondo/elenco-los-del-fondo-v2.webp",
            heroDesktop: "v2/programas/los-del-fondo/hero-desktop-los-del-fondo-v2.webp",
            heroMobile: "v2/programas/los-del-fondo/hero-mobile-los-del-fondo-v2.webp",
        },
    },
    {
        id: 11,
        slug: "los-no-talentos",
        nombre: "Los No Talentos",
        tipo: "en-vivo",
        dias: ["jueves"],
        inicio: "18:30",
        fin: "19:30",
        instagram: "https://www.instagram.com/losnotalentos/",
        integrantes: [
            {
                id: "tati-roust",
                nombre: "Tatiana Roust",
                apodo: "Tati",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/tatiana-roust-tati.webp",
                    sinFondo: null,
                },
            },
            {
                id: "santino-marziotta",
                nombre: "Santino Marziotta",
                apodo: "El Turro",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/santino-marziotta-el-turro.webp",
                    sinFondo: null,
                },
            },
            {
                id: "ignacio-diaz",
                nombre: "Ignacio Díaz",
                apodo: "El Pulpo",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/ignacio-diaz-el-pulpo.webp",
                    sinFondo: null,
                },
            },
            {
                id: "luana-annichini",
                nombre: "Luana Anichini Calderón",
                apodo: "La Gurisa",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/luana-anichini-calderon-la-gurisa.webp",
                    sinFondo: null,
                },
            },
        ],
        integrantesPendientes: true,
        imagenes: {
            logo: "v2/programas/los-no-talentos/logo-los-no-talentos-v2.webp",
            banner: "v2/programas/los-no-talentos/banner-los-no-talentos-v2.webp",
            elenco: "v2/programas/los-no-talentos/elenco-los-no-talentos-v2.webp",
            heroDesktop: "v2/programas/los-no-talentos/hero-desktop-los-no-talentos-v2.webp",
            heroMobile: "v2/programas/los-no-talentos/hero-mobile-los-no-talentos-v2.webp",
        },
    },
    {
        id: 12,
        slug: "un-sabado-mejor",
        nombre: "Un Sábado Mejor",
        tipo: "en-vivo",
        dias: ["sabado"],
        inicio: "09:00",
        fin: "11:00",
        instagram: "https://www.instagram.com/unsabadomejor/",
        integrantes: [
            {
                id: "pollo-alvarez",
                nombre: "Joaquín Álvarez",
                apodo: "El Pollo",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/joaquin-alvarez-el-pollo.webp",
                    sinFondo: null,
                },
            },
            {
                id: "tati-roust",
                nombre: "Tatiana Roust",
                apodo: "Tati",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/tatiana-roust-tati.webp",
                    sinFondo: null,
                },
            },
        ],
        integrantesPendientes: false,
        imagenes: {
            logo: "v2/programas/un-sabado-mejor/logo-un-sabado-mejor-v2.webp",
            banner: "v2/programas/un-sabado-mejor/banner-un-sabado-mejor-v2.webp",
            elenco: "v2/programas/un-sabado-mejor/elenco-un-sabado-mejor-v2.webp",
            heroDesktop: "v2/programas/un-sabado-mejor/hero-desktop-un-sabado-mejor-v2.webp",
            heroMobile: "v2/programas/un-sabado-mejor/hero-mobile-un-sabado-mejor-v2.webp",
        },
    },
    {
        id: 13,
        slug: "plp",
        nombre: "PLP",
        tipo: "en-vivo",
        dias: ["sabado"],
        inicio: "11:00",
        fin: "13:00",
        instagram: "https://www.instagram.com/lacmdeplp/",
        integrantes: [
            {
                id: "flor-jazmin-pena",
                nombre: "Flor Jazmín Peña",
                apodo: "Flor",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/flor-jazmin-peña-flor.webp",
                    sinFondo: null,
                },
            },
            {
                id: "anita-esposito",
                nombre: "Ana Laura Espósito",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/ana-espocito-anita.webp",
                    sinFondo: null,
                },
                apodo: "Anita",
            },
            {
                id: "la-joaqui",
                nombre: "Joaquinha Lerena de la Riva",
                apodo: "La Joaqui",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/joaquinha-lerena-de-la-riva-la-joaqui.webp",
                    sinFondo: null,
                },
            },
        ],
        integrantesPendientes: false,
        imagenes: {
            logo: "v2/programas/plp/logo-plp-v2.webp",
            banner: "v2/programas/plp/banner-plp-v2.webp",
            elenco: "v2/programas/plp/elenco-plp-v2.webp",
            heroDesktop: "v2/programas/plp/hero-desktop-plp-v2.webp",
            heroMobile: "v2/programas/plp/hero-mobile-plp-v2.webp",
        },
    },
    {
        id: 14,
        slug: "tarde-de-amigos",
        nombre: "Tarde de Amigos",
        tipo: "en-vivo",
        dias: ["sabado"],
        inicio: "13:00",
        fin: "14:00",
        instagram: "https://www.instagram.com/tardedeamigosbot/",
        integrantes: [
            {
                id: "luana-annichini",
                nombre: "Luana Anichini Calderón",
                apodo: "La Gurisa",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/luana-anichini-calderon-la-gurisa.webp",
                    sinFondo: null,
                },
            },
            {
                id: "evitta-luna",
                nombre: "Evitta Luna",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/evitta-luna.webp",
                    sinFondo: null,
                },
            },
            {
                id: "teo-podolsky",
                nombre: "Teo Podolsky",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/teo-podolsky.webp",
                    sinFondo: null,
                },
            },
            {
                id: "juan-cottet",
                nombre: "Juan Cottet",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/juan-cottet.webp",
                    sinFondo: null,
                },
            },
        ],
        integrantesPendientes: false,
        imagenes: {
            logo: "v2/programas/tarde-de-amigos/logo-tarde-de-amigos-v2.webp",
            banner: "v2/programas/tarde-de-amigos/banner-tarde-de-amigos-v2.webp",
            elenco: null,
            heroDesktop: null,
            heroMobile: null,
        },
    },
    {
        id: 15,
        slug: "flasheando-secuencia",
        nombre: "Flasheando Secuencia",
        tipo: "on-demand",
        categoria: "Humor y entretenimiento",
        instagram: "https://www.instagram.com/flashandosecuencia__/",
        integrantes: [
            {
                id: "nachito-saralegui",
                nombre: "Ignacio Saralegui",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/nacho-saralegui-nachito.webp",
                    sinFondo: null,
                },
                apodo: "Nachito",
            },
            {
                id: "fran-gomez",
                nombre: "Franco Gomes",
                apodo: "Fran",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/franco-gomez-fran.webp",
                    sinFondo: null,
                },
            },
        ],
        integrantesPendientes: false,
        imagenes: {
            logo: "v2/programas/flasheando-secuencia/logo-flasheando-secuencia-v2.webp",
            banner: "v2/programas/flasheando-secuencia/banner-flasheando-secuencia-v2.webp",
            elenco: "v2/programas/flasheando-secuencia/elenco-flasheando-secuencia-v2.webp",
            heroDesktop: "v2/programas/flasheando-secuencia/hero-desktop-flasheando-secuencia-v2.webp",
            heroMobile: "v2/programas/flasheando-secuencia/hero-mobile-flasheando-secuencia-v2.webp",
        },
    },
    {
        id: 16,
        slug: "algo-de-musica",
        nombre: "Algo de Música",
        tipo: "on-demand",
        categoria: "Música y entrevistas",
        instagram: "https://www.instagram.com/algodemusica__/",
        integrantes: [
            {
                id: "karina-la-princesita",
                nombre: "Karina Jésica Tejeda",
                apodo: "La Princesita",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/karina-princesita.webp",
                    sinFondo: null,
                },
            },
        ],
        integrantesPendientes: false,
        imagenes: {
            logo: "v2/programas/algo-de-musica/logo-algo-de-musica-v2.webp",
            banner: "v2/programas/algo-de-musica/banner-algo-de-musica-v2.webp",
            elenco: "v2/programas/algo-de-musica/elenco-algo-de-musica-v2.webp",
            heroDesktop: "v2/programas/algo-de-musica/hero-desktop-algo-de-musica-v2.webp",
            heroMobile: "v2/programas/algo-de-musica/hero-mobile-algo-de-musica-v2.webp",
        },
    },
    {
        id: 17,
        slug: "edicion-especial",
        nombre: "Edición Especial",
        tipo: "on-demand",
        categoria: "Humor y sketches",
        instagram: "https://www.instagram.com/edicionespecial__/",
        integrantes: [
            {
                id: "martin-garabal",
                nombre: "Martín Garabal",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/martin-garabal.webp",
                    sinFondo: null,
                },
            },
        ],
        integrantesPendientes: true,
        imagenes: {
            logo: "v2/programas/edicion-especial/logo-edicion-especial-v2.webp",
            banner: "v2/programas/edicion-especial/banner-edicion-especial-v2.webp",
            elenco: "v2/programas/edicion-especial/elenco-edicion-especial-v2.webp",
            heroDesktop: "v2/programas/edicion-especial/hero-desktop-edicion-especial-v2.webp",
            heroMobile: "v2/programas/edicion-especial/hero-mobile-edicion-especial-v2.webp",
        },
    },
    {
        id: 18,
        slug: "luzu-kids",
        nombre: "LUZU Kids",
        tipo: "on-demand",
        categoria: "Entretenimiento infantil",
        instagram: "https://www.instagram.com/luzu.kids/",
        integrantes: [
            {
                id: "nico-occhiato",
                nombre: "Nicolás Occhiato",
                apodo: "Nico",
                fotos: {
                    conFondo: "v2/integrantes/con-fondo/nicolas-occhiato-nico.webp",
                    sinFondo: null,
                },
            },
        ],
        integrantesPendientes: false,
        imagenes: {
            logo: "v2/programas/luzu-kids/logo-luzu-kids-v2.webp",
            banner: "v2/programas/luzu-kids/banner-luzu-kids-v2.webp",
            elenco: "v2/programas/luzu-kids/elenco-luzu-kids-v2.webp",
            heroDesktop: "v2/programas/luzu-kids/hero-desktop-luzu-kids-v2.webp",
            heroMobile: "v2/programas/luzu-kids/hero-mobile-luzu-kids-v2.webp",
        },
    },
]

export default programas
