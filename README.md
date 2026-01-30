# ♠♥♦♣ Royal Blackjack Casino

A professional casino-style Blackjack game built with **Next.js**, **TypeScript**, and **Zustand** for state management.

## 🎰 Project Structure

```
blackJack/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page
│   └── globals.css         # Global styles
│
├── components/
│   ├── CasinoTable.tsx     # Main game container
│   ├── BettingBar.tsx      # Chip selection and betting
│   ├── DealerSection.tsx   # Dealer area with avatar
│   ├── PlayerSection.tsx   # Player area with avatar
│   ├── ControlsBar.tsx     # Game action buttons
│   ├── Card.tsx            # Card component
│   ├── Chip.tsx           # Chip component
│   └── AvatarSelector.tsx  # Avatar selection
│
├── lib/
│   ├── game/
│   │   ├── Card.ts         # Card class
│   │   ├── Shoe.ts         # Shoe (deck) class
│   │   ├── Hand.ts         # Hand class
│   │   └── BlackjackGame.ts # Main game logic
│   └── store/
│       └── gameStore.ts    # Zustand state store
│
└── types/
    └── game.ts             # TypeScript type definitions
```

## 🚀 Quick Start

### 1. Navigate to Project Directory

```bash
cd games/blackJack
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Development Server

```bash
npm run dev
```

### 4. Open in Browser

Visit: `http://localhost:3000`

## 🎮 Game Features

### Real Casino Rules
- **6-deck shoe** (automatically reshuffled when low)
- **Dealer hits soft 17**
- **Blackjack pays 3:2**
- **Insurance pays 2:1**
- Minimum bet: **$10**
- Maximum bet: **$1,000**
- Starting balance: **$1,000**

### Available Actions
- ✋ **Hit** - Take another card
- ✋ **Stand** - End your turn
- 💰 **Double Down** - Double bet, take one more card
- ✂️ **Split** - Split pairs into two hands (up to 3 hands)
- 🏳️ **Surrender** - Give up, lose half bet
- 🛡️ **Insurance** - Bet when dealer shows Ace

### Interface Features
- Beautiful casino green felt table
- Animated card dealing
- Professional chip selector ($10, $25, $50, $100, $500)
- Real-time balance and bet tracking
- Multi-hand play support
- Responsive design (works on mobile)
- Avatar selection

## 🎨 Casino Styling

- **Gold and dark blue theme**
- **Royal casino aesthetic** with proper fonts
- **Realistic cards** with suits (♠ ♥ ♦ ♣)
- **Green felt table** with wood trim
- **Animated card dealing** and effects
- **Win/loss animations**

## 🛠️ Technical Details

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **State Management:** Zustand
- **Styling:** CSS with animations
- **Game Logic:** Client-side TypeScript classes
- **State:** Client-side Zustand store

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 How to Play

1. **Place Your Bet**
   - Click chips to select bet amount
   - Minimum $10, maximum $1000
   - Click "DEAL" to start

2. **Play Your Hand(s)**
   - Use **Hit** to take cards
   - Use **Stand** to end your turn
   - **Double** on first two cards if confident
   - **Split** pairs to create two hands
   - **Surrender** to lose half bet and give up

3. **Dealer Plays**
   - Dealer automatically plays by casino rules
   - Hits until 17 or higher (hits soft 17)

4. **Win/Loss**
   - Winnings added to balance automatically
   - Game continues automatically if you have funds
   - Refresh page to start over

## 🏆 Winning Conditions

- **Blackjack** (Ace + 10-value card) pays **3:2**
- Regular win pays **1:1**
- **Push** (tie) returns your bet
- **Bust** (over 21) loses your bet
- **Dealer bust** wins for player

## 🔧 Requirements

- Node.js 18+ 
- npm or yarn

## 📝 License

Feel free to use and modify this project!

---

**Ready to play?** Navigate to `games/blackJack`, run `npm run dev` and visit `http://localhost:3000` 🎰


# When_you_r_bored
