# FinancePunk: From Copper Coins to Brass Empire

An addictive steampunk incremental clicker game where you start with a single copper coin and work your way up to owning an industrial foundry!

## 🎮 Game Features

### Core Mechanics
- **Click to Earn**: Click the mechanical coin press or press SPACE to forge coins
- **Satisfying Feedback**: Visual coin dropping animations and mechanical sound effects
- **Progressive Scaling**: Start with 1 coin per click, scale up to millions

### Upgrade System
1. **⚙ Steam Engine**: Automated coin production mechanism
2. **⚡ Tesla Coil**: Electrical amplification for passive growth
3. **🔧 Mechanical Engineer**: Optimizes production speed
4. **🏭 Industrial Foundry**: Mass production facility with multipliers

### Progression System
- **Copper Workshop** → **Steam Workshop** → **Tesla Laboratory** → **Mechanical Assembly** → **Industrial Foundry**
- Each facility type unlocks as you upgrade your mechanical systems
- Exponential growth mechanics keep the game engaging

### Visual & Audio
- Steampunk aesthetic with brass, copper, and steel colors
- Mechanical coin press with animated coin dropping
- Floating coin animations for visual feedback
- Web Audio API mechanical sound effects
- Responsive design for mobile and desktop

## 🚀 How to Run

### Prerequisites
- Java 21 or higher
- Maven 3.6 or higher
- A web server (Tomcat, Jetty, etc.)

### Quick Start
1. **Build the project**:
   ```bash
   mvn clean package
   ```

2. **Deploy to your web server**:
   - Copy the generated WAR file from `target/GameITF-1.0-SNAPSHOT.war`
   - Deploy to your servlet container (Tomcat, Jetty, etc.)

3. **Access the game**:
   - Open your browser and navigate to `http://localhost:8080/GameITF-1.0-SNAPSHOT/`
   - Or whatever your server's base URL is

### Alternative: Simple HTTP Server
If you just want to test the frontend without the Java backend:

1. Navigate to the `src/main/webapp` directory
2. Start a simple HTTP server:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Python 2
   python -m SimpleHTTPServer 8000
   
   # Node.js (if you have http-server installed)
   npx http-server -p 8000
   ```
3. Open `http://localhost:8000` in your browser

## 🎯 Game Tips

- **Start forging**: Every click earns you coins
- **Buy Steam Engine first**: This gives you passive income
- **Upgrade strategically**: Each upgrade increases in cost exponentially
- **Reach the Industrial Foundry**: The ultimate goal with massive multipliers
- **Use keyboard shortcuts**: Press SPACE to click instead of using the mouse
- **Your progress auto-saves**: Game saves every 30 seconds to localStorage

## 🛠️ Technical Details

### Frontend
- **HTML5**: Semantic markup with modern structure
- **CSS3**: Advanced styling with gradients, animations, and responsive design
- **JavaScript ES6+**: Object-oriented game logic with classes and modules
- **Web Audio API**: Dynamic coin dropping sound effects
- **LocalStorage**: Automatic game save/load functionality

### Backend
- **Java 21**: Modern Java features
- **Servlet API**: RESTful endpoints for future features
- **Jackson**: JSON processing for API responses
- **Maven**: Dependency management and build automation

### Architecture
- **Client-side game logic**: All game mechanics run in the browser
- **Progressive enhancement**: Works without JavaScript backend
- **Modular design**: Easy to extend with new features
- **Responsive**: Works on desktop, tablet, and mobile

## 🔮 Future Enhancements

- **Leaderboards**: Compare scores with other players
- **Achievements**: Unlock special rewards for milestones
- **Prestige System**: Reset progress for permanent bonuses
- **Multiplayer**: Compete with friends
- **Mobile App**: Native iOS/Android versions
- **Cloud Save**: Sync progress across devices

## 🎨 Customization

The game is designed to be easily customizable:

- **CSS Variables**: Easy color scheme changes
- **Game Balance**: Adjust upgrade costs and multipliers in `game.js`
- **Visual Effects**: Modify animations and transitions
- **Sound Effects**: Replace or add new audio feedback

## 📱 Browser Compatibility

- **Chrome/Edge**: Full support with Web Audio API
- **Firefox**: Full support
- **Safari**: Full support (iOS 11+)
- **Mobile Browsers**: Responsive design works on all modern mobile browsers

---

**Enjoy your journey from copper workshop to industrial empire! ⚙️💰**
