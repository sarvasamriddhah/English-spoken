# API Documentation

## Base URL
```
http://localhost:5000/api/v1
```

## Authentication

All protected endpoints require JWT token in Authorization header:
```
Authorization: Bearer <token>
```

## Response Format

All responses follow this format:

```json
{
  "success": true,
  "data": {},
  "message": "Success",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

---

## User Endpoints

### Register
```
POST /auth/register

Body:
{
  "email": "user@example.com",
  "password": "secure_password",
  "name": "John Doe",
  "proficiencyLevel": "beginner"
}

Response: { token, user }
```

### Login
```
POST /auth/login

Body:
{
  "email": "user@example.com",
  "password": "secure_password"
}

Response: { token, user }
```

### Get User Profile
```
GET /users/me
Headers: Authorization: Bearer <token>

Response: { user }
```

### Update Profile
```
PUT /users/me
Headers: Authorization: Bearer <token>

Body:
{
  "name": "Jane Doe",
  "proficiencyLevel": "intermediate",
  "bio": "English learner"
}

Response: { user }
```

---

## Calling Endpoints

### Initiate 1:1 Call
```
POST /calls/initiate
Headers: Authorization: Bearer <token>

Body:
{
  "incognito": false,
  "targetLanguage": "en"
}

Response: { callId, matchedUser, signalingUrl }
```

### Accept Call
```
POST /calls/:callId/accept
Headers: Authorization: Bearer <token>

Response: { callId, initiatorUser }
```

### End Call
```
POST /calls/:callId/end
Headers: Authorization: Bearer <token>

Body:
{
  "duration": 300,
  "audioQuality": "good"
}

Response: { callId, endedAt }
```

### Get Call History
```
GET /calls/history
Headers: Authorization: Bearer <token>

Query: ?limit=20&offset=0

Response: { calls: [], total }
```

---

## Rating & Feedback Endpoints

### Submit Peer Rating
```
POST /ratings/submit
Headers: Authorization: Bearer <token>

Body:
{
  "callId": "call_123",
  "rating": 4,
  "tags": ["clear_pronunciation", "good_grammar", "confidence"],
  "comment": "Great conversation!"
}

Response: { ratingId, createdAt }
```

### Get User Ratings
```
GET /users/:userId/ratings

Response: {
  "averageRating": 4.5,
  "totalRatings": 24,
  "tags": {
    "clear_pronunciation": 0.92,
    "good_grammar": 0.88
  }
}
```

---

## Voice Clubs Endpoints

### Create Voice Club
```
POST /voice-clubs/create
Headers: Authorization: Bearer <token>

Body:
{
  "title": "Business English Discussion",
  "topic": "business",
  "description": "Discuss business English",
  "maxParticipants": 10,
  "startTime": "2024-01-01T10:00:00Z",
  "duration": 3600
}

Response: { clubId, createdAt }
```

### Join Voice Club
```
POST /voice-clubs/:clubId/join
Headers: Authorization: Bearer <token>

Response: { clubId, participants }
```

### Get Active Clubs
```
GET /voice-clubs/active

Query: ?topic=business&limit=10

Response: { clubs: [] }
```

---

## Content Endpoints

### Get Daily Vocabulary
```
GET /content/vocabulary/daily
Headers: Authorization: Bearer <token>

Response: {
  "word": "serendipity",
  "definition": "...",
  "exampleUsage": "...",
  "pronunciation": "url_to_audio",
  "relatedWords": []
}
```

### Get Idioms
```
GET /content/idioms/daily
Headers: Authorization: Bearer <token>

Response: { idiom, meaning, example }
```

### Get Phrasal Verbs
```
GET /content/phrasal-verbs/daily
Headers: Authorization: Bearer <token>

Response: { phrasalVerb, meaning, examples: [] }
```

---

## Analytics Endpoints

### Get User Dashboard
```
GET /analytics/dashboard
Headers: Authorization: Bearer <token>

Response: {
  "fluencyScore": 72,
  "totalCalls": 45,
  "averageCallDuration": 480,
  "weeklyTrend": [],
  "weakAreas": ["pronunciation", "vocabulary"],
  "badges": ["first_call", "week_streak_7"]
}
```

### Get Detailed Analytics
```
GET /analytics/detailed
Headers: Authorization: Bearer <token>

Query: ?period=monthly

Response: {
  "fluencyMetrics": {},
  "speakingRate": {},
  "accuracyMetrics": {},
  "vocabularyMetrics": {},
  "trends": []
}
```

### Get Peer Comparison
```
GET /analytics/peer-comparison
Headers: Authorization: Bearer <token>

Response: {
  "userScore": 72,
  "peerAverage": 65,
  "percentile": 75,
  "similarUsers": []
}
```

---

## AI Practice Endpoints

### Start AI Conversation
```
POST /ai-practice/start
Headers: Authorization: Bearer <token>

Body:
{
  "scenario": "job_interview",
  "difficulty": "intermediate",
  "topic": "software_engineer"
}

Response: { sessionId, initialPrompt, audioUrl }
```

### Submit User Response
```
POST /ai-practice/:sessionId/respond
Headers: Authorization: Bearer <token>
Content-Type: multipart/form-data

Form Data:
{
  "audio": <audio_file>,
  "transcript": "My response text"
}

Response: {
  "aiResponse": "...",
  "feedback": {
    "pronunciation": 0.85,
    "grammar": 0.90,
    "fluency": 0.80
  },
  "audioUrl": "url_to_ai_response"
}
```

### End AI Session
```
POST /ai-practice/:sessionId/end
Headers: Authorization: Bearer <token>

Response: {
  "sessionId",
  "feedback": {},
  "summary": "..."
}
```

---

## Error Responses

```json
{
  "success": false,
  "error": {
    "code": "INVALID_TOKEN",
    "message": "Token has expired",
    "details": {}
  },
  "timestamp": "2024-01-01T00:00:00Z"
}
```

### Common Error Codes
- `INVALID_TOKEN` - JWT token is invalid or expired
- `NOT_AUTHENTICATED` - No token provided
- `INSUFFICIENT_PERMISSIONS` - User doesn't have permission
- `RESOURCE_NOT_FOUND` - Resource doesn't exist
- `VALIDATION_ERROR` - Input validation failed
- `INTERNAL_SERVER_ERROR` - Server error

---

## WebSocket Events

### Call Signaling
```
Events:
- call:offer
- call:answer
- call:ice-candidate
- call:end
- call:quality-update
```

### Voice Club Events
```
Events:
- club:user-joined
- club:user-left
- club:message
- club:ended
```

### Real-Time Notifications
```
Events:
- notification:call-request
- notification:new-match
- notification:achievement-unlocked
```
