/**
 * Brother data & site-wide constants.
 * Photos, letters, and voice recordings will be added as we build each brother's page.
 */

export const BROTHERS = [
  {
    id: 6,
    name: 'Arham',
    photo: '/images/brothers/arham1.jpg',
    letter: 'Happy Rakhi, my sweetest Arham! 🪢❤️ You may be way younger than me, but you’ve managed to make the cutest little corner in my heart for yourself. 🥹🫶🏻 Your innocence, your smile, and your adorable little ways make you so incredibly special to me. I hope you always stay this pure, happy and lovable. I’ll always be there to cheer for you, protect you, spoil you a little too much, and stand by you through everything. ❤️🧿 You’ll always be my precious little brother, no matter how big you grow. Love you sooo much, cutie! 🥹❤️✨',
    voice: null,
    memory: null,
    memoryText: 'The little corner of my heart',
    icon: '❤️',
    cubeColor: '#5B0E2D',
    isSpecial: true,
  },
  {
    id: 5,
    name: 'Veeranshh',
    photo: '/images/brothers/veeranshh1.jpg',
    letter: 'Happy Rakhi, Veeranshh! 🪢❤️ You’re the kind of brother who can turn the most normal moment into complete chaos and still somehow make it memorable. 😂 From your legendary nonsense to those moments when you quietly make everything better, you’re truly one of a kind. Never change… okay, maybe reduce the drama by 2% 😂😭. So grateful to have you in my life, and yes, unfortunately you’re stuck with me forever! ❤️🧿',
    voice: null,
    memory: null,
    memoryText: 'The Chaos Archive',
    icon: '🔥',
    cubeColor: '#8A7234',
    isSpecial: true,
  },
  {
    id: 3,
    name: 'Naksh',
    photo: '/images/brothers/naksh1.jpg',
    letter: 'Happy Rakhi, Naksh! 🪢❤️ Being my younger brother means you got the privilege of having me as your sister… honestly, your biggest blessing and your biggest problem at the same time. 😂 You may be younger, but the confidence you carry deserves a separate Rakhi! 😭😂 No matter how much we annoy each other, you’ll always have a special place in my heart. Love you endlessly, little troublemaker! 🫶🏻❤️🧿',
    voice: null,
    memory: null,
    memoryText: 'The Naksh Effect',
    icon: '😎',
    cubeColor: '#1B3A5C',
    isSpecial: true,
  },
  {
    id: 4,
    name: 'Hitansh',
    photo: '/images/brothers/hitansh1.jpg',
    letter: 'Happy Rakhi, Hitansh! 🫶🏻❤️ My younger brother, my permanent headache, and somehow the one who thinks he’s the boss! 😂 From irritating me 24/7 to being there whenever I need you, you’re genuinely one of my favourite idiots. 😭❤️ Love you more than all the roasting and fights could ever show! 🪢🧿',
    voice: null,
    memory: null,
    memoryText: 'Behind all the roasting',
    icon: '🙄',
    cubeColor: '#5B0E2D',
    isSpecial: true,
  },
  {
    id: 2,
    name: 'Manav',
    photo: '/images/brothers/manav1.jpg',
    letter: 'Happy Rakhi, Manav! 🫶🏻❤️ You’ve genuinely been there through all my thick and thin, survived my drama, listened to my endless nonsense, and still somehow chose to stay 😂😭. From being my support system to being my personal roasting machine, you’ve done it all! 🤦🏻♀️😂 I’m honestly lucky to have a brother like you—annoying, irritating, over-smart, but always there when it actually matters. ❤️🧿 Love you loads, idiot! Happy Rakhi! 🪢✨',
    voice: null,
    memory: null,
    memoryText: 'Through thick & thin',
    icon: '🤝',
    cubeColor: '#D4A843', // Warm antique gold
    isSpecial: true,
  },
  {
    id: 1,
    name: 'Priyansh',
    photo: '/images/brothers/priyansh1.jpg',
    letter: 'Happy Rakhi to Priyansh! ❤️😂 You’re literally just one year younger than me, yet somehow you have the maturity, wisdom and calmness of someone 20 years older! 😭😂 You’re younger by age but definitely an elderly soul in the best possible way — always sensible, caring and ready with your unnecessary-but-sometimes-correct advice. 😂❤️ Jokes apart, I’m genuinely lucky to have you. May our bond always stay full of love, endless teasing, stupid fights and the kind of comfort that only siblings understand. 🫶🏻 Happy Rakhi, Priyanshh❤️🧿',
    voice: null,
    memory: null,
    memoryText: 'The Elderly Soul',
    icon: '👴',
    cubeColor: '#8C7A5C', // Vintage Sepia/Gold Tone
    isSpecial: true,
  },
]

export const COLORS = {
  bgPrimary: '#FFFDF8',
  bgSecondary: '#FDFBF4',
  bgTertiary: '#FAFAFA',
  gold: '#D4A843',
  goldBright: '#EBB432',
  goldDim: '#B38F36',
  champagne: '#F8F1E1',
  pearl: '#FFFFFF',
  deepMaroon: '#5B0E2D',
  maroonSoft: '#7A133C',
  royalBlue: '#1B3A5C',
  emerald: '#2E7D32',
  saffron: '#F4900C',
  cream: '#FFFDF8',
  warmWhite: '#FFFFFF',
}

export const QUOTES = {
  hero: 'A thread of love,\na bond of a lifetime.',
  heroSub: 'Happy Raksha Bandhan',
  blessing: 'May this thread protect you, always.',
  ending: [
    'Distance changes. Life changes.',
    'But some bonds never do.',
  ],
  finalSign: 'Happy Raksha Bandhan ❤️',
  treasure: 'Rakhi bandhne ka gift toh banta hai ❤️',
  treasureSub: 'Scan karo.',
}

export const DEFAULT_WISHES = [
  { x: 20, y: 30, text: 'My brothers ❤️' },
  { x: 65, y: 45, text: 'Together forever' },
  { x: 40, y: 70, text: 'Unbreakable bond' },
  { x: 80, y: 25, text: 'Love you all ✨' },
]

// UPI link for QR code — will be updated
export const UPI_LINK = 'upi://pay?pa=placeholder@upi&pn=Sister&am=&cu=INR'
