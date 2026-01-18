# Circle Tap Game - Design Guidelines

## Brand Identity

**Purpose**: A fast-paced reaction game where players tap matching colored circles within 3 seconds to score points.

**Aesthetic Direction**: **Bold/Striking** - High contrast, geometric precision, instant visual feedback. Think arcade cabinet meets modern minimalism. The app feels FAST and RESPONSIVE.

**Memorable Element**: Explosive particle effects when circles are tapped correctly, paired with a pulsing countdown timer that creates urgency.

## Navigation Architecture

**Type**: Stack-Only (linear game flow)

**Screens**:
1. Home/Menu - Start game, view high score
2. Game Canvas - Active gameplay
3. Game Over - Results and replay option

**No Authentication**: Single-player local game with persistent high score stored locally.

## Screen Specifications

### 1. Home/Menu Screen
- **Purpose**: Launch game and display best score
- **Layout**:
  - No header
  - Centered content, not scrollable
  - Top inset: insets.top + Spacing.xl
  - Bottom inset: insets.bottom + Spacing.xl
- **Components**:
  - App title (large, bold typography)
  - "TAP TO START" primary button (full-width, rounded)
  - High score display (subtle, secondary text above button)
  - Illustration: Hero graphic showing colorful circles
- **Visual**: Clean centered layout with breathing room

### 2. Game Canvas Screen
- **Purpose**: Active gameplay area
- **Layout**:
  - No header (fullscreen game)
  - Non-scrollable canvas
  - Floating timer display (top-right corner with top inset: insets.top + Spacing.m)
  - Floating score counter (top-left corner with top inset: insets.top + Spacing.m)
  - Target color indicator (bottom-center, above bottom inset: insets.bottom + Spacing.xl)
- **Components**:
  - Canvas with 5-8 randomly positioned circles (varying sizes)
  - Countdown timer (3.0s → 0.0s, bold, large numbers)
  - Score display (current points)
  - Target color swatch with label "TAP THIS COLOR"
  - Circles: 60-100px diameter, solid fills, no borders
- **Interactions**:
  - Circles pulse/scale slightly to feel alive
  - Correct tap: circle explodes with particle effect, score increments, new round starts immediately
  - Wrong tap: subtle shake animation, no score change
  - Timer reaches 0: transition to Game Over
- **Visual**: Immersive, distraction-free. Timer turns red in final second.

### 3. Game Over Screen
- **Purpose**: Display results and offer replay
- **Layout**:
  - No header
  - Centered content, not scrollable
  - Top inset: insets.top + Spacing.xl
  - Bottom inset: insets.bottom + Spacing.xl
- **Components**:
  - "GAME OVER" heading
  - Final score (large, emphasized number)
  - High score comparison ("Best: X")
  - "PLAY AGAIN" primary button
  - "HOME" secondary button (text-style)
  - Empty state: Encouraging message on first loss
- **Visual**: Celebratory if high score beaten, encouraging otherwise

## Color Palette

**Primary Colors** (for game circles - use ALL):
- Electric Cyan: `#00F0FF`
- Neon Pink: `#FF0080`
- Acid Yellow: `#F0FF00`
- Vibrant Orange: `#FF6600`
- Laser Purple: `#9D00FF`

**UI Colors**:
- Background: `#0A0A0F` (near-black with blue tint)
- Surface: `#1A1A24` (cards, elevated elements)
- Text Primary: `#FFFFFF`
- Text Secondary: `#8A8A9E` (low-contrast secondary info)
- Success: `#00FF88` (correct tap feedback)
- Danger: `#FF3366` (timer warning, wrong tap)

**Color Logic**: Game circles use saturated neon colors against dark background for maximum clarity and energy.

## Typography

**Font**: Montserrat (Google Font) - geometric, bold, modern
- **Display**: Montserrat Bold, 48px (titles, scores)
- **Heading**: Montserrat Bold, 24px (section headers)
- **Body**: Montserrat SemiBold, 16px (instructions, labels)
- **Caption**: Montserrat Medium, 14px (secondary info)

Timer uses tabular numbers for smooth countdown animation.

## Visual Design

**Touchable Feedback**:
- Buttons: Scale down to 0.95 on press
- Circles: No shadow (flat, punchy aesthetic)
- Primary button: Floating with subtle shadow (shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.10, shadowRadius: 2)

**Motion**:
- Circle spawn: Fade in + scale from 0.8 to 1.0 (200ms)
- Correct tap: Explode into 8-12 particles matching circle color
- Wrong tap: Horizontal shake (3 quick oscillations)
- Timer: Pulse effect in final second

**Icons**: Feather icons from @expo/vector-icons for any UI elements (home, replay icons if needed)

## Assets to Generate

1. **icon.png**
   - Description: Stylized neon circle burst on dark background
   - WHERE USED: Device home screen

2. **splash-icon.png**
   - Description: Simplified geometric circle design
   - WHERE USED: App launch screen

3. **hero-circles.png**
   - Description: Playful cluster of overlapping colorful circles (using game palette)
   - WHERE USED: Home screen, centered above start button

4. **empty-first-loss.png**
   - Description: Encouraging illustration with single circle and "Try again!" mood
   - WHERE USED: Game Over screen on first loss

**Asset Style**: Geometric, clean vector-style illustrations with gradients using game colors. No clipart - modern, minimal, energetic.