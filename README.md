# Colony

Colony is a real-time strategy (RTS) game in the style of Age of Empires.

Genre: It is a classic Real-Time Strategy (RTS) game. This means gameplay involves building a base, managing resources, training an army, researching technologies, and engaging in combat in real time.
Setting: The game is set on an intersteller colony planet, allowing players to lead one of several types of colony ships, with different capabilities and supplies, to establish a colony on the planet. Other colony ships will arrive at the same time, competing for resources.
Gameplay Mechanics: Players advance their settlements through "landing site," "colony," and "city" phases, which unlock new buildings and units. It features both land and naval units and multiplayer functionality.

## Getting Started

### Prerequisites

- Python 3.8 or higher
- pip (Python package manager)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/captainkirk99/colony.git
cd colony
```

2. Create and activate a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

### Running the Application

1. Start the Flask development server:
```bash
python backend/app.py
```

2. Open your browser and navigate to:
```
http://localhost:5000
```

You should see the Colony RTS welcome page with a "Hello World" message from the backend API.

### Project Structure

```
colony/
├── backend/
│   └── app.py          # Flask application and API endpoints
├── frontend/
│   ├── index.html      # Main HTML page
│   ├── style.css       # Styling
│   └── app.js          # Frontend JavaScript
└── requirements.txt    # Python dependencies
```
