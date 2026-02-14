import { Equation, GridCell } from './types';

// Grid Dimensions: 11 columns x 12 rows
export const COLS = 11;
export const ROWS = 12;

// Heart Outline Pattern (1 = Heart Part, 0 = Background)
const HEART_MAP = [
  0, 0, 1, 1, 1, 0, 1, 1, 1, 0, 0, // Row 0
  0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, // Row 1
  1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, // Row 2
  1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, // Row 3
  1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, // Row 4
  1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, // Row 5
  1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, // Row 6
  0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, // Row 7
  0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, // Row 8
  0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, // Row 9
  0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, // Row 10
  0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, // Row 11
];

const EMOJI_PAIRS = [
  { en: "Rose", emoji: "🌹" }, { en: "Tulip", emoji: "🌷" },
  { en: "Daisy", emoji: "🌼" }, { en: "Sunflower", emoji: "🌻" },
  { en: "Bouquet", emoji: "💐" }, { en: "Hibiscus", emoji: "🌺" },
  { en: "Love", emoji: "❤️" }, { en: "Heart", emoji: "💖" },
  { en: "Letter", emoji: "💌" }, { en: "Kiss", emoji: "💋" },
  { en: "Ring", emoji: "💍" }, { en: "Diamond", emoji: "💎" },
  { en: "Gift", emoji: "🎁" }, { en: "Party", emoji: "🎉" },
  { en: "Balloon", emoji: "🎈" }, { en: "Music", emoji: "🎵" },
  { en: "Song", emoji: "🎤" }, { en: "Dance", emoji: "💃" },
  { en: "Dream", emoji: "💭" }, { en: "Idea", emoji: "💡" },
  { en: "Star", emoji: "⭐" }, { en: "Moon", emoji: "🌙" },
  { en: "Sun", emoji: "☀️" }, { en: "Cloud", emoji: "☁️" },
  { en: "Rain", emoji: "🌧️" }, { en: "Snow", emoji: "❄️" },
  { en: "Fire", emoji: "🔥" }, { en: "Water", emoji: "💧" },
  { en: "Ocean", emoji: "🌊" }, { en: "Mountain", emoji: "⛰️" },
  { en: "Tree", emoji: "🌳" }, { en: "Palm", emoji: "🌴" },
  { en: "Cactus", emoji: "🌵" }, { en: "Leaf", emoji: "🍃" },
  { en: "Smile", emoji: "😊" }, { en: "Laugh", emoji: "😂" },
  { en: "Cool", emoji: "😎" }, { en: "Angel", emoji: "👼" },
  { en: "Devil", emoji: "😈" }, { en: "Ghost", emoji: "👻" },
  { en: "Cat", emoji: "🐱" }, { en: "Dog", emoji: "🐶" },
  { en: "Fox", emoji: "🦊" }, { en: "Bear", emoji: "🐻" },
  { en: "Panda", emoji: "🐼" }, { en: "Koala", emoji: "🐨" },
  { en: "Tiger", emoji: "🐯" }, { en: "Lion", emoji: "🦁" },
  { en: "Unicorn", emoji: "🦄" }, { en: "Butterfly", emoji: "🦋" },
  { en: "Bee", emoji: "🐝" }, { en: "Ladybug", emoji: "🐞" },
  { en: "Fish", emoji: "🐠" }, { en: "Whale", emoji: "🐳" },
  { en: "Dolphin", emoji: "🐬" }, { en: "Penguin", emoji: "🐧" },
  { en: "Bird", emoji: "🐦" }, { en: "Eagle", emoji: "🦅" },
  { en: "Owl", emoji: "🦉" }, { en: "Strawberry", emoji: "🍓" },
  { en: "Cherry", emoji: "🍒" }, { en: "Apple", emoji: "🍎" },
  { en: "Peach", emoji: "🍑" }, { en: "Lemon", emoji: "🍋" },
  { en: "Candy", emoji: "🍬" }, { en: "Chocolate", emoji: "🍫" },
  { en: "Cookie", emoji: "🍪" }, { en: "Cake", emoji: "🍰" },
  { en: "Coffee", emoji: "☕" }, { en: "Tea", emoji: "🍵" },
  { en: "Pizza", emoji: "🍕" }, { en: "Burger", emoji: "🍔" },
  { en: "Fries", emoji: "🍟" }, { en: "Sushi", emoji: "🍣" },
  { en: "House", emoji: "🏠" }, { en: "Castle", emoji: "🏰" },
  { en: "Car", emoji: "🚗" }, { en: "Plane", emoji: "✈️" },
  { en: "Rocket", emoji: "🚀" }, { en: "Bike", emoji: "🚲" },
  { en: "Watch", emoji: "⌚" }, { en: "Phone", emoji: "📱" },
  { en: "Camera", emoji: "📷" }, { en: "Book", emoji: "📖" },
  { en: "Art", emoji: "🎨" }, { en: "Game", emoji: "🎮" },
  { en: "Key", emoji: "🔑" }, { en: "Lock", emoji: "🔒" },
  { en: "Peace", emoji: "✌️" }, { en: "Victory", emoji: "🏆" },
  { en: "Luck", emoji: "🍀" }, { en: "Magic", emoji: "✨" }
];

// Helper to create a simple equation for a given answer
function generateMathEquation(answer: number): string {
  const types = ['add', 'sub', 'mul', 'div', 'linear'];
  const type = types[Math.floor(Math.random() * types.length)];

  switch (type) {
    case 'add': {
      const b = Math.floor(Math.random() * 15) + 1;
      return `x + ${b} = ${answer + b}`;
    }
    case 'sub': {
      const b = Math.floor(Math.random() * 10) + 1;
      return `x - ${b} = ${answer - b}`;
    }
    case 'mul': {
      if (answer > 20 && Math.random() > 0.3) {
         const b = Math.floor(Math.random() * 20) + 1;
         return `x + ${b} = ${answer + b}`;
      }
      const m = Math.floor(Math.random() * 4) + 2;
      return `${m}x = ${answer * m}`;
    }
    case 'div': {
        const divisors = [];
        for (let i = 2; i <= 9; i++) {
            if (answer % i === 0) divisors.push(i);
        }
        if (divisors.length > 0) {
            const d = divisors[Math.floor(Math.random() * divisors.length)];
            return `x / ${d} = ${answer / d}`;
        }
        const b = Math.floor(Math.random() * 10) + 1;
        return `x + ${b} = ${answer + b}`;
    }
    case 'linear': {
        const m = 2;
        const b = Math.floor(Math.random() * 10) + 1;
        return `${m}x + ${b} = ${m * answer + b}`;
    }
    default:
        return `x = ${answer}`;
  }
}

const totalCells = COLS * ROWS;
const splitIndex = Math.floor(totalCells / 2); // Split point for numbers vs words

export const INITIAL_GRID: GridCell[] = [];
const equationsList: Equation[] = [];

// First pass: Build the grid structure
for (let i = 0; i < totalCells; i++) {
  const isHeart = HEART_MAP[i] === 1;
  let value: number | string;

  if (i < splitIndex) {
    // First half: Numbers
    value = i + 1;
  } else {
    // Second half: Emojis
    const emojiIndex = (i - splitIndex) % EMOJI_PAIRS.length;
    value = EMOJI_PAIRS[emojiIndex].emoji;
  }
  
  INITIAL_GRID.push({
    id: i,
    row: Math.floor(i / COLS),
    col: i % COLS,
    isHeart,
    value,
    isSolved: false
  });
}

// Second pass: Generate equations for the heart cells
const heartCells = INITIAL_GRID.filter(c => c.isHeart);

heartCells.forEach((cell, index) => {
    let question: string;
    
    if (typeof cell.value === 'number') {
        question = generateMathEquation(cell.value);
    } else {
        // Find the English pair for the Emoji
        const pair = EMOJI_PAIRS.find(p => p.emoji === cell.value);
        question = pair ? pair.en : "Error";
    }

    equationsList.push({
        id: index,
        question: question,
        answer: cell.value
    });
});

// Randomize equation order
for (let i = equationsList.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [equationsList[i], equationsList[j]] = [equationsList[j], equationsList[i]];
}

export const EQUATIONS = equationsList;