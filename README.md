# English Fluency Platform

A comprehensive English learning application featuring 1:1 live conversations, interactive voice clubs, AI-powered feedback, and multi-level accessibility.

## Key Features

### Core Speaking Features
- **1:1 English Conversations**: Connect with language learners globally via live audio calls
- **Incognito Calling Mode**: Anonymous calls to create low-pressure learning environment
- **Interactive Voice Clubs**: Group audio discussion rooms on varied topics (premium)
- **Speaking Practice with AI Feedback**: Real-time pronunciation analysis and corrections
- **Fluency Scoring**: Dynamic rating based on peer feedback and AI analysis

### Learning & Analytics
- **Daily Vocabulary Boosters**: Bite-sized learning materials (vocabulary, idioms, phrases)
- **Performance Analytics**: Real-time dashboard with fluency milestones and peer evaluation
- **Peer-Driven Metrics**: User ratings calculated from peer feedback tags
- **Progress Tracking**: Clear improvement paths for learners
- **Conversation Simulations**: AI-powered practice scenarios

### Accessibility
- **Multilevel Learning**: Absolute beginners to advanced professionals
- **Free Daily Resources**: Idioms, phrasal verbs, vocabulary with translation tools
- **Multi-Platform**: Android (Google Play), iOS (Apple App Store), Web (Windows)

## Tech Stack

**Frontend:**
- React/React Native (Mobile)
- TypeScript
- WebRTC for peer-to-peer audio
- Redux for state management

**Backend:**
- Node.js + Express or Python + FastAPI
- PostgreSQL for relational data
- Redis for real-time features and caching
- WebSocket for real-time communication

**AI/ML & Speech:**
- Google Cloud Speech-to-Text or Azure Speech Services
- OpenAI / Claude API for feedback generation
- TensorFlow or PyTorch for fluency analysis

**Infrastructure:**
- Docker & Kubernetes
- AWS/GCP/Azure deployment
- Message Queue (RabbitMQ/Kafka) for async processing

## Project Structure

```
├── frontend/
│   ├── web/              # React web application
│   ├── mobile/           # React Native (iOS/Android)
│   └── shared/           # Shared components and logic
├── backend/
│   ├── api/              # REST API endpoints
│   ├── services/         # Business logic
│   ├── models/           # Database models
│   ├── middleware/       # Authentication, validation
│   ├── speech/           # Speech processing
│   ├── ai/               # AI feedback generation
│   └── websocket/        # Real-time communication
├── ml/
│   ├── fluency-analysis/ # Fluency scoring models
│   ├── pronunciation/    # Pronunciation checker
│   └── feedback-gen/     # AI feedback generation
├── docs/
│   ├── ARCHITECTURE.md
│   ├── API.md
│   └── DEPLOYMENT.md
└── docker/
    ├── Dockerfile
    └── docker-compose.yml
```

## Getting Started

See [docs/SETUP.md](./docs/SETUP.md) for detailed installation and development setup.

## Contributing

Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before submitting pull requests.

## License

MIT License - see [LICENSE](./LICENSE) for details
