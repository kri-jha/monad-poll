import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
    en: {
        translation: {
            "app": {
                "title": "BlitzPoll",
                "description": "High-velocity decentralized consensus on Monad",
                "connectWallet": "Initialise Uplink",
                "disconnect": "Terminate Uplink",
                "createPoll": "Initiate Signal",
                "loading": "Synchronising...",
                "error": "Transmission Error",
                "success": "Signal Verified"
            },
            "home": {
                "heroTitle": "Global Consensus at",
                "heroHighlight": "Warp Speed",
                "heroSubtitle": "Experience the raw power of Monad Testnet. Parallel execution. Instant finality. Zero friction.",
                "startVoting": "Cast Your Signal",
                "recentPolls": "Active Signals",
                "noPolls": "No signals detected. Initiate the first consensus!",
                "pollCreated": "Signal Initiated Successfully!",
                "voteCast": "Consensus Data Recorded!"
            },
            "create": {
                "title": "Initiate New Consensus",
                "questionPlaceholder": "What data do you seek?",
                "optionPlaceholder": "Vector {{index}}",
                "addOption": "Add Vector",
                "submit": "Execute on Monad",
                "minOptions": "Minimum 2 vectors required"
            },
            "stats": {
                "totalPolls": "Total Concepts",
                "totalVotes": "Consensus Points",
                "liveOnMonad": "Monad Mainframe"
            },
            "settings": {
                "title": "Settings",
                "about": "About",
                "aboutText": "BlitzPoll is a demonstration of high-performance decentralized applications on the Monad blockchain. It leverages Monad's parallel execution for instant voting confirmation.",
                "appearance": "Appearance",
                "language": "Language",
                "theme": {
                    "light": "Light",
                    "dark": "Dark",
                    "system": "System"
                }
            }
        }
    },
    hi: {
        translation: {
            "app": {
                "title": "ब्लिट्जपोल",
                "description": "मोनाड टेस्टनेट पर वास्तविक समय विकेंद्रीकृत मतदान",
                "connectWallet": "वॉलेट कनेक्ट करें",
                "disconnect": "डिस्कनेक्ट करें",
                "createPoll": "पोल बनाएं",
                "loading": "लोड हो रहा है...",
                "error": "त्रुटि",
                "success": "सफलता"
            },
            "home": {
                "heroTitle": "विकेंद्रीकृत मतदान",
                "heroHighlight": "बिजली की गति से",
                "heroSubtitle": "वास्तविक समय, गैस-कुशल और सुरक्षित मतदान के साथ मोनाड टेस्टनेट की शक्ति का अनुभव करें।",
                "startVoting": "मतदान शुरू करें",
                "recentPolls": "हालिया पोल",
                "noPolls": "कोई पोल नहीं मिला। पहला बनाने वाले बनें!",
                "pollCreated": "पोल सफलतापूर्वक बनाया गया!",
                "voteCast": "वोट सफलतापूर्वक डाला गया!"
            },
            "create": {
                "title": "एक पोल बनाएं",
                "questionPlaceholder": "आप क्या पूछना चाहेंगे?",
                "optionPlaceholder": "विकल्प {{index}}",
                "addOption": "विकल्प जोड़ें",
                "submit": "पोल बनाएं",
                "minOptions": "कम से कम 2 विकल्पों की आवश्यकता है"
            },
            "stats": {
                "totalPolls": "कुल पोल",
                "totalVotes": "कुल वोट",
                "liveOnMonad": "मोनाड पर लाइव"
            },
            "settings": {
                "title": "सेटिंग्स",
                "about": "के बारे में",
                "aboutText": "ब्लिट्जपोल मोनाड ब्लॉकचेन पर उच्च-प्रदर्शन विकेंद्रीकृत अनुप्रयोगों का एक प्रदर्शन है। यह तत्काल वोट पुष्टि के लिए मोनाड के समानांतर निष्पादन का लाभ उठाता है।",
                "appearance": "दिखावट",
                "language": "भाषा",
                "theme": {
                    "light": "हल्का",
                    "dark": "गहरा",
                    "system": "सिस्टम"
                }
            }
        }
    },
    es: {
        translation: {
            "app": {
                "title": "BlitzPoll",
                "description": "Votación descentralizada en tiempo real en Monad testnet",
                "connectWallet": "Conectar Billetera",
                "disconnect": "Desconectar",
                "createPoll": "Crear Encuesta",
                "loading": "Cargando...",
                "error": "Error",
                "success": "Éxito"
            },
            "home": {
                "heroTitle": "Votación Descentralizada a",
                "heroHighlight": "Velocidad del Rayo",
                "heroSubtitle": "Experimente el poder de Monad Testnet con votación en tiempo real, eficiente en gas y segura.",
                "startVoting": "Comenzar a Votar",
                "recentPolls": "Encuestas Recientes",
                "noPolls": "No se encontraron encuestas. ¡Sé el primero en crear una!",
                "pollCreated": "¡Encuesta creada con éxito!",
                "voteCast": "¡Voto emitido con éxito!"
            },
            "create": {
                "title": "Crear una Encuesta",
                "questionPlaceholder": "¿Qué te gustaría preguntar?",
                "optionPlaceholder": "Opción {{index}}",
                "addOption": "Añadir Opción",
                "submit": "Crear Encuesta",
                "minOptions": "Se requieren al menos 2 opciones"
            },
            "stats": {
                "totalPolls": "Encuestas Totales",
                "totalVotes": "Votos Totales",
                "liveOnMonad": "En vivo en Monad"
            },
            "settings": {
                "title": "Ajustes",
                "about": "Sobre",
                "aboutText": "BlitzPoll es una demostración de aplicaciones descentralizadas de alto rendimiento en la cadena de bloques Monad. Aprovecha la ejecución paralela de Monad para la confirmación instantánea de votos.",
                "appearance": "Apariencia",
                "language": "Idioma",
                "theme": {
                    "light": "Claro",
                    "dark": "Oscuro",
                    "system": "Sistema"
                }
            }
        }
    },
    fr: {
        translation: {
            "app": {
                "title": "BlitzPoll",
                "description": "Sondage décentralisé en temps réel sur Monad testnet",
                "connectWallet": "Connecter le Portefeuille",
                "disconnect": "Déconnecter",
                "createPoll": "Créer un Sondage",
                "loading": "Chargement...",
                "error": "Erreur",
                "success": "Succès"
            },
            "home": {
                "heroTitle": "Sondage Décentralisé à",
                "heroHighlight": "Vitesse de l'Éclair",
                "heroSubtitle": "Découvrez la puissance de Monad Testnet avec un vote en temps réel, économe en gaz et sécurisé.",
                "startVoting": "Commencer à Voter",
                "recentPolls": "Sondages Récents",
                "noPolls": "Aucun sondage trouvé. Soyez le premier à en créer un !",
                "pollCreated": "Sondage créé avec succès !",
                "voteCast": "Vote enregistré avec succès !"
            },
            "create": {
                "title": "Créer un Sondage",
                "questionPlaceholder": "Que souhaitez-vous demander ?",
                "optionPlaceholder": "Option {{index}}",
                "addOption": "Ajouter une Option",
                "submit": "Créer un Sondage",
                "minOptions": "Au moins 2 options sont requises"
            },
            "stats": {
                "totalPolls": "Total des Sondages",
                "totalVotes": "Total des Votes",
                "liveOnMonad": "En direct sur Monad"
            },
            "settings": {
                "title": "Paramètres",
                "about": "À propos",
                "aboutText": "BlitzPoll est une démonstration d'applications décentralisées haute performance sur la blockchain Monad. Il exploite l'exécution parallèle de Monad pour une confirmation instantanée des votes.",
                "appearance": "Apparence",
                "language": "Langue",
                "theme": {
                    "light": "Clair",
                    "dark": "Sombre",
                    "system": "Système"
                }
            }
        }
    }
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false // react already safes from xss
        }
    });

export default i18n;
