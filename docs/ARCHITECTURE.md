# System Architecture

## Overview

The English Fluency Platform is built on a microservices architecture with clear separation between real-time communication, learning services, and AI processing.

## Core Components

### 1. User Service
- User authentication & profiles
- Profile levels (beginner, intermediate, advanced)
- Subscription management
- User preferences & settings

### 2. Calling & Real-Time Service
- WebRTC peer-to-peer audio connections
- Incognito mode matching algorithm
- Call quality management
- Real-time signaling via WebSocket

### 3. Voice Club Service
- Create and manage discussion rooms
- Topic management
- Participant management
- Recording and archiving (optional)

### 4. Speech Processing Service
- Audio stream processing
- Speech-to-text conversion
- Audio quality analysis
- Accent detection

### 5. AI Feedback Service
- Pronunciation scoring
- Grammar checking
- Fluency analysis
- Real-time feedback generation

### 6. Analytics Service
- Fluency metrics calculation
- Peer rating aggregation
- Learning progress tracking
- Dashboard data compilation

### 7. Content Service
- Daily vocabulary curation
- Idiom & phrasal verb library
- Conversation simulation scenarios
- Resource management

## Data Flow

### Call Flow (1:1 Conversation)
1. User initiates call request → Matching Service
2. Matching Service finds compatible peer → Notification
3. Peer accepts → WebRTC signaling starts
4. Audio streams → Speech Processing Service
5. Real-time feedback → AI Feedback Service
6. Call ends → Analytics Service processes metrics
7. Peer rating submitted → Peer-Driven Metrics updated

### Learning Flow
1. Daily content curated → Content Service
2. User accesses dashboard → Analytics aggregated
3. Performance metrics displayed → User Dashboard
4. User works on weak areas → Personalized recommendations

## Technology Decisions

### WebRTC for P2P Audio
- Low latency
- No server-side audio processing overhead
- Natural peer-to-peer connections
- Better privacy (data doesn't traverse server)

### Speech-to-Text API
- High accuracy for multiple accents
- Real-time streaming capability
- Language detection

### Redis for Real-Time State
- User presence tracking
- Call state management
- Leaderboard caching
- Session management

### PostgreSQL for Persistent Data
- User data, profiles, history
- Call logs and metadata
- Learning resources
- Analytics snapshots

## Scalability Considerations

- **Horizontal Scaling**: Stateless backend services
- **Real-Time Scaling**: Redis pub/sub for WebSocket distribution
- **ML Model Serving**: Separate ML service cluster
- **Content Delivery**: CDN for daily resources
- **Database**: Read replicas for analytics queries

## Security

- End-to-end encryption for audio (WebRTC DTLS-SRTP)
- Incognito mode hashes user identities
- API authentication via JWT
- Rate limiting on all endpoints
- PII data encryption at rest
