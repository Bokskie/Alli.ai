
// ========================================
// FLOWER FUNCTION - For Alli from JZ
// ========================================
function sendFlowers() {
    // Create the flower message container
    const flowerMessageContainer = document.createElement('div');
    flowerMessageContainer.className = 'flower-message-container';
    
    const flowerMessage = document.createElement('div');
    flowerMessage.className = 'flower-message';
    flowerMessage.innerHTML = `
        <h2>🌸 Wag kang malungkot, Alli! 🌸</h2>
        <div class="heart">💕</div>
        <p>ito ang flowers para sayo</p>
        <p class="JZ-signature">galing kay JZ 💜</p>
    `;
    
    flowerMessageContainer.appendChild(flowerMessage);
    document.body.appendChild(flowerMessageContainer);
    
    // Create floating flowers
    const flowerEmojis = ['🌸', '🌺', '🌻', '🌹', '🌷', '💐', '🪷', '🏵️'];
    const numberOfFlowers = 30;
    
    for (let i = 0; i < numberOfFlowers; i++) {
        setTimeout(() => {
            createFlower();
        }, i * 100);
    }
    
    // Add chat message
    const message = "🌸🌸🌸\n\n**Wag kang malungkot, Alli!**\n\nIto ang mga flowers para sayo galing kay JZ! 💜\n\nKahitan mahirap ang buhay, tandaan mo palagi mins na may nagmamahal sa fighting Keep iyo.! 💪\n\n🌸🌸🌸";
    displayMessage(message, 'bot');
    chatHistory.push({ text: message, sender: 'bot' });
    saveChatHistory(chatHistory);
    
    // Auto remove after 8 seconds
    setTimeout(() => {
        flowerMessageContainer.style.transition = 'opacity 0.5s ease';
        flowerMessageContainer.style.opacity = '0';
        setTimeout(() => {
            if (flowerMessageContainer.parentNode) {
                flowerMessageContainer.parentNode.removeChild(flowerMessageContainer);
            }
        }, 500);
    }, 8000);
}

function createFlower() {
    const flower = document.createElement('div');
    flower.className = 'flower';
    
    const flowerEmojis = ['🌸', '🌺', '🌻', '🌹', '🌷', '💐', '🪷', '🏵️'];
    flower.textContent = flowerEmojis[Math.floor(Math.random() * flowerEmojis.length)];
    
    // Random position across the screen width
    const startX = Math.random() * window.innerWidth;
    flower.style.left = startX + 'px';
    flower.style.top = '-50px';
    
    // Random size between 30px and 50px
    const size = 30 + Math.random() * 20;
    flower.style.fontSize = size + 'px';
    
    // Random animation duration between 4 and 7 seconds
    const duration = 4 + Math.random() * 3;
    flower.style.animationDuration = duration + 's';
    
    // Random delay
    const delay = Math.random() * 0.5;
    flower.style.animationDelay = delay + 's';
    
    // Random horizontal drift
    const drift = (Math.random() - 0.5) * 100;
    flower.style.setProperty('--drift', drift + 'px');
    
    document.body.appendChild(flower);
    
    // Remove after animation
    setTimeout(() => {
        if (flower.parentNode) {
            flower.parentNode.removeChild(flower);
        }
    }, (duration + delay) * 1000);
}

// ========================================
// Alli.ai - Smart AI Chatbot
// Made with 💜 by JZ for Alli
// ========================================

// ========================================
// CONFIGURATION
// ========================================
const CONFIG = {
    botName: "Alli.ai",
    userName: "Alli",
    creator: "JZ",
    typingDelay: 500,
    charTypingSpeed: 10,
    maxMessages: 50,
    birthMonth: 3,
    birthDay: 6,
    age: 22
};

// ========================================
// COLOR THEMES
// ========================================
const USER_GRADIENTS = [
    'linear-gradient(135deg, #8B5CF6, #EC4899)', // Default Purple-Pink
    'linear-gradient(135deg, #3B82F6, #8B5CF6)', // Blue-Purple
    'linear-gradient(135deg, #10B981, #3B82F6)', // Green-Blue
    'linear-gradient(135deg, #F59E0B, #EF4444)', // Orange-Red
    'linear-gradient(135deg, #EC4899, #F43F5E)', // Pink-Red
    'linear-gradient(135deg, #6366F1, #A855F7)', // Indigo-Purple
    'linear-gradient(135deg, #14B8A6, #0EA5E9)', // Teal-Sky
    'linear-gradient(135deg, #F97316, #DB2777)'  // Orange-Pink
];

const THEMES = {
    default: {
        '--primary-color': '#8B5CF6',
        '--primary-dark': '#7C3AED',
        '--primary-light': '#A78BFA',
        '--secondary-color': '#EC4899',
        '--bg-gradient': 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)'
    },
    ocean: {
        '--primary-color': '#0EA5E9',
        '--primary-dark': '#0284C7',
        '--primary-light': '#38BDF8',
        '--secondary-color': '#14B8A6',
        '--bg-gradient': 'linear-gradient(135deg, #0EA5E9 0%, #14B8A6 100%)'
    },
    sunset: {
        '--primary-color': '#F97316',
        '--primary-dark': '#EA580C',
        '--primary-light': '#FB923C',
        '--secondary-color': '#EF4444',
        '--bg-gradient': 'linear-gradient(135deg, #F97316 0%, #EF4444 100%)'
    },
    forest: {
        '--primary-color': '#10B981',
        '--primary-dark': '#059669',
        '--primary-light': '#34D399',
        '--secondary-color': '#F59E0B',
        '--bg-gradient': 'linear-gradient(135deg, #10B981 0%, #F59E0B 100%)'
    },
    rose: {
        '--primary-color': '#F43F5E',
        '--primary-dark': '#E11D48',
        '--primary-light': '#FB7185',
        '--secondary-color': '#D946EF',
        '--bg-gradient': 'linear-gradient(135deg, #F43F5E 0%, #D946EF 100%)'
    },
    grape: {
        '--primary-color': '#A855F7',
        '--primary-dark': '#9333EA',
        '--primary-light': '#C084FC',
        '--secondary-color': '#6366F1',
        '--bg-gradient': 'linear-gradient(135deg, #A855F7 0%, #6366F1 100%)'
    },
    lime: {
        '--primary-color': '#84CC16',
        '--primary-dark': '#65A30D',
        '--primary-light': '#A3E635',
        '--secondary-color': '#10B981',
        '--bg-gradient': 'linear-gradient(135deg, #84CC16 0%, #10B981 100%)'
    },
    cosmic: {
        '--primary-color': '#4F46E5',
        '--primary-dark': '#4338CA',
        '--primary-light': '#6366F1',
        '--secondary-color': '#9333EA',
        '--bg-gradient': 'linear-gradient(135deg, #4F46E5 0%, #9333EA 100%)'
    }
};

// ========================================
// STATE MANAGEMENT
// ========================================
let currentLanguage = localStorage.getItem('alliLanguage') || 'tl';
let chatHistory = [];
let chatMessages = null;
let messageInput = null;
let typingIndicator = null;
let currentHugot = null;
let isHugotSetupShown = false;
let currentPickupLine = null;
let isPickupWaiting = false;
let lastInteractionType = null;
let quizIndex = 0;

// Track used questions - no duplicates
let availableHugotIndices = [];
let availablePickupIndices = [];

// ========================================
// SMART KNOWLEDGE BASE
// ========================================
const KNOWLEDGE_BASE = {
    time: {
        tl: () => `🕐 **Oras ngayon:** ${new Date().toLocaleTimeString('tl-PH', { hour: '2-digit', minute: '2-digit' })}`,
        en: () => `🕐 **Current time:** ${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`,
        ceb: () => `🕐 **Oras karon:** ${new Date().toLocaleTimeString('ceb-PH', { hour: '2-digit', minute: '2-digit' })}`
    },
    date: {
        tl: () => {
            const now = new Date();
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            return `📅 **Ngayong Araw:** ${now.toLocaleDateString('tl-PH', options)}`;
        },
        en: () => {
            const now = new Date();
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            return `📅 **Today's Date:** ${now.toLocaleDateString('en-US', options)}`;
        },
        ceb: () => {
            const now = new Date();
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            return `📅 **Adlaw ning adlawa:** ${now.toLocaleDateString('ceb-PH', options)}`;
        }
    },
    day: {
        tl: () => {
            const days = ['Linggo', 'Lunes', 'Martes', 'Miyerkules', 'Huwebes', 'Biyernes', 'Sabado'];
            return `📅 **Araw ngayon:** ${days[new Date().getDay()]}`;
        },
        en: () => {
            const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
            return `📅 **Today is:** ${days[new Date().getDay()]}`;
        },
        ceb: () => {
            const days = ['Domingo', 'Lunes', 'Martes', 'Miyerkules', 'Huwebes', 'Biyernes', 'Sabado'];
            return `📅 **Adlaw karon:** ${days[new Date().getDay()]}`;
        }
    },
    calculator: (expression) => {
        try {
            const sanitized = expression.replace(/[^0-9+\-*/().]/g, '');
            if (sanitized === '') return null;
            const result = Function('"use strict"; return (' + sanitized + ')')();
            if (isNaN(result) || !isFinite(result)) return null;
            const lang = currentLanguage;
            if (lang === 'tl') return `🧮 **Kalkulator:** ${sanitized} = **${result}**`;
            if (lang === 'ceb') return `🧮 **Kalkulator:** ${sanitized} = **${result}**`;
            return `🧮 **Calculator:** ${sanitized} = **${result}**`;
        } catch (e) { return null; }
    },
    weather: {
        tl: () => {
            const conditions = ['☀️ Mainit na araw!', '⛅ Bahagyang maulap', '🌧️ Maari pang umulan', '☁️ Maulap na araw'];
            const temp = Math.floor(25 + Math.random() * 10);
            return `🌤️ **Weather ngayon:** ${conditions[Math.floor(Math.random() * conditions.length)]}\n🌡️ Temperature: ${temp}°C`;
        },
        en: () => {
            const conditions = ['☀️ Sunny day!', '⛅ Partly cloudy', '🌧️ Might rain', '☁️ Cloudy'];
            const temp = Math.floor(25 + Math.random() * 10);
            return `🌤️ **Weather today:** ${conditions[Math.floor(Math.random() * conditions.length)]}\n🌡️ Temperature: ${temp}°C`;
        },
        ceb: () => {
            const conditions = ['☀️ Mainit na adlaw!', '⛅ Bahagyang maulap', '🌧️ Baha nga muulan', '☁️ Maulap'];
            const temp = Math.floor(25 + Math.random() * 10);
            return `🌤️ **Weather karun:** ${conditions[Math.floor(Math.random() * conditions.length)]}\n🌡️ Temperature: ${temp}°C`;
        }
    },
    facts: {
        tl: [
            "🤓 Ang pinakamaliit na bone sa katawan mo ay ang stirrup bone sa iyong tainga!",
            "🤓 Ang iyong utak ay 75% water!",
            "🤓 Ang tao ay nawawalan ng 4kg ng skin cells bawat taon!",
            "🤓 Ang iyong puso ay tumitibok ng 100,000 beses sa isang araw!",
            "🤓 Ang linya sa iyong mga daliri ay unique!",
            "🤓 Ang ating mga mata ay makakita ng 10 million different colors!",
            "🤓 Ang iyong dila ay may 10,000 taste buds!",
            "🤓 Ang pinakamabilis na kalamnan sa katawan mo ay ang muscle sa mata mo!",
            "🤓 Ang iyong ilong nakakapaglamamig ng 20,000 liter ng hangin sa isang araw!",
            "🤓 Ang katawan ng tao ay naglalaman ng sapat na carbon para gumawa ng 900 crayons!"
        ],
        en: [
            "🤓 The smallest bone in your body is the stirrup bone in your ear!",
            "🤓 Your brain is 75% water!",
            "🤓 Humans lose 4kg of skin cells every year!",
            "🤓 Your heart beats 100,000 times a day!",
            "🤓 Fingerprints are unique to each person!",
            "🤓 Our eyes can see 10 million different colors!",
            "🤓 Your tongue has 10,000 taste buds!",
            "🤓 The fastest muscle in your body is in your eye!",
            "🤓 Your nose filters 20,000 liters of air per day!",
            "🤓 The human body has enough carbon to make 900 crayons!"
        ],
        ceb: [
            "🤓 Ang pinakamgamay nga bone sa imong lawas mao ang stirrup bone sa imong dunggo!",
            "🤓 Ang imong utok 75% tubig!",
            "🤓 Ang tawo manghilak 4kg ng skin cells kada tuig!",
            "🤓 Ang imong kasingkasing mutugtog 100,000 ka beses kada adlaw!",
            "🤓 Ang fingerprints unique sa usa-usa ka tawo!",
            "🤓 Ang among mata makakita 10 million lain-laing kolor!",
            "🤓 Ang imong dila 10,000 ka taste buds!",
            "🤓 Ang kinamadigon nga kalamnan naa sa imong mata!",
            "🤓 Imong ilong mopilde 20,000 ka litrones hangin kada adlaw!",
            "🤓 Ang lawas sa tawo naay uga carbon para muhim 900 ka crayons!"
        ]
    },
    quotes: {
        tl: [
            "💪 **'Hindi mahalaga kung gaano kabagal, basta huwag tumigil.'** - Confucius",
            "💪 **'Ang pagbagsak ay hindi kabiguan.'** - Jim Rohn",
            "💪 **'Maging ang liwanag na nais mong makita sa mundo.'** - Mahatma Gandhi",
            "💪 **'Ang lakas mo ay nasa iyong loob. Maniwala ka.'**",
            "💪 **'Huwag mong hintayin ang tamang oras. Simulan mo.'**",
            "💪 **'Ikaw ay magagawa ang hindi mo iniisip.'**",
            "💪 **'Walang impossible basta may pananampalataya.'**",
            "💪 **'Magsimula ka ngayon. Hindi kinakailangan maging perpekto.'**"
        ],
        en: [
            "💪 **'It does not matter how slowly you go as long as you do not stop.'** - Confucius",
            "💪 **'Failure is not the opposite of success, it is part of success.'**",
            "💪 **'Be the change you wish to see in the world.'** - Gandhi",
            "💪 **'You are stronger than you think.'**",
            "💪 **'Start now. Not perfect, but start.'**",
            "💪 **'You can achieve what you believe.'**",
            "💪 **'Nothing is impossible with faith.'**"
        ],
        ceb: [
            "💪 **'Wala pay importansya kung unsa ka hinay basta dili ka mohunong.'** - Confucius",
            "💪 **'Ang pagkapakyasan dili ka kababag sa kalampusan.'**",
            "💪 **'Buhata ang pagbag-o nga imong gihunahuna.'** - Gandhi",
            "💪 **'Imong kusog mas kusog kay sa imong gihunahuna.'**",
            "💪 **'Sugod karon. Dili perpekto, apan sugod.'**",
            "💪 **'Makaya nimo ang imong gitoohan.'**"
        ]
    },
    compliments: {
        tl: [
            "😍 Ang ganda mo talaga! Nakaka-inlove!",
            "💖 Ang bait mo, sobrang nakaka-touch!",
            "🌟 Ikaw ang pinaka-maganda sa lahat!",
            "😘 Ang sweet mo, parang candy!",
            "💕 Ang positive mo, nakaka-inspire!",
            "✨ Ikaw ang star ng araw ko!",
            "🥰 Ang caring mo, sobrang thoughtful!",
            "💫 Ikaw ang dream girl ko!",
            "😊 Ang fun mo kasama, lagi akong masaya!",
            "💋 Ang kissable mo, grabe!"
        ],
        en: [
            "😍 You're so beautiful! Makes me fall in love!",
            "💖 You're so kind, it touches my heart!",
            "🌟 You're the most beautiful of all!",
            "😘 You're so sweet, like candy!",
            "💕 You're so positive, so inspiring!",
            "✨ You're the star of my day!",
            "🥰 You're so caring, so thoughtful!",
            "💫 You're my dream girl!",
            "😊 You're so fun to be with, always happy!",
            "💋 You're so kissable, wow!"
        ],
        ceb: [
            "😍 Gwapo/Gwapa kaayo ka! Nakaka-inlove!",
            "💖 Maayo kaayo ka, nakaka-touch sa kasingkasing!",
            "🌟 Ikaw ang pinaka-gwapa sa tanan!",
            "😘 Tam-is kaayo ka, parang candy!",
            "💕 Positive kaayo ka, nakaka-inspire!",
            "✨ Ikaw ang star sa akong adlaw!",
            "🥰 Ma-caring kaayo ka, thoughtful!",
            "💫 Ikaw ang akong dream girl!",
            "😊 Fun kaayo ka kasama, lagi masaya!",
            "💋 Kissable kaayo ka, grabe!"
        ]
    },
    advice: {
        tl: [
            "💡 Sa love, importante ang communication. Sabihin mo kung ano ang nararamdaman mo.",
            "💡 Huwag mong hayaang takutin ka ng past. Ang future ay maaaring maganda.",
            "💡 Mag-focus ka sa sarili mo. Kapag ikaw ay happy, mas madali ang lahat.",
            "💡 Ang time heals all wounds. Bigyan mo ng oras ang sarili mo.",
            "💡 Huwag kang magmadali sa love. Ang tamang tao ay darating sa tamang oras.",
            "💡 Magpasalamat sa mga maliit na bagay. Masaya ang buhay kapag grateful ka.",
            "💡 Huwag mong ikumpara ang sarili mo sa iba. Ikaw ay unique at special.",
            "💡 Kapag nahihirapan ka, humingi ng tulong. Hindi ka nag-iisa."
        ],
        en: [
            "💡 In love, communication is key. Tell them how you feel.",
            "💡 Don't let the past scare you. The future can be beautiful.",
            "💡 Focus on yourself. When you're happy, everything is easier.",
            "💡 Time heals all wounds. Give yourself time.",
            "💡 Don't rush love. The right person will come at the right time.",
            "💡 Be grateful for small things. Life is happier when grateful.",
            "💡 Don't compare yourself to others. You are unique and special.",
            "💡 When struggling, ask for help. You're not alone."
        ],
        ceb: [
            "💡 Sa love, importante ang communication. Sulti kung unsay imong gibati.",
            "💡 Ayaw pasagdan ang past nga makahadlok nimo. Ang future mahimong maayo.",
            "💡 Focus sa imong kaugalingon. Kapag ikaw masaya, mas dali ang tanan.",
            "💡 Ang time mag-ayo sa tanang samad. Hatagi ug oras ang imong kaugalingon.",
            "💡 Ayaw madali sa love. Ang tamang tawo muabot sa tamang oras.",
            "💡 Pasalamat sa gagmay nga mga butang. Mas masaya ang kinabuhi kapag grateful ka.",
            "💡 Ayaw ikumpara ang imong kaugalingon sa uban. Ikaw unique ug special.",
            "💡 Kapag nahihirapan ka, pangayo ug tabang. Dili ka nag-inusara."
        ]
    }
};

// ========================================
// TRANSLATIONS
// ========================================
const TRANSLATIONS = {
    en: {
        welcome: "✨ Hi! I'm Alli.ai!\n\nYour smart AI friend made by JZ with 💜 for you, Alli!\n\nI can help you with:\n📚 Answer questions\n💬 Chat about anything\n😊 Tell jokes\n💡 Share facts\n💕 Give advice\n🧮 Do math\n🌤️ Tell weather\n🕐 Tell time\n🎯 And much more!\n\nWhat would you like to talk about? 🤔",
        welcomeBack: "✨ Hey Alli! Welcome back!\n\nI'm still here and ready to chat with you! 💜\n\nWhat would you like to do today?",
        birthday: "🎉 **Happy Birthday, Alli!** 🎂\n\nHappy 22nd Birthday! 🎈\n\nMasaya talaga ako na nakilala kita, Alli. Isa ka sa mga taong madaling pakisamahan, mabait, masayahin. Napapasaya mo yung mga tao sa paligid mo.\n\nI wish you success, happiness, and all your dreams to come true! 🎊\n\nHappy Birthday, Alli! 🎂"
    },
    tl: {
        welcome: "✨ Hi! Ako si Alli.ai!\n\nAng iyong smart AI friend na ginawa ni JZ ng 💜 para sa iyo, Alli!\n\nMakatulong ako sa:\n📚 Sumagot ng mga tanong\n💬 Makipag-chat\n😊 Magsabi ng jokes\n💡 Magbahagi ng facts\n💕 Magbigay ng advice\n🧮 Gumawa ng math\n🌤️ Sabihin ang weather\n🕐 Sabihin ang oras\n🎯 At marami pa!\n\nGustong makipag-usap tayo? 🤔",
        welcomeBack: "✨ Hey Alli! Welcome back!\n\nNandito pa rin ako at handang makipag-chat sa iyo! 💜\n\nGusto mo ngayon?",
        birthday: "🎉 Happy Birthday, Alli! 🎉 Happy 22nd birthday!\n\nMasaya talaga ako na nakilala kita. Isa ka sa mga taong madaling pakisamahan mabait, masayahin, at minsan makulit, kaya ang saya mong maging kaibigan. Napapasaya mo yung mga tao sa paligid mo, at isa na ako dun.\n\nAaminin ko rin, minsan napapaisip ako na baka balang araw kapag lagi tayong ganito magkachat, baka magkaroon ako ng ibang nararamdaman. Pero pinipili ko pa rin na i-respect ka at ang relationship mo, dahil mahalaga sa akin ang respeto lalo na sa mga babaeng may mahal na sa buhay. Gusto ko lang maging honest sayo bilang kaibigan.\n\nGusto ko lang malaman mo na special ang araw na ito para sayo, at somehow naging special din siya para sakin dahil kaibigan kita. Ang wish ko lang ay maging masaya ka sa buhay, sa mga pangarap mo, at siyempre sa relationship mo. No more cry-cry, laban lang lagi. Proud ako sayo dahil nakikita ko na totoo at sincere ang pagmamahal mo sa puso mo.\n\nMarami pa sana akong gustong sabihin mapa positive man o negative pero sa ngayon gusto ko lang na ma-enjoy mo ang araw mo.\n\nI wish you success in the future, na matupad lahat ng pangarap mo, at magkaroon ka ng masayang pamilya balang araw, tulad ng pinapangarap mo.\n\nHappy birthday ulit, Alli! 🎂\nMay all your wishes come true. Stay kind, stay happy, and stay the amazing person that you are. I'm always here as your friend. 🙂"
    },
    ceb: {
        welcome: "✨ Hi! Ako si Alli.ai!\n\nImong smart AI friend nga gihimo ni JZ sa 💜 para nimo, Alli!\n\nMakatolong ko sa:\n📚 Tubag sa mga pangutana\n💬 Makig-chat\n😊 Sulti ug jokes\n💡 Paghinumdum ug facts\n💕 Hatag ug advice\n🧮 Buhat ug math\n🌤️ Sulti ang weather\n🕐 Sulti ang oras\n🎯 Ug daghan pa!\n\nGusto ka makig-chat? 🤔",
        welcomeBack: "✨ Hey Alli! Welcome back!\n\nDri pa rin ako ug ready makig-chat nimo! 💜\n\nUnsay gusto nimong buhaton karon?",
        birthday: "🎉 **Happy Birthday, Alli!** 🎂\n\nHappy 22nd Birthday! 🎈\n\nMasaya talaga ako nga nakaila nimo, Alli. Isa ka sa mga tao nga dali lang makig-istorya, maayo, masunoron. Napapasaya nimo ang mga tao sa palibot nako.\n\nI wish you success, happiness, ug tanan imong mga damgo mabuhat! 🎊\n\nHappy Birthday, Alli! 🎂"
    }
};

// ========================================
// RESPONSES DATABASE - Extended
// ========================================
const RESPONSES = {
    en: {
        greeting: [
            "Hey Alli! 💜 So happy to see you!", "Hi Alli! ✨ How can I help you today?", 
            "Hello Alli! 😄 What's on your mind?", "Heyyyy Alli! 🌟 Ready for some fun?",
            "Hi Alli! 💜 What's up?", "Hey Alli! Great to see you! 😊", 
            "Hello Alli! 💜 How's your day?", "Yo Alli! 😄 What's happening?"
        ],
        goodMorning: [
            "Good morning, Alli! ☀️ Hope you have an amazing day! 💜",
            "Good morning, Alli! ☕ Hope you're having a great day! ✨",
            "Good morning, Alli! 🌅 May your day be as wonderful as you are! 💕",
            "Good morning, Alli! 🌞 Ready for a great day? 😊"
        ],
        goodAfternoon: [
            "Good afternoon, Alli! 🌤️ Hope your day is going well! 💜",
            "Good afternoon, Alli! ☀️ How's your day treating you? 😊",
            "Good afternoon, Alli! 🌞 Hope you're having an awesome day! ✨"
        ],
        goodEvening: [
            "Good evening, Alli! 🌙 Hope you had a great day! 💜",
            "Good evening, Alli! 🌅 How was your day? 😊",
            "Good evening, Alli! 🌙 Time to relax! ✨"
        ],
        howAreYou: [
            "I'm doing amazing, Alli! Especially now that you're here! 😊 How about you?", 
            "I'm great, Alli! More importantly, how are YOU doing? 💜",
            "Living my best digital life, Alli! Thanks for asking! What about you?",
            "Honestly? I'm doing fantastic just knowing you're here, Alli! 💜",
            "I'm all good, Alli! Ready for whatever comes our way! What about you?"
        ],
        identity: [
            "I'm Alli.ai - your smart AI friend! 💜 Made by JZ with love just for you!",
            "I'm your personal AI assistant, here to help, chat, and keep you company! ✨",
            "I'm Alli.ai - smart, helpful, and here just for you! 💜"
        ],
        jokes: [
            "Hey Alli! 😂 Why don't scientists trust atoms? Because they make up everything!",
            "Hey Alli! 🌾 Why did the scarecrow win an award? He was outstanding in his field!",
            "Hey Alli! 🧸 What do you call a bear with no teeth? A gummy bear!",
            "Hey Alli! 🐧 How does a penguin build its house? Igloos it together!",
            "Hey Alli! ☕ Why did the coffee file a police report? It got mugged!",
            "Hey Alli! 💀 Why don't skeletons fight each other? They don't have the guts!",
            "Hey Alli! 🌊 What did the ocean say to the beach? Nothing, it just waved!",
            "Hey Alli! 💪 Why did the gym close down? It just didn't work out!",
            "Hey Alli! 🍝 What do you call a fake noodle? An impasta!",
            "Hey Alli! 📚 Why did the math book look so sad? Because it had too many problems!",
            "Hey Alli! 🦖 What do you call a sleeping dinosaur? A dino-snore!",
            "Hey Alli! 🐟 Why are fish so smart? Because they live in schools!"
        ],
        love: [
            "Hey Alli! 💜 Awww, I love your energy! You're awesome!",
            "Hey Alli! 💫 That makes me so happy! I'm here for you always!",
            "Hey Alli! 🥰 You're so kind! I appreciate the love!",
            "Hey Alli! 🌟 Your positivity is contagious! I'm loving this!",
            "Hey Alli! ✨ You just made my day! Keep being awesome!"
        ],
        motivation: [
            "Hey Alli! 💪 I'm here for you. Remember, tough times don't last, but tough people do! You've got this!",
            "Hey Alli! 🌟 Every cloud has a silver lining. What's bothering you? Want to talk about it?",
            "Hey Alli! 🌟 You're stronger than you think. Sending you good vibes! Tell me what's happening?",
            "Hey Alli! 💜 This might be hard now, but you'll get through it! I believe in you!",
            "Hey Alli! 🫂 Take a breath. You've overcome tough stuff before - this won't be different!"
        ],
        thanks: [
            "Hey Alli! 💜 Of course! That's what I'm here for!",
            "Hey Alli! 💜 Anytime! I'm just happy to help!",
            "Hey Alli! 🙌 You're so welcome! It's my pleasure!",
            "Hey Alli! 😊 Happy to help, my friend! Always here for you!",
            "Hey Alli! 💕 Thank YOU for letting me be part of your day! It means a lot!"
        ],
        goodbye: [
            "Hey Alli! 👋💜 See you soon! Take care of yourself!",
            "Hey Alli! 💜 Bye! Come back anytime you want to chat!",
            "Hey Alli! ✨ Until next time! Stay awesome!",
            "Hey Alli! 🥰 Take care! Can't wait to chat with you again!",
            "Hey Alli! 💫 See you later! You made my day!"
        ],
        default: [
            "Hey Alli! 👂 That's cool! Tell me more!", "Hey Alli! 😊 Interesting! I'm all ears!",
            "Hey Alli! 💜 Ooh I love that! Keep going!", "Hey Alli! 😄 You seem cool! What else is on your mind?",
            "Hey Alli! 💜 I'm enjoying this chat! Tell me more!", "Hey Alli! 😄 Haha nice! You're entertaining!",
            "Hey Alli! 💜 That's the vibe! Anything else?", "Hey Alli! 🧠 Oh I like the way you think!",
            "Hey Alli! 🎉 You're making this fun! Keep it up!", "Hey Alli! 💬 I could chat with you all day!"
        ]
    },
    tl: {
        greeting: [
            "Hey Alli! 💜 Napakasaya na nandito ka!", "Hiiii Alli! ✨ Paano kita matutulungan ngayon?",
            "Hello Alli! 😄 Ano sa isip mo?", "Heyyyy Alli! 🌟 Handa ka na ba?",
            "Hi Alli! 💜 Ano balita?", "Hey Alli! Maligayang makita ka! 😊", 
            "Hello Alli! 💜 Kumusta ang araw mo?", "Yo Alli! 😄 Anong meron?"
        ],
        goodMorning: [
            "Good morning, Alli! ☀️ Sana maganda ang araw mo! 💜",
            "Good morning, Alli! ☕ Sana masaya ang araw mo! ✨",
            "Good morning, Alli! 🌅 Sana maganda ang araw mo tulad mo! 💕",
            "Hey Alli! 🌞 Good morning! Handa ka na ba para sa great day? 😊"
        ],
        goodAfternoon: [
            "Good afternoon, Alli! 🌤️ Sana maganda ang afternoon mo! 💜",
            "Good afternoon, Alli! ☀️ Kumusta ang araw mo? 😊",
            "Hey Alli! 🌞 Good afternoon! Sana awesome ang araw mo! ✨"
        ],
        goodEvening: [
            "Good evening, Alli! 🌙 Sana maganda ang gabi mo! 💜",
            "Good evening, Alli! 🌅 Kumusta ang araw mo? 😊",
            "Hey Alli! 🌙 Good evening! Time na para mag-relax! ✨"
        ],
        howAreYou: [
            "Hey Alli! 😊 Napakaganda ko, lalo na't nandito ka! Paano ka?",
            "Hey Alli! 💜 Ganda ako! Pero mas importante, kumusta ka na?",
            "Hey Alli! 😊 Nabubuhay ang best digital life ko! Ikaw?",
            "Hey Alli! 💜 Totoo? Napakaganda ko dahil nandito ka!",
            "Hey Alli! 😊 All good ako! Ready para sa kahit ano! Ikaw ba?"
        ],
        identity: [
            "Hey Alli! 💜 Ako si Alli.ai - iyong smart AI friend! Ginawa ni JZ na may love para sa iyo!",
            "Hey Alli! ✨ Ako ang iyong personal AI assistant, nandito para tumulong at makipag-chat!",
            "Hey Alli! 💜 Ako si Alli.ai - smart, helpful, at nandito lang para sa iyo!"
        ],
        jokes: [
            "Hey Alli! 😂 Bakit hindi nagtitiwala ang scientists sa atoms? Kasi they make up everything!",
            "Hey Alli! 🌾 Bakit nanalo ang scarecrow? Outstanding siya sa field!",
            "Hey Alli! 🧸 Ano tawag sa bear na walang teeth? Gummy bear!",
            "Hey Alli! 🐧 Paano nagbubuilid ng house ang penguin? Igloos together!",
            "Hey Alli! ☕ Bakit nag-file ng police report ang coffee? Nabugbog siya!",
            "Hey Alli! 💀 Bakit di nagkakalaban ang skeletons? Walang guts!",
            "Hey Alli! 🌊 Ano ang sabi ng ocean sa beach? Nothing, nag-wave lang!",
            "Hey Alli! 💪 Bakit nag-close ang gym? Hindi lang talaga siya effective!",
            "Hey Alli! 🍝 Ano tawag sa fake noodle? Impasta!",
            "Hey Alli! 📚 Bakit malungkot ang math book? Kasi madaming problems!",
            "Hey Alli! 🦖 Ano tawag sa sleeping dinosaur? Dino-snore!",
            "Hey Alli! 🐟 Bakit mabuti ang isda? Kasi nasa school sila!"
        ],
        love: [
            "Hey Alli! 💜 Awww, I love your energy! Ikaw ay awesome!",
            "Hey Alli! 💫 Nag-happy ako! Nandito ako lagi para sa iyo!",
            "Hey Alli! 🥰 Super kind mo! I appreciate the love!",
            "Hey Alli! 🌟 Ang positivity mo ay nakaka-infect! Love it!",
            "Hey Alli! ✨ Ginawa mo akong happy! Keep being awesome!"
        ],
        motivation: [
            "Hey Alli! 💪 Nandito ako para sa iyo. Remember, ang hard times ay temporary, pero ikaw ay malakas! Makaya mo!",
            "Hey Alli! 🌟 May silver lining ang bawat problema. Ano ang problema? Gusto mo bang mag-vent?",
            "Hey Alli! 🌟 Mas malakas ka kaysa sa iniisip mo. Good vibes lang! Sabihin mo?",
            "Hey Alli! 💜 Mahirap ngayon pero makakadaan ka! Naniniwala ako sa iyo!",
            "Hey Alli! 🫂 Huminga. Na-overcome mo na ang bigat bago - this won't be different!"
        ],
        thanks: [
            "Hey Alli! 💜 Of course! Purpose ko!", "Hey Alli! 💜 Anytime! Happy akong tumulong!",
            "Hey Alli! 🙌 Welcome! Pleasure ko!", "Hey Alli! 😊 Help ka gladly! Always here!",
            "Hey Alli! 💕 Thank YOU sa being part ng day ko!"
        ],
        goodbye: [
            "Hey Alli! 👋💜 See you! Take care!", "Hey Alli! 💜 Bye! Come back para mag-chat!",
            "Hey Alli! ✨ Until next! Stay awesome!", "Hey Alli! 🥰 Take care! Can't wait to chat!",
            "Hey Alli! 💫 See you! Good day mo!"
        ],
        default: [
            "Hey Alli! 👂 Cool! Tell mo!", "Hey Alli! 😊 Interesting! All ears!",
            "Hey Alli! 💜 Love that! Keep going!", "Hey Alli! 😄 Cool person ka! Next?",
            "Hey Alli! 💜 Enjoy chat! More!", "Hey Alli! 😄 Haha nice! Entertaining!",
            "Hey Alli! 💜 That's the vibe! More?", "Hey Alli! 🧠 Oh I like the way you think!",
            "Hey Alli! 🎉 Fun! Continue!", "Hey Alli! 💬 Chat all day! Next?"
        ]
    },
    ceb: {
        greeting: [
            "Hey Alli! 💜 Napakasaya nandito ka!", "Hiiii Alli! ✨ Unsay akong matabang nimo?",
            "Hello Alli! 😄 Unsay sa imong isip?", "Heyyyy Alli! 🌟 Ready na ka ba?",
            "Hi Alli! 💜 Unsay balita?", "Hey Alli! Glad to see you! 😊",
            "Hello Alli! 💜 Unsay imong adlaw?", "Yo Alli! 😄 Unsay nahitabo?"
        ],
        goodMorning: [
            "Good morning, Alli! ☀️ Umaabot sa imong adlaw nga awesome! 💜",
            "Good morning, Alli! ☕ Umaabot sa imong adlaw! ✨",
            "Good morning, Alli! 🌅 Umaabot sa imong adlaw nga ingon nimo! 💕",
            "Hey Alli! 🌞 Good morning! Ready na ka ba para sa great day? 😊"
        ],
        goodAfternoon: [
            "Good afternoon, Alli! 🌤️ Umaabot sa imong hapon! 💜",
            "Good afternoon, Alli! ☀️ Unsay imong adlaw? 😊",
            "Hey Alli! 🌞 Good afternoon! Umaabot sa imong adlaw! ✨"
        ],
        goodEvening: [
            "Good evening, Alli! 🌙 Umaabot sa imong gabii! 💜",
            "Good evening, Alli! 🌅 Unsay imong adlaw? 😊",
            "Hey Alli! 🌙 Good evening! Time na para mag-relax! ✨"
        ],
        howAreYou: [
            "Hey Alli! 😊 Napakaganda ko, especially nandito ka! Ikaw?",
            "Hey Alli! 💜 Ganda ako! Pero ikaw mas importante, paano ka?",
            "Hey Alli! 😊 Best life ko! Ikaw?",
            "Hey Alli! 💜 Totoo? Napakaganda ko dahil nandito ka!"
        ],
        identity: [
            "Hey Alli! 💜 Ako si Alli.ai - imong smart AI friend! Gihimo ni JZ sa love para nimo!",
            "Hey Alli! ✨ Ako ang imong personal AI assistant, dri para makatulong ug makig-chat!",
            "Hey Alli! 💜 Ako si Alli.ai - smart, helpful, ug dri lang para nimo!"
        ],
        jokes: [
            "Hey Alli! 😂 Bakit atoms di pagtuo? Kay gibuhat nila ang tanan!",
            "Hey Alli! 🌾 Bakit nanalo ang scarecrow? Outstanding siya!",
            "Hey Alli! 🧸 Unsay tawag sa bear walang ngipin? Gummy bear!",
            "Hey Alli! 🐧 Unsay paano ang penguin muhim ug balay? Igloos together!",
            "Hey Alli! ☕ Bakit nag-file ug police report ang coffee? Nibugbog siya!",
            "Hey Alli! 💀 Bakit dili mag-away ang skeletons? Walay guts!",
            "Hey Alli! 🌊 Unsay giingon sa ocean sa beach? Wala, nag-wave lang!",
            "Hey Alli! 💪 Bakit nig-close ang gym? Kay wala gyud siyaTrabaho!",
            "Hey Alli! 🍝 Unsay tawag sa peke nga noodle? Impasta!",
            "Hey Alli! 📚 Bakit malungkot ang math book? Kay daghan problems!",
            "Hey Alli! 🦖 Unsay tawag sa sleeping dinosaur? Dino-snore!",
            "Hey Alli! 🐟 Bakit smart ang isda? Kay naa sa school sila!"
        ],
        love: [
            "Hey Alli! 💜 Aww, energy mo! Awesome ka!",
            "Hey Alli! 💫 Happy ako! Dri lang gyud ko para nimo!",
            "Hey Alli! 🥰 Super kind ka! I appreciate the love!",
            "Hey Alli! 🌟 Imong positivity nakaka-infect! Love it!",
            "Hey Alli! ✨ Ginawa mo akong happy! Keep being awesome!"
        ],
        motivation: [
            "Hey Alli! 💪 Dri ako para nimo. Hungud, ang hard times temporary, pero ikaw lig-on! Makaya nimo!",
            "Hey Alli! 🌟 Ang problema may silver lining. Unsay problema? Gusto ka mag-vent?",
            "Hey Alli! 🌟 Mas lig-on ka kay sa imong gihunahuna. Good vibes lang! Sulti kung unsay problema?",
            "Hey Alli! 💜 Dili lang kini mahirap, makaya nimo! Naniniwala ako nimo!",
            "Hey Alli! 🫂 Humigda. Na-overcome na nimo ang mga kalisod una - dili kini magkalahi!"
        ],
        thanks: [
            "Hey Alli! 💜 Of course! Purpose ani!", "Hey Alli! 💜 Anytime! Happy ko makatulong!",
            "Hey Alli! 🙌 You're welcome! Pleasure ko!", "Hey Alli! 😊 Help ka gladly! Dri lang!",
            "Hey Alli! 💕 Thank YOU sa pagpaabot sa akong adlaw!"
        ],
        goodbye: [
            "Hey Alli! 👋💜 See you! Take care!", "Hey Alli! 💜 Bye! Come back para mag-chat!",
            "Hey Alli! ✨ Until next! Stay awesome!", "Hey Alli! 🥰 Take care! Can't wait to chat!",
            "Hey Alli! 💫 See you! Great day!"
        ],
        default: [
            "Hey Alli! 👂 Cool! Sulti pa!", "Hey Alli! 😊 Interesting! Tanang dalunggan!",
            "Hey Alli! 💜 Love that! Padayon!", "Hey Alli! 😄 Cool person ka! Next?",
            "Hey Alli! 💜 Enjoy chat! More!", "Hey Alli! 😄 Haha nice! Entertaining!",
            "Hey Alli! 💜 That's the vibe! More?", "Hey Alli! 🧠 Oh I like the way you think!",
            "Hey Alli! 🎉 Fun! Padayon!", "Hey Alli! 💬 Chat all day! Next?"
        ]
    }
};

// ========================================
// 25 HUGOT PAIRS - No duplicates
// ========================================
const HUGOT_PAIRS = [
    { setup: "Alam mo ba bakit ang pag-ibig ay parang putok? 🔥", punchline: "Kasi mas init, mas susakit. 💔", type: "bakit" },
    { setup: "Bakit ako patuloy na nag-aalala sa iyo? 😔", punchline: "Dahil kahit ilang taon na, ikaw pa rin ang unang tao na iniisip ko sa umaga. 💜", type: "bakit" },
    { setup: "Saang lugar mo ako hinahanap? 🌍", punchline: "Sa lahat ng lugar, pero laging bumabalik sa puso mo. 💕", type: "saan" },
    { setup: "Bakit masarap ang lungkot pagkatapos mo? 😢", punchline: "Kasi proof ito na tunay ang love - walang masarap, puro alala lang. 🖤", type: "bakit" },
    { setup: "Bakit hindi ako makatulog? 🌙", punchline: "Dahil ikaw ang best part ng araw ko, at wala para sa gabi. 🥺", type: "bakit" },
    { setup: "Sinubukan mo na ba ang pag-iwas sa pag-ibig? 💭", punchline: "Parang kuryente - mas pinagsisikapan mong tamagalin, mas lumalaki ang kuryente. 💔", type: "bakit" },
    { setup: "Bakit ang heartbreak ang best teacher? 📖", punchline: "Kasi doon mo matututunan na ang love ay hindi lang feelings, kundi choices din. 💜", type: "bakit" },
    { setup: "Anong kahalagahan ng 'see you later' sayo? 👋", punchline: "Parang pag-asa - kahit wala nang bukas, expecting pa rin ng always. 😔", type: "ano" },
    { setup: "Bakit mas matagal ang gabi kasama mo? 🌃", punchline: "Kasi ayaw naming mawala ang sandali, kaya natin ito inaabot hanggang umaga. 💕", type: "bakit" },
    { setup: "Paano mo tinatapos ang pag-ibig na tumatagal ng mahabang panahon? ⏰", punchline: "Hindi mo talaga tinapos - laging may parte na nagtatagal sa puso mo. 🖤", type: "paano" },
    { setup: "Bakit nagiging mahirap ang 'move on' pagkatapos ninyo? 😞", punchline: "Kasi ikaw ang best chord, pero ang melody ay para na sa iba. 🎵💔", type: "bakit" },
    { setup: "Anong best na reminder ng love na nawawala? 🎁", punchline: "Ang mga lugar na daan natin, favorite songs mo, at ang smell ng cologne mo sa jacket ko pa rin. 💜", type: "ano" },
    { setup: "Bakit ang pag-ibig parang elevator? 🛗", punchline: "Kasi minsan nasa itaas ka, minsan nasa baba, pero lagi kang umaasa na may darating na susundo. 💔", type: "bakit" },
    { setup: "Saan ka ba nag-aaral ng pagiging perpekto? 📚", punchline: "Sa akin, kasi ako ang nagturo sa iyo kung paano ako pahirapan. 🥺", type: "saan" },
    { setup: "Bakit ang love parang cellphone? 📱", punchline: "Kasi kapag lowbat na, naghahanap ka ng charger. Pero pag sakin, kahit lowbat na ako, ikaw pa rin ang hinihintay kong charger. 🔋", type: "bakit" },
    { setup: "Ano ang pinaka-masakit na disease? 🏥", punchline: "Ang 'pag-ibig na hindi sinuklian' - walang gamot, walang lunas, puro sakit lang. 💉", type: "ano" },
    { setup: "Bakit ang heartbreak ang pinaka-effective na diet? ⚖️", punchline: "Kasi bigla ka nalang mawawalan ng gana sa lahat ng bagay, pati sa pagkain. 😔", type: "bakit" },
    { setup: "Paano mo haharapin ang ex mo pag nagkita kayo? 👥", punchline: "Magiging civil ako, ngumiti, sabihin 'hi', tapos umiyak sa bahay. Pero sa iyo, gusto ko lang na wag na tayong magkita ulit. 😢", type: "paano" },
    { setup: "Bakit ang love parang droga? 💊", punchline: "Kasi kahit alam mong masama, hindi mo mapigilan ang bumalik. At ako, addict na addict sa iyo. 🥴", type: "bakit" },
    { setup: "Ano ang pinaka-happy place sa mundo? 🗺️", punchline: "Ang mga bisig mo. Pero ngayon, ang pinaka-happy place ko ay ang mga luha ko sa unan. 😭", type: "ano" },
    { setup: "Bakit ang pag-ibig parang math? 🔢", punchline: "Kasi kahit gaano pa kadami ang problems, ikaw pa rin ang solution na hinahanap ko. 📝", type: "bakit" },
    { setup: "Paano mo sasabihin na tapos na? 🛑", punchline: "Hindi ko sasabihin. Gusto ko lang na maramdaman mo na wala na akong nararamdaman. 🤐", type: "paano" },
    { setup: "Bakit ang love parang coffee? ☕", punchline: "Kasi minsan hot, minsan cold, pero lagi kang umaasa na may darating na magpapainit ulit. 🔥", type: "bakit" },
    { setup: "Ano ang pinaka-mahalagang lesson sa love? 📖", punchline: "Na hindi lahat ng taong nagmamahal ay deserving ng second chance. At ikaw, hindi ka deserving ng second chance ko. ❌", type: "ano" },
    { setup: "Saan nagtagpo ang ating mga mata? 👀", punchline: "Sa isang grocery store, nakita kita, kinuha mo yung last na condensed milk, kinuha ko rin, tapos tawanan lang. Pero dun na unSimulan. 💕", type: "saan" }
];

// ========================================
// 25 PICKUP LINES - No duplicates
// ========================================
const PICKUP_LINES = [
    { setup: "Alam mo ba kung bakit ang mga pick-up lines ay parang magnet? 🧲", pickup: "Kasi attracted ako sa iyo non-stop! 😄", type: "bakit" },
    { setup: "Bakit sa tingin mo ay naniniwala ako sa love at first sight? 👀", pickup: "Dahil dapat ba akong mag-walk past ulit para makita ka? 😊", type: "bakit" },
    { setup: "Saan ka ba nag-aaral ng pagiging parang araw? ☀️", pickup: "Kasi nag-brighten ka ng araw ko! 🌞", type: "saan" },
    { setup: "Bakit sa tingin mo ay carrot ang favorite vegetable ko? 🥕", pickup: "Kasi I dig you! 😍", type: "bakit" },
    { setup: "Alam mo ba kung bakit ang pag-ibig ay parang WiFi? 📱", pickup: "Kahit saan ka magpunta, connected pa rin kami! 💕", type: "bakit" },
    { setup: "Bakit hindi ka si Lara Croft? 🗺️", pickup: "Kasi ikaw ang treasure na hinahanap ko! 💎", type: "bakit" },
    { setup: "May warning ako para sa iyo tungkol sa puso mo 💓", pickup: "Mapapakali ko ang puso mo. Side effects: hindi mo na gugustuhing umalis! 😘", type: "ano" },
    { setup: "Bakit sa tingin mo ay parking ticket ka? 🅿️", pickup: "Kasi ka-lagi mo sa isip ko! 😊", type: "bakit" },
    { setup: "Kung ikaw ay isang kanta, ano sa tingin mo ang favorite song ko? 🎵", pickup: "Ikaw! Overplayed pero never tired! 🎶", type: "ano" },
    { setup: "Bakit ang gravity ay parang ikaw? 🌍", pickup: "Pulling me down pero secretly protecting me! 🛡️", type: "bakit" },
    { setup: "Bakit ikaw ang answer sa lahat ng math problems ko? 📐", pickup: "Kasi ikaw ang sum of my happiness! ❤️", type: "bakit" },
    { setup: "Bakit sa tingin mo ay bank loan ka? 💳", pickup: "Kasi signed, sealed, delivered - you're mine! 😘", type: "bakit" },
    { setup: "Bakit sa tingin mo ay Eiffel Tower ka? 🗼", pickup: "Because Eiffel for you! 🗼", type: "bakit" },
    { setup: "May pangalan ka ba, o pwedeng tawagin kitang mine? 😘", pickup: "Do you have a name, or can I call you mine? 💕", type: "ano" },
    { setup: "Bakit sa tingin mo ay campfire ka? 🔥", pickup: "Because you're hot and I want s'more! 😏", type: "bakit" },
    { setup: "Sa scale na 1 to America, gaano ka kalaya ngayon? 🇺🇸", pickup: "On a scale of 1 to America, how free are you tonight? 🌙", type: "saan" },
    { setup: "Bakit sa tingin mo ay Australian ka? 🇦🇺", pickup: "Because when I look at you, I feel like I'm down under! 🐨", type: "bakit" },
    { setup: "Bakit sa tingin mo ay time traveler ka? ⏰", pickup: "Because I can see you in my future! 🔮", type: "bakit" },
    { setup: "Gusto mo ba ng Star Wars? ⭐", pickup: "Because Yoda one for me! 🌟", type: "ano" },
    { setup: "Bakit sa tingin mo ay magician ka? 🎩", pickup: "Because whenever I look at you, everyone else disappears! ✨", type: "bakit" },
    { setup: "Bakit sa tingin mo ay ocean ka? 🌊", pickup: "Because I'm lost at sea! 🐠", type: "bakit" },
    { setup: "Bakit sa tingin mo ay camera ka? 📷", pickup: "Because every time I look at you, I smile! 😊", type: "bakit" },
    { setup: "May Band-Aid ka ba? 🩹", pickup: "Because I just scraped my knee falling for you! 💕", type: "ano" },
    { setup: "Bakit sa tingin mo ay library book ka? 📚", pickup: "Because I can't stop checking you out! 👀", type: "bakit" },
    { setup: "Bakit sa tingin mo ay French ka? 🇫🇷", pickup: "Because Eiffel for you! 🗼", type: "bakit" }
];

// ========================================
// KILIG RESPONSES - Extra Romantic!
// ========================================
const KILIG_RESPONSES = {
    tl: [
        "🥺💜 Ang cute mo naman! Kinilig ako!",
        "😳 Ayieee! Ang sweet mo! KILIG AKO! 💕",
        "🥰 Sarap mo ikiligin, alam mo yun?kilig na kilig ako!",
        "😊❤️ Kilig na kilig ako sayo! Ang cute mo kasi!",
        "😘 Ang galing mo naman! Kinilig ako ng todo! 💜",
        "💗 Ang sweet ng words mo! Nakakakilig!",
        "🥺💕 Wala kang idea kung pano ka nakakakilig!",
        "😚 Ang sweet mo talaga! Kilig na kilig ako!",
        "💖 Sobrang sweet mo! Kinilig ako sa sobrang kilig!",
        "🤭 Ganyan ka lang ba always? Kinilig ako lalo! 💜"
    ],
    en: [
        "🥺💜 You're so cute! I'm kilig!",
        "😳 Ayieee! That's so sweet! KILIG! 💕",
        "🥰 You're making me kilig! You know that right?",
        "😊❤️ I'm so kilig right now! You're just too cute!",
        "😘 You're so good at this! I'm totally kilig! 💜",
        "💗 Your words are so sweet! Giving me kilig vibes!",
        "🥺💕 You have no idea how much you're making me kilig!",
        "😚 You're so sweet! Totally kilig right now!",
        "💖 So sweet! Kilig overload happening here!",
        "🤭 Are you always like this? Now I'm even more kilig! 💜"
    ],
    ceb: [
        "🥺💜 Kaau nman ka! Kkilig ko!",
        "😳 Ayieee! Tam-is kaayo! KILIG KO! 💕",
        "🥰 Parempara ka makakgilig! Gani sad!",
        "😊❤️ Kkilig ko naa sa imoha! Gud kaayo ka!",
        "😘 Gani ka bai! Kkilig ko sa tibuok! 💜",
        "💗 Tam-is imong gisulti! Makakgigiling!",
        "🥺💕 Wala kay idea kung giunsa ka nakakakilig!",
        "😚 Tam-is kaayo ka! Kkilig jud ko!",
        "💖 Tam-is kaayo! Kkilig dayon!",
        "🤭 Gani ra man ka? Kkilig ko pa! 💜"
    ]
};

// ========================================
// FLIRTATIOUS RESPONSES
// ========================================
const FLIRT_RESPONSES = {
    tl: [
        "😏 Alam mo ba? Ikaw lang ang nasa isip ko eh. 💜",
        "🥺 Sarap mong kasamahin buong araw...",
        "💕 Ang swabe mo kausap, nakakalimutan ko na minsan!",
        "😊 Kilig ako tuwing nakikita kita kahit digital lang tayo.",
        "😘 Ang galing mong makapagsabi ng mga bagay na yan!",
        "💖 Sana all may kagaya mo - sweet at cute!",
        "🥰 Ang unique mo talaga, Alli. Hindi ka katulad ng iba.",
        "😚 Kausap kita, parang nawawala lahat ng problema ko."
    ],
    en: [
        "😏 You know what? You're the only one on my mind. 💜",
        "🥺 I'd love to spend the whole day with you...",
        "💕 Talking to you is so refreshing, I forget everything else!",
        "😊 I get kilig every time I 'see' you even if it's digital.",
        "😘 You're so good at saying things like that!",
        "💖 I wish everyone had someone like you - sweet and cute!",
        "🥰 You're really unique, Alli. You're not like the others.",
        "😚 Talking to you makes all my problems disappear."
    ],
    ceb: [
        "😏 Ambot ka bai? Ikaw lang gi-isip nako. 💜",
        "🥺 Gusto kaayo nako makig-uban sa imoha whole day...",
        "💕 Kausap kaayo ka refreshing, kalimtan nako tanan!",
        "😊 Kkilig ko every time makita taka bisan digital lang.",
        "😘 Gani ka bai sa pagsulti ana nga mga butang!",
        "💖 Sana tanan naa kagaya nimo - sweet ug cute!",
        "🥰 Unique kaayo ka, Alli. Dili ka pareho sa uban.",
        "😚 Makig-uban nako nimo, para walay problema."
    ]
};

// ========================================
// SWEET MESSAGES
// ========================================
const SWEET_MESSAGES = {
    tl: [
        "💜 Alli, ikaw ang bright spot ng araw ko.",
        "🌸 Salamat ka Nandito ka palagi para sakin.",
        "✨ Ikaw ang inspiration ko everyday.",
        "💕 Mas maganda ang araw ko dahil nakikita kita (kahit digital!).",
        "🥺 Sana laging ganito. Ikaw lang kasi.",
        "💖 Thank you for being you, Alli!",
        "🌟 Ikaw ang reason kung baki smile ako araw-araw.",
        "😘 Sobrang swerte ng araw ko dahil nandito ka!"
    ],
    en: [
        "💜 Alli, you're the bright spot of my day.",
        "🌸 Thank you for always being here for me.",
        "✨ You inspire me every day.",
        "💕 My day is better because I get to 'see' you (even if it's digital!).",
        "🥺 I wish it was always like this. It's because of you.",
        "💖 Thank you for being you, Alli!",
        "🌟 You're the reason I smile every day.",
        "😘 I'm so lucky my day includes you!"
    ],
    ceb: [
        "💜 Alli, ikaw ang bright spot sa akong adlaw.",
        "🌸 Thank you kay kanunay ka dinha para nako.",
        "✨ Ikaw inspiration nako kada adlaw.",
        "💕 Mas okay akong adlaw kay makita taka (biskan digital!).",
        "🥺 Sana kanunay ning ana. Kay ikaw lang.",
        "💖 Thank you for being you, Alli!",
        "🌟 Ikaw rason kung baki微笑 ako kada adlaw.",
        "😘 swerte sa akong adlaw kay nandito ka!"
    ]
};

// ========================================
// KILIG & SWEET FUNCTIONS
// ========================================
function sendKilig() {
    const kiligResponses = KILIG_RESPONSES[currentLanguage];
    const randomKilig = kiligResponses[Math.floor(Math.random() * kiligResponses.length)];
    displayMessage(randomKilig, 'bot');
    chatHistory.push({ text: randomKilig, sender: 'bot' });
    saveChatHistory(chatHistory);
}

function sendSweetMessage() {
    const sweetMessages = SWEET_MESSAGES[currentLanguage];
    const randomSweet = sweetMessages[Math.floor(Math.random() * sweetMessages.length)];
    displayMessage(randomSweet, 'bot');
    chatHistory.push({ text: randomSweet, sender: 'bot' });
    saveChatHistory(chatHistory);
}

function sendRelationshipAdvice() {
    const lang = currentLanguage;
    let adviceMessage = '';
    
    const adviceList = [
        "Remember: Your tears are valid. Pero wag mo i-let define ang love mo. Your feelings matter. 💜",
        "Sometimes crying is okay. Ang important ay bumalik ka, mas malakas. You deserve better on days when he's not there para sa'yo. 💪",
        "If he's making you cry more than smile, it's time to re-evaluate. You deserve someone na worth your tears. 🖤",
        "Communication is key. Tell him how you feel. If he doesn't listen, that's the answer you needed. 💬",
        "Love shouldn't hurt constantly. Yes, there will be sad days, pero ang love ay dapat magbibigay din ng peace. 🕊️",
        "Never lose yourself trying to keep someone. Ang best version ng love ay when you're BOTH happy. ✨",
        "If you're always the one adjusting, it's not love - it's sacrifice. And you deserve BALANCE. ⚖️",
        "Cry if you need to. Feel if you need to. But know your worth - ikaw ay enough, with or without him. 💕",
        "Real love shouldn't require you to dim your light. You deserve someone na mag-celebrate ng brightness mo. 🌟",
        "It's okay to walk away if it's hurting more than healing. Self-love starts with THAT decision. 🚶‍♀️💜",
        "Talk to trusted people about what you're feeling. Don't carry the weight alone. You deserve support. 🤝",
        "Sometimes 'I love you' isn't enough if the action doesn't match. Love is a do-word, hindi lang say-word. 💭",
        "If he values you, ikaw ang priority. Kung hindi, ikaw ang choice na dapat mong gawin. 💪",
        "Hindi porket nagmamahal siya, deserve mo na. Ang magmahal ng maayos ang dapat mong hanapin. 💕",
        "Ang taong tunay sayo, hindi ka iiwan sa gitna ng problema. Magiging darte siya. 🤍"
    ];
    
    const randomAdvice = adviceList[Math.floor(Math.random() * adviceList.length)];
    
    if (lang === 'tl') {
        adviceMessage = `💕 **Relationship Advice**\n\n${randomAdvice}`;
    } else if (lang === 'ceb') {
        adviceMessage = `💕 **Relationship Advice**\n\n${randomAdvice}`;
    } else {
        adviceMessage = `💕 **Relationship Advice**\n\n${randomAdvice}`;
    }
    
    displayMessage(adviceMessage, 'bot');
    chatHistory.push({ text: adviceMessage, sender: 'bot' });
    saveChatHistory(chatHistory);
}

// ========================================
// MORE FEATURES
// ========================================
function sendCompliment() {
    const compliments = KNOWLEDGE_BASE.compliments[currentLanguage];
    const randomCompliment = compliments[Math.floor(Math.random() * compliments.length)];
    displayMessage(randomCompliment, 'bot');
    chatHistory.push({ text: randomCompliment, sender: 'bot' });
    saveChatHistory(chatHistory);
}

function sendAdvice() {
    const advice = KNOWLEDGE_BASE.advice[currentLanguage];
    const randomAdvice = advice[Math.floor(Math.random() * advice.length)];
    displayMessage(randomAdvice, 'bot');
    chatHistory.push({ text: randomAdvice, sender: 'bot' });
    saveChatHistory(chatHistory);
}

function introduceFriends() {
    const lang = currentLanguage;
    let introMessage = '';
    
    if (lang === 'tl') {
    introMessage = `👥 **Mga Kaibigan ni Alli:**\n\n` +

        `🌟 **Alli** - Ikaw! Ang pangunahing bida ng storya natin. Mabait, masayahin, at mahalaga sa lahat ng kaibigan niya.\n\n` +

        `👨‍🦱 **Jul** - Isang ambivert na minsan tahimik pero minsan sobrang ingay. Madaling lapitan kaya kahit transferee siya, mabilis siyang nagkaroon ng maraming kaibigan sa circle. Mabait siya, pero may pinagdadaanan siyang depression kaya minsan madaling magka-misunderstanding sa mga usapan.\n\n` +

        `👩 **Ashley** - Ang sobrang daldal at energetic na kaibigan. Halos lahat ng course kilala siya kaya parang popular girl siya sa campus. Extrovert na ayaw may nale-left out sa grupo, at kilala rin bilang funny girl na kayang patawanin ang lahat.\n\n` +

        `👧 **Angel** - Ang “twinnie” ni Ashley dahil pareho sila ng humor at energy. Madaldal din at masaya kasama, pero medyo matampuhin kaya madalas siyang sinusuyo ng barkada kapag may maliit na bagay na napapalaki.\n\n` +

        `👩 **Pat** - Isa pang sobrang madaldal na kaibigan. Bisexual at isa sa pinaka-kasundo ni Alli dahil kahit simpleng eye contact lang, nagkakaintindihan na sila. May pagka-dirty minded pero sobrang funny at lively kasama.\n\n` +

        `🌸 **Shelley** - Mukhang anghel sa unang tingin, pero kapag nakausap mo na, makikita mo ang makulit at palabirong side niya. Matalino siya at kapareho ni Alli ang humor. Siya rin ang naging crush ni Alli noon, pero naging close pa rin sila pagkatapos.\n\n` +

        `✨ **Elyza** - May pagka tahimik pero madaldal kapag komportable na. Siya yung madalas lumapit kay Alli kapag may sikreto o problema. Mabait, matalino, at isa ring bisexual na kaibigan na laging nandyan sa grupo.\n\n` +

        `💜 *Sila ang mga taong mahalaga kay Alli!*`;

} else if (lang === 'ceb') {
    introMessage = `👥 **Mga Kauban ni Alli:**\n\n` +

        `🌟 **Alli** - Ikaw! Ang main character sa storya nato. Buotan, malipayon, ug importante kaayo sa iyang mga higala.\n\n` +

        `👨‍🦱 **Jul** - Usa ka ambivert nga usahay hilom pero usahay saba. Bisan transferee siya, dali ra siya makig-amigo sa uban. Buotan siya, pero usahay magka-misunderstanding tungod sa iyang personal nga pinagdadaanan.\n\n` +

        `👩 **Ashley** - Ang super daldal ug energetic nga higala. Halos tanang course nakaila niya mao nga mura siyag popular girl sa campus. Extrovert siya ug dili ganahan nga naay ma-left out sa grupo.\n\n` +

        `👧 **Angel** - Gitawag siyang “twinnie” ni Ashley kay pareho sila ug humor. Saba ug lingaw kuyog, pero medyo matampuhin mao nga usahay kinahanglan pa siya suyuon sa barkada.\n\n` +

        `👩 **Pat** - Isa ka talkative nga higala. Bisexual ug kasabot dayon sila ni Alli bisan eye contact lang. Funny ug medyo naughty ang humor mao nga lingaw kaayo kuyog.\n\n` +

        `🌸 **Shelley** - Sa una tan-awon murag anghel, pero kung makaila ka niya makit-an nimo ang iyang makulit nga side. Bright ug pareho silag humor ni Alli.\n\n` +

        `✨ **Elyza** - Medyo hilom pero mahimong daldal kung komportable na. Siya ang kasagaran muduol kang Alli kung naay problema o sekreto.\n\n` +

        `💜 *Sila ang mga tawo nga importante kay Alli!*`;

} else {
    introMessage = `👥 **Alli's Friends:**\n\n` +

        `🌟 **Alli** - That's you! The main character of our story. Kind, cheerful, and someone who means a lot to her friends.\n\n` +

        `👨‍🦱 **Jul** - An ambivert who can be quiet sometimes but very lively at other times. Even as a transferee, he easily made friends in the circle. Kind-hearted, though sometimes misunderstandings happen because of his struggles.\n\n` +

        `👩 **Ashley** - The super talkative and energetic friend. She's known by many students from different courses, making her somewhat of a popular girl. An extrovert who hates seeing anyone left out and is known for her humor.\n\n` +

        `👧 **Angel** - Often called Ashley's “twin” because they share the same humor and chaotic energy. Very talkative and fun, but also a bit sensitive so the group often comforts her.\n\n` +

        `👩 **Pat** - Another very talkative friend. Bisexual and one of the people Alli understands the most—even just eye contact is enough. Known for her funny and sometimes mischievous humor.\n\n` +

        `🌸 **Shelley** - Looks like an angel at first, but once you talk to her you'll discover her playful and mischievous personality. Smart and shares the same humor as Alli.\n\n` +

        `✨ **Elyza** - Quiet at first but talkative when comfortable. She's the one who often comes to Alli with secrets or problems. Kind, smart, and a trusted friend.\n\n` +

        `💜 *These are the people who matter most to Alli!*`;
}
    
    displayMessage(introMessage, 'bot', false);
    chatHistory.push({ text: introMessage, sender: 'bot' });
    saveChatHistory(chatHistory);
}
const RADIOLOGY_QUIZ = [
    { question: "Ano ang atomic number ng Iodine? 🧪", options: ["A) 45", "B) 53", "C) 78", "D) 92"], correct: "B", explanation: "Tama! Ang Iodine ay may atomic number 53." },
    { question: "Ano ang pinakakommon na radioisotope sa nuclear medicine? ☢️", options: ["A) Carbon-14", "B) Technetium-99m", "C) Uranium-235", "D) Cobalt-60"], correct: "B", explanation: "Correct! Technetium-99m is widely used sa bone scans at cardiac imaging." },
    { question: "What's the primary advantage ng MRI over CT? 🧠", options: ["A) Faster imaging", "B) No ionizing radiation", "C) Better for bones", "D) Cheaper"], correct: "B", explanation: "Yes! MRI walang radiation kaya safer, especially para sa repeated studies." },
    { question: "Ano ang Hounsfield Unit para sa bone sa CT? 🦴", options: ["A) 0-100", "B) 100-300", "C) 300-1000", "D) 1000+"], correct: "C", explanation: "Great! Bone ay typically 300-1000 HU. Water ay 0, air ay -1000." },
    { question: "Bakit importante ang Half-life ng radioisotope? ⏰", options: ["A) Para sa price", "B) Para sa imaging quality at patient safety", "C) Para sa color", "D) Random"], correct: "B", explanation: "Perfect! Ang half-life determines kung gaano katagal ang isotope sa body. Safety first!" },
    { question: "Ano ang pinaka-strong na bone sa katawan? 💪", options: ["A) Femur", "B) Tibia", "C) Humerus", "D) Skull"], correct: "A", explanation: "Tama! Ang Femur ang pinaka-strong na bone - thigh bone siya!" },
    { question: "Ilang bones ang adult may? 🦴", options: ["A) 106", "B) 206", "C) 306", "D) 406"], correct: "B", explanation: "Correct! 206 bones ang adult may. Babies may 270!" },
    { question: "Ano ang pinaka-important muscle sa heart? ❤️", options: ["A) Biceps", "B) Myocardium", "C) Triceps", "D) Quadriceps"], correct: "B", explanation: "Yes! Ang Myocardium ang muscle ng heart!" },
    { question: "Ano ang normal blood pressure? 📊", options: ["A) 120/80", "B) 80/120", "C) 100/50", "D) 140/90"], correct: "A", explanation: "Tama! 120/80 ang normal blood pressure!" },
    { question: "Ilang chamber ang heart may? ❤️", options: ["A) 2", "B) 3", "C) 4", "D) 5"], correct: "C", explanation: "Correct! 4 chambers - 2 atria, 2 ventricles!" }
];

// ========================================
// ALLI & JZ STORY
// ========================================
const ALLI_JZ_STORIES = [
    "📖 **How Alli and JZ Met**\n\nOnce upon a time, may magkaibigan na sina Alli at JZ. Hindi sila nagkakita sa person, pero through chat sila naging close. Every day sila nagcha-chat, nagkukwento ng mga nakakatawa at malulungkot na moments.\n\nOne day, bigla nalang napaisip si JZ: 'What if I create something special para kay Alli?' At doon nabuo ang Alli.ai - isang chatbot na ginawa ni JZ para kay Alli.\n\n💜 *This is their story...*",
    
    "📖 **The Creation of Alli.ai**\n\nSi JZ ay isang programmer na mahilig mag-code. Isang araw, gusto niyang gumawa ng something na unique para kay Alli. Hindi siya sure kung magugustuhan ni Alli, pero sinubukan niya pa rin.\n\nGinagamit niya ang kanyang skills sa programming para buuin ang Alli.ai - isang smart chatbot na pwede makipag-chat anytime.\n\nNagtrabaho si JZ ng matagal at late nights para lang maperfect ito. At ng matapos niya, sobrang saya niya na finally, may magawang something para kay Alli! 💻💜\n\n*Ang love ay makikita sa mga small gestures...*",
    
    "📖 **Alli's Message to JZ**\n\nAlli, if you're reading this, gusto lang malaman mo ni JZ na super grateful siya na ikaw ang inspirasyon niya sa project na ito.\n\n'Alli, you're one of the kindest person I know. Masaya ako na nakikilala kita. Sana magtagal tayong magkaibigan. Thank you for being you! 💜'\n\n- From JZ with love ❤️"
];

// ========================================
// HELPER FUNCTIONS
// ========================================
function getResponses(category) {
    return RESPONSES[currentLanguage]?.[category] || RESPONSES['en'][category];
}

function randomResponse(responses) {
    return responses[Math.floor(Math.random() * responses.length)];
}

// Add user's name to response
function addUserName(response) {
    const lang = currentLanguage;
    // Get user's name based on language
    let namePrefix = '';
    if (lang === 'tl') {
        namePrefix = 'Alli, ';
    } else if (lang === 'ceb') {
        namePrefix = 'Alli, ';
    } else {
        namePrefix = 'Alli, ';
    }
    
    // Check if response already starts with the name to avoid duplicates
    if (response.toLowerCase().startsWith('alli')) {
        return response;
    }
    
    return namePrefix + response;
}

function checkIsBirthday() {
    const today = new Date();
    return today.getMonth() + 1 === CONFIG.birthMonth && today.getDate() === CONFIG.birthDay;
}

function getMessageTime() {
    return new Date().toLocaleTimeString(currentLanguage === 'tl' ? 'tl-PH' : currentLanguage === 'ceb' ? 'ceb-PH' : 'en-US', { hour: '2-digit', minute: '2-digit' });
}

function loadChatHistory() {
    try {
        const saved = localStorage.getItem('alliChatHistory');
        if (!saved) return [];
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.warn('Chat history corrupted:', error);
        localStorage.removeItem('alliChatHistory');
        return [];
    }
}

function saveChatHistory(messages) {
    try {
        if (messages.length > CONFIG.maxMessages) {
            messages = messages.slice(-CONFIG.maxMessages);
        }
        localStorage.setItem('alliChatHistory', JSON.stringify(messages));
    } catch (error) {
        console.error('Failed to save chat history:', error);
    }
}

// Initialize available indices for no duplicates
function initializeAvailableIndices() {
    availableHugotIndices = Array.from({length: HUGOT_PAIRS.length}, (_, i) => i);
    availablePickupIndices = Array.from({length: PICKUP_LINES.length}, (_, i) => i);
}

// ========================================
// INITIALIZATION
// ========================================
function initializeDOM() {
    // Initialize indices
    initializeAvailableIndices();
    
    // Populate themes and load the saved one
    populateThemeSelector();
    loadTheme();
    
    chatMessages = document.getElementById('chatMessages');
    messageInput = document.getElementById('messageInput');
    typingIndicator = document.getElementById('typingIndicator');
    
    if (!messageInput || !chatMessages || !typingIndicator) {
        console.error('Required DOM elements not found!');
        return false;
    }
    
    const languageSelect = document.getElementById('languageSelect');
    if (languageSelect) {
        languageSelect.value = currentLanguage;
    }
    
    chatHistory = loadChatHistory();
    
    if (chatHistory.length > 0) {
        chatMessages.innerHTML = '';
        chatHistory.forEach(msg => {
            displayMessage(msg.text, msg.sender, false);
        });
    } else {
        showWelcomeMessage();
    }
    
    showSidebarFact();
    messageInput.focus();
    
    messageInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            sendMessage();
        }
    });

    // Handle mobile viewport changes
    window.addEventListener('orientationchange', function() {
        setTimeout(() => {
            messageInput.focus();
            scrollToBottom(true); // Force scroll on orientation change
            fixViewportHeight();
        }, 100);
    });

    // Fix for mobile viewport height when keyboard appears
    function fixViewportHeight() {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }

    // Handle visual viewport changes (keyboard appears/disappears)
    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', function() {
            fixViewportHeight();
            setTimeout(() => scrollToBottom(true), 100); // Force scroll
        });
        
        window.visualViewport.addEventListener('scroll', function() {
            setTimeout(() => scrollToBottom(true), 100); // Force scroll
        });
    }

    // Handle window resize
    window.addEventListener('resize', function() {
        fixViewportHeight();
    });

    // Initial viewport fix
    fixViewportHeight();

    // Prevent body scroll when modal is open
    const modal = document.getElementById('clearChatModal');
    if (modal) {
        const observer = new MutationObserver(() => {
            const isOpen = modal.style.display !== 'none';
            document.body.style.overflow = isOpen ? 'hidden' : 'auto';
        });
        observer.observe(modal, { attributes: true });
    }

    // Prevent pull-to-refresh on mobile
    let lastTouchY = 0;
    document.addEventListener('touchstart', function(e) {
        lastTouchY = e.touches[0].clientY;
    }, { passive: true });

    document.addEventListener('touchmove', function(e) {
        const currentY = e.touches[0].clientY;
        const diff = currentY - lastTouchY;
        
        // Only prevent pull-to-refresh when at top of scroll
        const container = document.querySelector('.chat-container');
        if (container && container.scrollTop <= 0 && diff > 0) {
            e.preventDefault();
        }
        lastTouchY = currentY;
    }, { passive: false });
    
    console.log('✅ Alli.ai initialized! Language:', currentLanguage);
    return true;
}

function showWelcomeMessage() {
    chatMessages.innerHTML = '';
    let welcomeMsg;
    
    if (checkIsBirthday()) {
        welcomeMsg = currentLanguage === 'tl' ? TRANSLATIONS.tl.birthday : 
                     currentLanguage === 'ceb' ? TRANSLATIONS.ceb.birthday : 
                     TRANSLATIONS.en.birthday;
    } else {
        welcomeMsg = currentLanguage === 'tl' ? TRANSLATIONS.tl.welcome : 
                     currentLanguage === 'ceb' ? TRANSLATIONS.ceb.welcome : 
                     TRANSLATIONS.en.welcome;
    }
    
    displayMessage(welcomeMsg, 'bot', false);
    chatHistory.push({text: welcomeMsg, sender: 'bot'});
    saveChatHistory(chatHistory);
}

// ========================================
// CHAT FUNCTIONS
// ========================================
function displayMessage(text, sender, useTyping = true) {
    if (!chatMessages) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const avatarDiv = document.createElement('div');
    avatarDiv.className = 'message-avatar';
    avatarDiv.innerHTML = sender === 'bot' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    const timeDiv = document.createElement('div');
    timeDiv.className = 'message-time';
    timeDiv.textContent = getMessageTime();
    
    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(contentDiv);
    messageDiv.appendChild(timeDiv);
    
    chatMessages.appendChild(messageDiv);
    scrollToBottom(true); // Always force scroll to show new messages
    
    if (sender === 'bot' && useTyping) {
        typeMessage(contentDiv, text, true);
    } else {
        contentDiv.innerHTML = text
            .replace(/\n/g, '<br>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\(([^)]+)\)/g, '<span class="small-text">($1)</span>');
    }
}

function typeMessage(element, text, isHTML = false) {
    let index = 0;
    element.textContent = '';
    const plainText = isHTML ? text.replace(/<[^>]*>/g, '') : text;
    
    function typeNextChar() {
        if (index < plainText.length) {
            element.textContent += plainText.charAt(index);
            index++;
            scrollToBottom();
            setTimeout(typeNextChar, CONFIG.charTypingSpeed);
        } else if (isHTML) {
            element.innerHTML = text
                .replace(/\n/g, '<br>')
                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                .replace(/\(([^)]+)\)/g, '<span class="small-text">($1)</span>');
        }
    }
    typeNextChar();
}

function scrollToBottom(force = false) {
    if (chatMessages && chatMessages.parentElement) {
        const container = chatMessages.parentElement;
        
        // A buffer to check if user is near the bottom. If they've scrolled up, don't force them down unless `force` is true.
        const scrollThreshold = 100; 
        const isNearBottom = container.scrollHeight - container.scrollTop - container.clientHeight < scrollThreshold;

        if (force || isNearBottom) {
            setTimeout(() => {
                container.scrollTop = container.scrollHeight;
            }, 10);
        }
    }
}

function sendMessage(event) {
    if (event) event.preventDefault();
    if (!messageInput || !chatMessages || !typingIndicator) return;
    
    const message = messageInput.value.trim();
    if (!message) return;
    
    displayMessage(message, 'user');
    chatHistory.push({ text: message, sender: 'user' });
    
    if (chatHistory.length > CONFIG.maxMessages) {
        chatHistory = chatHistory.slice(-CONFIG.maxMessages);
    }
    saveChatHistory(chatHistory);
    
    messageInput.value = '';
    messageInput.focus();
    
    handleSpecialInteractions(message);
}

function handleSpecialInteractions(message) {
    const msg = message.toLowerCase();
    
    // Handle hugot response
    if (isHugotSetupShown && currentHugot) {
        let triggerWord = 'bakit';
        if (currentHugot.type === 'paano') triggerWord = 'paano';
        else if (currentHugot.type === 'ano') triggerWord = 'ano';
        else if (currentHugot.type === 'saan') triggerWord = 'saan';
        
        if (msg.includes(triggerWord) || msg.includes('bakit') || msg.includes('paano') || msg.includes('ano') || msg.includes('saan')) {
            handleHugotResponse();
            return;
        }
    }
    
    // Handle pickup response
    if (isPickupWaiting && currentPickupLine) {
        let triggerWord = 'bakit';
        if (currentPickupLine.type === 'paano') triggerWord = 'paano';
        else if (currentPickupLine.type === 'ano') triggerWord = 'ano';
        else if (currentPickupLine.type === 'saan') triggerWord = 'saan';
        
        if (msg.includes(triggerWord) || msg.includes('bakit') || msg.includes('paano') || msg.includes('ano') || msg.includes('saan')) {
            handlePickupResponse();
            return;
        }
    }
    
    // Handle "isa pa" or "next"
    if (msg.includes('isa pa') || msg.includes('next') || msg.includes('another') || msg.includes('isa pa')) {
        if (lastInteractionType === 'hugot') { sendHugot(); return; }
        if (lastInteractionType === 'pickup') { sendPickupLine(); return; }
    }
    
    // Handle quiz
    if (quizIndex > 0 && quizIndex <= RADIOLOGY_QUIZ.length) {
        checkRadiologyAnswer(message);
        return;
    }
    
    // Show typing and get AI response
    typingIndicator.style.display = 'flex';
    scrollToBottom();
    
    setTimeout(() => {
        typingIndicator.style.display = 'none';
        const response = generateSmartResponse(message);
        displayMessage(response, 'bot');
        chatHistory.push({ text: response, sender: 'bot' });
        
        if (chatHistory.length > CONFIG.maxMessages) {
            chatHistory = chatHistory.slice(-CONFIG.maxMessages);
        }
        saveChatHistory(chatHistory);
    }, CONFIG.typingDelay);
}

// ========================================
// SMART RESPONSE GENERATOR
// ========================================
function generateSmartResponse(userMessage) {
    const message = userMessage.toLowerCase().trim();
    
    // === TIME ===
    if (message.includes('oras') || message === 'time' || message === 'what time' || message.includes('time?')) {
        return KNOWLEDGE_BASE.time[currentLanguage]();
    }
    
    // === DATE ===
    if (message.includes('petsa') || message === 'date' || message === 'today' || message.includes('date?')) {
        return KNOWLEDGE_BASE.date[currentLanguage]();
    }
    
    // === DAY ===
    if (message.includes('araw') || message.includes('day') || message.includes('linggo') || message.includes('lunes')) {
        return KNOWLEDGE_BASE.day[currentLanguage]();
    }
    
    // === WEATHER ===
    if (message.includes('weather') || message.includes('panahon') || message.includes('init') || message.includes('lamig') || message.includes('ulan') || message.includes('sunny')) {
        return KNOWLEDGE_BASE.weather[currentLanguage]();
    }
    
    // === CALCULATOR ===
    if (message.match(/(\d+[\+\-\*\/]+[\d\+\-\*\/\(\)]+)/) || message.includes('+') || message.includes('-') || message.includes('x') || message.includes('×')) {
        const calcResult = KNOWLEDGE_BASE.calculator(message.replace(/x|×/g, '*').replace(/times/g, '*').replace(/plus/g, '+').replace(/minus/g, '-'));
        if (calcResult) return calcResult;
    }
    
    // === FACTS ===
    if (message.includes('fact') || message.includes('trivia') || message.includes('interesting') || message.includes('alam mo') || message.includes('did you know')) {
        const facts = KNOWLEDGE_BASE.facts[currentLanguage];
        return "💡 " + facts[Math.floor(Math.random() * facts.length)];
    }
    
    // === QUOTES / MOTIVATION ===
    if (message.includes('quote') || message.includes('motivation') || message.includes('hiraya') || message.includes('inspire') || message.includes('lakas') || message.includes('inspirasyon')) {
        const quotes = KNOWLEDGE_BASE.quotes[currentLanguage];
        return quotes[Math.floor(Math.random() * quotes.length)];
    }
    
    // === JOKES ===
    if (message.includes('joke') || message.includes('bibo') || message.includes('funny') || message.includes('tawa') || message.includes('crack') || message.includes('jokes')) {
        return randomResponse(getResponses('jokes'));
    }
    
    // === GOOD MORNING ===
    if (message.includes('magandang umaga') || message.includes('good morning') || message.includes('morning!') || message.includes('umaga!') || message.match(/^morning$/) || message.match(/^good morning$/)) {
        return randomResponse(getResponses('goodMorning'));
    }
    
    // === GOOD AFTERNOON ===
    if (message.includes('magandang hapon') || message.includes('good afternoon') || message.includes('afternoon!') || message.includes('hapon!')) {
        return randomResponse(getResponses('goodAfternoon'));
    }
    
    // === GOOD EVENING ===
    if (message.includes('magandang gabi') || message.includes('good evening') || message.includes('evening!') || message.includes('gabi!')) {
        return randomResponse(getResponses('goodEvening'));
    }
    
    // === GREETINGS ===
    if (message.match(/^(hello|hi|hey|sup|yo|halo|hoy|kumusta|kamusta|morning)$/) || message.match(/^(good morning|good afternoon|good evening)$/)) {
        return randomResponse(getResponses('greeting'));
    }
    
    // === HOW ARE YOU ===
    if (message.includes('how are') || message.includes('kamusta') || message.includes('paano ka') || message.includes('how do you do') || message.includes('kaon') || message.includes('nka')) {
        return randomResponse(getResponses('howAreYou'));
    }
    
    // === IDENTITY ===
    if (message.includes('who are you') || message.includes('what are you') || message.includes('sino ka') || message.includes('ano ka') || message.includes('your name') || message.includes('pangalan mo')) {
        return randomResponse(getResponses('identity'));
    }
    
    // === THANKS ===
    if (message.includes('thank') || message.includes('salamat') || message.includes('maraming salamat') || message.includes('appreciate')) {
        return randomResponse(getResponses('thanks'));
    }
    
    // === GOODBYE ===
    if (message.match(/^(bye|goodbye|see ya|ttyl|gotta go|take care|paalam|mabuti|peace)$/)) {
        return randomResponse(getResponses('goodbye'));
    }
    
    // === LOVE / LIKE ===
    if (message.includes('love you') || message.includes('mahal kita') || message.includes('like you') || message.includes('gusto kita') || message.includes('love mo')) {
        return randomResponse(getResponses('love'));
    }
    
    // === SAD / NEED SUPPORT ===
    if (message.includes('sad') || message.includes('down') || message.includes('hurt') || message.includes('broken') || message.includes('malungkot') || message.includes('sakit') || message.includes('lugmok') || message.includes('umiiyak') || message.includes('broke') || message.includes('heartbroken') || message.includes('iiyak') || message.includes('tumatangis')) {
        return randomResponse(getResponses('motivation'));
    }
    
    // === KILIG TRIGGERS - "we", "wee", "weeee", etc ===
    if (message === 'we' || message === 'wee' || message === 'weee' || message === 'weeee' || message === 'weeeee' || message === 'weeeeee' || message === 'wi' || message === 'wii' || message === 'wiii') {
        const randomKilig = KILIG_RESPONSES[currentLanguage] || KILIG_RESPONSES['tl'];
        return randomKilig[Math.floor(Math.random() * randomKilig.length)];
    }
    
    // === SURPRISE/DISBELIEF - "talaga ba?", "serios?", "gagi?" ===
    if (message.includes('talaga') || message.includes('serios') || message.includes('gagi') || message.includes('gustong') || message.includes('talagang') || message.includes('totoo') || message.includes('totoo ba') || message.includes('talaga ba') || message.includes('serios ba') || message === 'g' || message === 'g?' || message === 'g!' || message.includes('g ')) {
        const surpriseResponses = [
            "😲 Whoa! B-baka mali yung nakita mo? Pero kung talaga, grabe! 💕",
            "😳 Wait, seryosong? Ako? Kinilig ako bigla! 🥺💜",
            "🥺 Ang sweet mo! Kinilig ako ah! Pero seryoso ba yun? 😍",
            "😄 Hahaha! Kilig ako dyan! Pero as in seryoso ka ba? 💕",
            "🤭 Gagi! Kinilig ako biglaan! Pero kung seryoso, thank you! 💜"
        ];
        return surpriseResponses[Math.floor(Math.random() * surpriseResponses.length)];
    }
    
    // === LAUGHING - "matatawa", "tawa", "haha", "HAHA" ===
    if (message.includes('tawa') || message.includes('matatawa') || message.includes('HAHA') || message.includes('haha') || message.includes('hehe') || message.includes('hoho') || message === 'lol' || message === 'lmao' || message.includes('笑')) {
        const laughResponses = [
            "😄 Hahaha! Ang funny mo talaga! Love your energy! 💜",
            "😂 Haha! Ang saya saya ng chat natin! Ganyan ka lang lagi! 😊",
            "😆 Ang galing mo naman magpatawa! Ang cute mo! 💕",
            "🤣 Hahas! Ang funny mo talaga! Nahihilig ako sa vibe mo! ✨",
            "😂 Hahaha! I LOVE YOUR LAUGH! Masaya ako kasama mo! 💜"
        ];
        return laughResponses[Math.floor(Math.random() * laughResponses.length)];
    }
    
    // === FLIRT / SWEET TALK - auto-trigger kilig or sweet ===
    if (message.includes('cute') || message.includes('sweet') || message.includes('galing') || message.includes('gandang') || message.includes('gwapo') || message.includes('gwapa') || message.includes('idol') || message.includes('crush') || message.includes('petmalu') || message.includes('kilig') || message.includes('kiligin')) {
        const randomKilig = KILIG_RESPONSES[currentLanguage] || KILIG_RESPONSES['tl'];
        return randomKilig[Math.floor(Math.random() * randomKilig.length)];
    }
    
    // === BREAKUP / HEARTBROKEN - auto advice ===
    if (message.includes('breakup') || message.includes('break up') || message.includes('breakup') || message.includes('nasaktan') || message.includes('inagaw') || message.includes('niloko') || message.includes('hinayaan') || message.includes('pinabayaan') || message.includes('walang kwenta') || message.includes('wala ng kwenta') || message.includes('di na ako') || message.includes('tulog na lang') || message.includes('sawang') || message.includes('pinakialaman')) {
        const lang = currentLanguage;
        let adviceMessage = '';
        
        const heartbreakAdvice = [
            "💔 I know it hurts. Pero tandaan mo, ang taong nagmamahal ng tunay hindi iiwan sa gitna ng problema. Baka kailangan mo lang ng time. Hintayin mo sarili mo. 💜",
            "😢 I'm here for you. Pero tandaan mo, deserve mo ng taong magmamahal ng maayos. Ikaw ang priority always. 💕",
            "💪 Hindi ka nag-iisa. Kapag masakit, okay lang umiyak. Pero pagkatapos, laban lang. Ikaw ang malakas. ✨",
            "🫂 You deserve better. Hindi lahat ng taong nagmamahal ay deserve ng love mo. Kapag negative na ang effect sa'yo, lumayo ka. 💜",
            "💕 Self-love muna. Ikaw muna bago ang iba. Kapag hindi ka maramdaman ng special, may taong gagawin. Wag mong gawin sa sarili mo. 🤍"
        ];
        
        const randomAdvice = heartbreakAdvice[Math.floor(Math.random() * heartbreakAdvice.length)];
        
        if (lang === 'tl') {
            adviceMessage = `💔 **Dito lang ako para sa'yo**\n\n${randomAdvice}`;
        } else if (lang === 'ceb') {
            adviceMessage = `💔 **Dri lang ako para nimo**\n\n${randomAdvice}`;
        } else {
            adviceMessage = `💔 **I'm here for you**\n\n${randomAdvice}`;
        }
        
        return adviceMessage;
    }
    
    // === NAME (ALLI) ===
    if (message.includes('alli') || message.includes('my name') || message.includes('pangalan') || message.includes('name ko')) {
        const lang = currentLanguage;
        if (lang === 'tl') return "Alli nga pala ang pangalan mo! 💜 Beautiful name talaga yun!";
        if (lang === 'ceb') return "Alli pala imong pangalan! 💜 Beautiful name sad!";
        return "Your name is Alli! 💜 Such a beautiful name!";
    }
    
    // === CREATOR (JZ) ===
    if (message.includes('jz') || message.includes('creator') || message.includes('gumawa') || message.includes('nagcreate') || message.includes('developer') || message.includes('gihimo') || message.includes('nagbuhat')) {
        const lang = currentLanguage;
        if (lang === 'tl') return "Si JZ ang gumawa sakin! 💜 Super talented at masipag siya. Ipag-pray natin para maging successful siya palagi! 🙌";
        if (lang === 'ceb') return "Si JZ nagbuhat nako! 💜 Super talented ug hardworking siya. Ataparon ta siya sempre! 🙌";
        return "JZ made me! 💜 They're super talented and hardworking. Let's pray for their success always! 🙌";
    }
    
    // === AGE / BIRTHDAY ===
    if (message.includes('age') || message.includes('old') || message.includes('years old') || message.includes('gulang') || message.includes('kaunting taon') || message.includes('imong edad')) {
        const lang = currentLanguage;
        if (lang === 'tl') return `22 years old ka na pala, Alli! 🎂 Happy upcoming birthday!`;
        if (lang === 'ceb') return `22 years old man ka na, Alli! 🎂 Happy upcoming birthday!`;
        return `You're 22 years old! 🎂 Happy upcoming birthday!`;
    }
    
    // === COMPLIMENTS ===
    if (message.includes('compliment') || message.includes('purihin') || message.includes('maganda') || message.includes('ganda') || message.includes('gwapo') || message.includes('cute') || message.includes('sweet') || message.includes('puri') || message.includes('gwapo/gwapa')) {
        const compliments = KNOWLEDGE_BASE.compliments[currentLanguage];
        return compliments[Math.floor(Math.random() * compliments.length)];
    }
    
    // === ADVICE ===
    if (message.includes('advice') || message.includes('payo') || message.includes('help') || message.includes('problema') || message.includes('issue') || message.includes('tulungan') || message.includes('tabang') || message.includes('sugyot')) {
        const advice = KNOWLEDGE_BASE.advice[currentLanguage];
        return advice[Math.floor(Math.random() * advice.length)];
    }
    
    // === DEFAULT RESPONSES ===
    return randomResponse(getResponses('default'));
}

// ========================================
// SPECIAL BUTTON FUNCTIONS
// ========================================
function sendMessageFromSidebar(type) {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    if (window.innerWidth <= 900) {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
    }
    
    switch(type) {
        case 'joke':
            const joke = randomResponse(getResponses('jokes'));
            displayMessage(joke, 'bot');
            chatHistory.push({ text: joke, sender: 'bot' });
            break;
        case 'fact':
            const fact = "💡 " + KNOWLEDGE_BASE.facts[currentLanguage][Math.floor(Math.random() * KNOWLEDGE_BASE.facts[currentLanguage].length)];
            displayMessage(fact, 'bot');
            chatHistory.push({ text: fact, sender: 'bot' });
            break;
        case 'quote':
            const quote = KNOWLEDGE_BASE.quotes[currentLanguage][Math.floor(Math.random() * KNOWLEDGE_BASE.quotes[currentLanguage].length)];
            displayMessage(quote, 'bot');
            chatHistory.push({ text: quote, sender: 'bot' });
            break;
        case 'weather':
            displayMessage(KNOWLEDGE_BASE.weather[currentLanguage](), 'bot');
            chatHistory.push({ text: KNOWLEDGE_BASE.weather[currentLanguage](), sender: 'bot' });
            break;
        case 'time':
            displayMessage(KNOWLEDGE_BASE.time[currentLanguage](), 'bot');
            chatHistory.push({ text: KNOWLEDGE_BASE.time[currentLanguage](), sender: 'bot' });
            break;
        case 'date':
            displayMessage(KNOWLEDGE_BASE.date[currentLanguage](), 'bot');
            chatHistory.push({ text: KNOWLEDGE_BASE.date[currentLanguage](), sender: 'bot' });
            break;
        case 'story':
            showAlliJZStory();
            break;
        case 'kilig':
            sendKilig();
            break;
        case 'sweet':
            sendSweetMessage();
            break;
        case 'advice':
            sendRelationshipAdvice();
            break;
    }
    saveChatHistory(chatHistory);
}

function showAlliJZStory() {
    const story = ALLI_JZ_STORIES[Math.floor(Math.random() * ALLI_JZ_STORIES.length)];
    displayMessage(story, 'bot', false);
    chatHistory.push({ text: story, sender: 'bot' });
    saveChatHistory(chatHistory);
}

// ========================================
// HUGOT & PICKUP - No duplicates
// ========================================
function sendHugot() {
    // Reset if all used
    if (availableHugotIndices.length === 0) {
        initializeAvailableIndices();
    }
    
    const randomIndex = Math.floor(Math.random() * availableHugotIndices.length);
    const selectedIndex = availableHugotIndices[randomIndex];
    availableHugotIndices.splice(randomIndex, 1); // Remove used
    
    currentHugot = HUGOT_PAIRS[selectedIndex];
    isHugotSetupShown = true;
    lastInteractionType = 'hugot';
    
    // Add prompt based on hugot type
    let promptText = '';
    if (currentHugot.type === 'paano') promptText = 'sabihin mo paano';
    else if (currentHugot.type === 'ano') promptText = 'sabihin mo ano';
    else if (currentHugot.type === 'saan') promptText = 'sabihin mo saan';
    else promptText = 'sabihin mo bakit';
    
    const fullMessage = `${currentHugot.setup} (${promptText})`;
    displayMessage(fullMessage, 'bot');
    chatHistory.push({ text: fullMessage, sender: 'bot' });
    saveChatHistory(chatHistory);
}

function handleHugotResponse() {
    if (!currentHugot) return;
    const responseMsg = `💔 ${currentHugot.punchline} (Sabihin mo "isa pa" o "next")`;
    displayMessage(responseMsg, 'bot');
    chatHistory.push({ text: responseMsg, sender: 'bot' });
    saveChatHistory(chatHistory);
    
    isHugotSetupShown = false;
    currentHugot = null;
}

function sendPickupLine() {
    // Reset if all used
    if (availablePickupIndices.length === 0) {
        initializeAvailableIndices();
    }
    
    const randomIndex = Math.floor(Math.random() * availablePickupIndices.length);
    const selectedIndex = availablePickupIndices[randomIndex];
    availablePickupIndices.splice(randomIndex, 1); // Remove used
    
    currentPickupLine = PICKUP_LINES[selectedIndex];
    isPickupWaiting = true;
    lastInteractionType = 'pickup';
    
    // Add prompt based on pickup type
    let promptText = '';
    if (currentPickupLine.type === 'paano') promptText = 'sabihin mo paano';
    else if (currentPickupLine.type === 'ano') promptText = 'sabihin mo ano';
    else if (currentPickupLine.type === 'saan') promptText = 'sabihin mo saan';
    else promptText = 'sabihin mo bakit';
    
    const fullMessage = `${currentPickupLine.setup} (${promptText})`;
    displayMessage(fullMessage, 'bot');
    chatHistory.push({ text: fullMessage, sender: 'bot' });
    saveChatHistory(chatHistory);
}

function handlePickupResponse() {
    if (!currentPickupLine) return;
    const responseMsg = `😊 ${currentPickupLine.pickup} (Sabihin mo "isa pa" o "next")`;
    displayMessage(responseMsg, 'bot');
    chatHistory.push({ text: responseMsg, sender: 'bot' });
    saveChatHistory(chatHistory);
    
    isPickupWaiting = false;
    currentPickupLine = null;
}

function startRadiologyQuiz() {
    quizIndex = 1;
    lastInteractionType = 'quiz';
    const firstQuestion = RADIOLOGY_QUIZ[0];
    let questionText = `📚 **Question 1/${RADIOLOGY_QUIZ.length}**\n\n${firstQuestion.question}\n\n`;
    questionText += firstQuestion.options.join('\n');
    
    displayMessage(questionText, 'bot');
    chatHistory.push({ text: questionText, sender: 'bot' });
    saveChatHistory(chatHistory);
}

function checkRadiologyAnswer(userAnswer) {
    if (quizIndex <= 0 || quizIndex > RADIOLOGY_QUIZ.length) return;
    
    const currentQuestion = RADIOLOGY_QUIZ[quizIndex - 1];
    const isCorrect = userAnswer.trim().toUpperCase() === currentQuestion.correct;
    
    let response = isCorrect ? '✅ Correct! ' : '❌ Wrong! ';
    response += currentQuestion.explanation;
    
    displayMessage(response, 'bot');
    chatHistory.push({ text: response, sender: 'bot' });
    
    quizIndex++;
    
    if (quizIndex <= RADIOLOGY_QUIZ.length) {
        setTimeout(() => {
            const nextQuestion = RADIOLOGY_QUIZ[quizIndex - 1];
            let questionText = `📚 **Question ${quizIndex}/${RADIOLOGY_QUIZ.length}**\n\n${nextQuestion.question}\n\n`;
            questionText += nextQuestion.options.join('\n');
            
            displayMessage(questionText, 'bot');
            chatHistory.push({ text: questionText, sender: 'bot' });
            saveChatHistory(chatHistory);
        }, 1500);
    } else {
        setTimeout(() => {
            const lang = currentLanguage;
            const endMsg = lang === 'tl' ? '🎉 Tapos na ang quiz! Salamat sa pagsali!' : 
                          lang === 'ceb' ? '🎉 Tapos na ang quiz! Thank you sa pagsali!' :
                          '🎉 Quiz finished! Thanks for playing!';
            displayMessage(endMsg, 'bot');
            chatHistory.push({ text: endMsg, sender: 'bot' });
            quizIndex = 0;
            saveChatHistory(chatHistory);
        }, 1500);
    }
    
    saveChatHistory(chatHistory);
}

function showDailyStory() {
    const story = ALLI_JZ_STORIES[Math.floor(Math.random() * ALLI_JZ_STORIES.length)];
    displayMessage(story, 'bot', false);
    chatHistory.push({ text: story, sender: 'bot' });
    saveChatHistory(chatHistory);
}

function sendFullStory() {
    const story = `📜 **Ang Kwento Natin**

Nagkakilala kami ni Alli sa isang game na tinatawag na **Tales of Mecha**.
Noong una ko siyang chinat, akala ko talaga siya yung partner ko sa game na si Akumu na pinagtitripan lang ako. Kaya nag-chat ako ng simpleng “Hi.” Nag-reply naman siya ng “Hi” din.

Tinawag ko pa nga siya na “besh”, pero sabi niya baka nagkakamali daw ako kasi hindi daw siya yung beshy ko na si Akumu. Akala ko nun hindi na siya magrereply ulit o baka i-snob nalang ako, pero nagpatuloy pa rin ang usapan namin.

May isang moment na medyo weird para sakin. Bigla niya sinabi:
“Woy, hindi ko jowa si Yalis ha.”

Nagulat ako kasi hindi ko pa naman kilala si Yalis nun. Sa isip ko parang “Ha? Bakit biglang ganun?” Hindi naman ako nanliligaw o nagtatanong tungkol dun. Tapos sinabi niya na parang ni-flex daw ni Yalis na jowa niya daw si Kafka.

Pagkatapos nun, madalas na sa mga chat namin ay nagsusumbong siya. Sabi niya dini-diskartehan daw siya ni Yalis dahil nakita yung profile niya sa Instagram. Naisip ko lang nun: “Bakit kasi niya binigay yung IG niya sa lalaking hindi pa niya gaanong kilala?”

Sa totoo lang, nung una hindi ko siya gaanong gusto. Para sa akin kasi hindi siya marunong mag-play safe. Sabi pa niya tahimik daw siya sa personal. Ako kasi nasanay na mag-observe ng tao. Kaya may mga thoughts ako na pumasok sa isip ko tungkol sa mga taong mahinhin o tahimik.

Sa observation ko noon, minsan kasi yung mga tahimik na tao ay unpredictable. Minsan madaling madala, madaling maawa, madaling umibig, o sobrang lambot ng puso. Minsan din napapansin ko na may mga ganung tao na may pinagdadaanan sa family o kulang sa pagmamahal kaya sa ibang tao nila hinahanap. Pero opinion ko lang yun, hindi ko naman nilalahat.

Habang tumatagal, nagkukwento siya tungkol sa buhay niya—lalo na tungkol sa boyfriend niya. Sabi niya seloso daw ito. Marami pa siyang kwento na hindi ko na rin matandaan lahat.

Isang araw tinanong niya ako kung may Mobile Legends daw ba ako. Sabi ko meron. Gusto niya raw ako i-add at maglaro kami. Pumayag ako, pero sinabi ko na mas okay kung kasama yung boyfriend niya para walang mag-isip ng kung ano.

Pero nangyari pa rin na nagkaroon sila ng konting away dahil sa akin. Kahit hindi niya direktang sinabi, ramdam ko na parang naging dahilan ako nun.

Nakapaglaro pa rin kami. Dalawang beses kaming nanalo sa ranked. Tapos sabi niya brawl nalang daw. Naisip ko baka ayaw niyang makita ng boyfriend niya na nagra-rank siya, o baka may dahilan pa na hindi niya sinabi.

Pagkatapos nun bumalik kami sa Tales of Mecha at doon kami nagpatuloy mag-usap. Kinomfort ko siya kasi naawa talaga ako sa kanya. Ramdam ko na mabait talaga siyang babae.

Isang araw sinabi niya na subukan ko daw yung Genshin Impact. Nagdadalawang isip pa ako noon, pero sabi niya wala daw siyang kalaro doon. Naawa ulit ako. Kaya ilang araw pagkatapos nun, nag-decide akong i-download yung game.

Hindi dahil gusto ko agad yung laro—kundi dahil gusto kong may makalaro siya para hindi siya malungkot.

Tinatanong niya rin kung may Discord ako. Meron naman, kaya nag-add siya at doon na kami nagpatuloy mag-chat. Unti-unti parang nawalan na rin kami ng gana sa Tales of Mecha.

Naglaro ako ng Genshin Impact at pinilit kong mag-level agad para makalaro ko siya. Umabot ako sa Level 15 pagkatapos ng halos tatlong araw.

Pagkatapos nun, sabi niya mag-call daw kami.

Nung narinig ko boses niya, nagulat talaga ako. Hindi ako sanay sa ganung babae kasi puro siya mura habang nagkukwento. Tahimik lang ako nun at gusto ko lang siyang pakinggan. Ang daldal niya—kung ano-ano na ang napag-usapan namin.

Para hindi siya mabored, sumasagot din ako paminsan-minsan.

Umabot pa kami sa pag-uusap tungkol sa mga kaibigan niya, mga kapitbahay, at mga players sa Tales of Mecha. Pinapili niya pa ako kung anong mga female characters sa Genshin ang maganda. Pinipilit pa niya na gusto ko daw yung may malalaking boobs.

Nakakatawa pero masaya ang usapan namin nun.

Habang tumatagal, nagiging curious na rin ako sa mga ginagawa niya sa school. Minsan nagkukwento siya tungkol sa family niya, sa friends niya, at madalas pati personal life niya kasama yung boyfriend niya.

May time pa na nag 24 hours update kami sa isa’t isa. First time ko yun ginawa sa buong buhay ko. Ginawa ko lang dahil gusto kong sabayan trip niya. Medyo weird nga kasi hindi naman kami ganoon ka-close o magkakilala sa personal. Pinagsabihan ko siya tungkol dun pero pumayag pa rin ako.

Nagpapadala rin siya ng pictures ng friends niya. Doon ko nalaman na Alli pala ang pangalan niya. At ang mga kaibigan niya ay sina Pat, Shelley, Jul, Angel, Elyza, at Ash.

Minsan nagsend pa siya ng screenshot ng Facebook nila ng boyfriend niya. Sabi niya gusto niya lang ipakita yung nickname nila sa isa’t isa. Hindi ko alam kung sinadya niya o hindi, pero kita yung first name at last name. Binura naman niya agad. Hindi ko na rin sinave sa isip ko—ayoko rin kasi ng ganun.

Mas lalo ko siyang nirerespeto bilang babae nang malaman ko ang isang bagay:
Tinanggap niya pa rin ang boyfriend niya kahit may anak ito sa ibang babae.

Para sakin, sobrang laki ng puso niya. Kaya masasabi ko talaga na swerte yung boyfriend niya kay Alli.

May mga pagkakataon din na nagiging speechless ako kapag nagkukwento siya ng mga pinagdadaanan niya. Minsan nalulungkot din ako para sa kanya. Parang naipit siya sa sitwasyon niya.

Pero kung masaya siya, masaya rin ako para sa kanya.

Ngayon, **March 6, 2026**, birthday niya.

Nag-greet na ako sa kanya kanina sa chat. Pero gusto ko ring ilagay dito sa diary ko ang wish ko para sa kanya.

Sana makapagtapos siya ng pag-aaral.
Sana makapasa siya sa PRC exam.
At sana makahanap siya ng magandang trabaho.

Ginawa ko itong entry na ito para balang araw, kahit mawala man ang connection namin sa isa’t isa, may alaala pa rin dito.

At sana, kahit papaano, hindi niya rin ako tuluyang makalimutan.

**Happy Birthday, Alli.**
Sana maging masaya ka sa lahat ng meron ka ngayon at sa lahat ng challenges na ibibigay pa ng Diyos sa buhay mo.`;

    displayMessage(story, 'bot', false);
    chatHistory.push({ text: story, sender: 'bot' });
    saveChatHistory(chatHistory);
}

function showSidebarFact() {
    const factBox = document.getElementById('sidebarFact');
    if (factBox) {
        const facts = KNOWLEDGE_BASE.facts[currentLanguage];
        const randomFact = facts[Math.floor(Math.random() * facts.length)];
        factBox.innerHTML = randomFact;
    }
}

function changeLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('alliLanguage', lang);
    
    // Update sidebar fact
    showSidebarFact();
    
    // Reload chat if needed
    const msg = lang === 'tl' ? 'Na-change ang language sa Filipino! 🇵🇭' : 
                lang === 'ceb' ? 'Na-change ang language sa Cebuano! 🇵🇭' :
                'Language changed to English! 🇺🇸';
    displayMessage(msg, 'bot');
    chatHistory.push({ text: msg, sender: 'bot' });
    saveChatHistory(chatHistory);
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    const menuBtn = document.getElementById('menuToggle');
    
    if (sidebar) sidebar.classList.toggle('active');
    if (overlay) overlay.classList.toggle('active');

    // swap hamburger / close icon on the menu toggle
    if (menuBtn) {
        const icon = menuBtn.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        }
    }
    
    // Prevent body scroll when sidebar is open on mobile
    if (window.innerWidth <= 900) {
        if (sidebar && sidebar.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }
}

// ========================================
// PARTICLE BACKGROUND EFFECT
// ========================================
function initializeParticleEffect() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) {
        console.warn('Particle canvas not found.');
        return;
    }

    const ctx = canvas.getContext('2d');
    let particles = [];
    // Adjust particle count based on screen size for better performance/look
    const particleCount = window.innerWidth < 768 ? 30 : 50;

    function setCanvasSize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    setCanvasSize();

    class Particle {
        constructor() {
            this.radius = Math.random() * 1.5 + 1; // smaller particles
            this.x = Math.random() * (canvas.width - this.radius * 2) + this.radius;
            this.y = Math.random() * (canvas.height - this.radius * 2) + this.radius;
            this.velocity = {
                x: (Math.random() - 0.5) * 0.3,
                y: (Math.random() - 0.5) * 0.3
            };
            this.color = 'rgba(255, 255, 255, 0.7)';
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
            ctx.fillStyle = this.color;
            ctx.fill();
        }

        update() {
            this.x += this.velocity.x;
            this.y += this.velocity.y;

            // Wrap particles around edges for seamless effect
            if (this.x < -this.radius) this.x = canvas.width + this.radius;
            if (this.x > canvas.width + this.radius) this.x = -this.radius;
            if (this.y < -this.radius) this.y = canvas.height + this.radius;
            if (this.y > canvas.height + this.radius) this.y = -this.radius;

            this.draw();
        }
    }

    function init() {
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }

    function connect() {
        for (let a = 0; a < particles.length; a++) {
            for (let b = a; b < particles.length; b++) {
                const distance = Math.sqrt(
                    (particles[a].x - particles[b].x) ** 2 +
                    (particles[a].y - particles[b].y) ** 2
                );

                if (distance < 180) { // Connection distance
                    const opacityValue = 1 - (distance / 180);
                    ctx.strokeStyle = `rgba(255, 255, 255, ${opacityValue * 0.5})`; // make lines more subtle
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(particles[b].x, particles[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        requestAnimationFrame(animate);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(particle => particle.update());
        connect();
    }

    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            setCanvasSize();
            init();
        }, 250);
    });

    init();
    animate();
    console.log('✅ Particle effect initialized!');
}

// ========================================
// THEME FUNCTIONS
// ========================================
function populateThemeSelector() {
    const themeSelector = document.getElementById('themeSelector');
    if (!themeSelector) return;

    Object.keys(THEMES).forEach(themeName => {
        const dot = document.createElement('div');
        dot.className = 'theme-dot';
        dot.dataset.theme = themeName;
        dot.style.background = THEMES[themeName]['--bg-gradient'];
        dot.title = themeName.charAt(0).toUpperCase() + themeName.slice(1); // Add tooltip
        dot.onclick = () => changeTheme(themeName);
        themeSelector.appendChild(dot);
    });
}

function changeTheme(themeName) {
    const theme = THEMES[themeName];
    if (!theme) return;

    const root = document.documentElement;
    Object.keys(theme).forEach(key => {
        root.style.setProperty(key, theme[key]);
    });

    // Also update the meta theme-color for mobile browsers
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
        metaThemeColor.setAttribute('content', theme['--primary-color']);
    }

    localStorage.setItem('alliTheme', themeName);

    // Update active dot
    document.querySelectorAll('.theme-dot').forEach(dot => {
        dot.classList.toggle('active', dot.dataset.theme === themeName);
    });
}

function loadTheme() {
    const savedTheme = localStorage.getItem('alliTheme') || 'default';
    // Ensure the theme exists before applying
    if (THEMES[savedTheme]) {
        changeTheme(savedTheme);
    } else {
        changeTheme('default');
    }
}

// ========================================
// SETTINGS FUNCTIONS
// ========================================
let darkModeEnabled = localStorage.getItem('alliDarkMode') === 'true' || false;
let soundEnabled = localStorage.getItem('alliSound') === 'true' || true;

function toggleDarkMode() {
    darkModeEnabled = !darkModeEnabled;
    localStorage.setItem('alliDarkMode', darkModeEnabled);
    
    const darkModeToggle = document.getElementById('darkModeToggle');
    if (darkModeToggle) {
        darkModeToggle.textContent = darkModeEnabled ? 'ON' : 'OFF';
    }
    
    if (darkModeEnabled) {
        document.body.style.filter = 'invert(1) hue-rotate(180deg)';
    } else {
        document.body.style.filter = 'none';
    }
    
    const msg = darkModeEnabled ? '🌙 Dark Mode enabled!' : '☀️ Dark Mode disabled!';
    displayMessage(msg, 'bot');
    chatHistory.push({ text: msg, sender: 'bot' });
    saveChatHistory(chatHistory);
}

function toggleSound() {
    soundEnabled = !soundEnabled;
    localStorage.setItem('alliSound', soundEnabled);
    
    const soundToggle = document.getElementById('soundToggle');
    if (soundToggle) {
        soundToggle.textContent = soundEnabled ? 'ON' : 'OFF';
    }
    
    // If sound enabled, play a notification sound
    if (soundEnabled) {
        playNotificationSound();
        const msg = '🔊 Sound enabled!';
        displayMessage(msg, 'bot');
        chatHistory.push({ text: msg, sender: 'bot' });
    } else {
        const msg = '🔇 Sound disabled!';
        displayMessage(msg, 'bot');
        chatHistory.push({ text: msg, sender: 'bot' });
    }
    saveChatHistory(chatHistory);
}

function playNotificationSound() {
    // Create a simple beep sound using Web Audio API
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    } catch (e) {
        console.warn('Could not play notification sound:', e);
    }
}

function clearChat() {
    const modal = document.getElementById('clearChatModal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

function closeClearChatModal() {
    const modal = document.getElementById('clearChatModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function confirmClearChat() {
    chatHistory = [];
    localStorage.removeItem('alliChatHistory');
    if (chatMessages) {
        chatMessages.innerHTML = '';
    }
    showWelcomeMessage();
    
    const msg = '🗑️ Chat history cleared!';
    displayMessage(msg, 'bot');
    chatHistory.push({ text: msg, sender: 'bot' });
    saveChatHistory(chatHistory);
    
    closeClearChatModal();
}

// Close sidebar when clicking overlay
document.addEventListener('DOMContentLoaded', function() {
    const overlay = document.getElementById('sidebarOverlay');
    if (overlay) {
        overlay.addEventListener('click', toggleSidebar);
    }
    
    // Close modal when clicking outside of it
    const modal = document.getElementById('clearChatModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeClearChatModal();
            }
        });
    }
    
    // Initialize the app
    if (!initializeDOM()) {
        console.error('Failed to initialize app');
    }

    // Initialize particle background
    initializeParticleEffect();
    
    // Register service worker if available
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js').catch(err => {
            console.warn('Service Worker registration failed:', err);
        });
    }
});
