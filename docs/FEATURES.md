# Feature Specifications

## 1. 1:1 English Conversations

### Description
Live audio calls between users and random language learners globally.

### Requirements
- Peer-to-peer audio using WebRTC
- Call duration tracking
- Audio quality metrics
- Call history logging
- Ability to disconnect/end calls
- Optional call recording (with consent)

### Implementation
- Match users based on proficiency level
- Prevent geographic matching restrictions
- Queue system for waiting users
- Timeout after 5 mins of no connection

---

## 2. Incognito Calling Mode

### Description
Anonymous calls where user identity is hidden.

### Requirements
- No user names visible during calls
- Generate anonymous identifiers (User_A, User_B)
- Hide profile pictures
- Separate rating system for anonymous calls
- Optional: Voice modulation to further obscure identity

### Implementation
- Token-based anonymous session IDs
- Hash user identities in logs
- Separate database table for anonymous metrics

---

## 3. Interactive Voice Clubs

### Description
Group audio discussion rooms (3-20 participants) on specific topics.

### Requirements
- Create public voice clubs with topics
- Join existing clubs
- Real-time participant list
- Topic-specific prompts/discussion guides
- Recording of discussions (optional)
- Time-limited sessions (30-60 mins)

### Implementation
- Topic categories (Business, Travel, Technology, etc.)
- Premium feature (subscription required)
- Moderation tools for club hosts
- Post-session summary generation

---

## 4. Daily Vocabulary Boosters

### Description
Daily bite-sized learning content.

### Requirements
- Push notifications for daily content
- Vocabulary word + definition + example usage
- Idioms and phrasal verbs
- Pronunciation guide (audio)
- Related words
- Built-in translation tools

### Implementation
- Curated content database (1000+ words)
- Scheduled delivery system
- User level-based content selection
- Spaced repetition algorithm for review

---

## 5. Performance Analytics Dashboard

### Description
Real-time tracking of fluency metrics and improvement paths.

### Requirements
- Fluency score (0-100)
- Speaking time statistics
- Accuracy metrics
- Call history with ratings
- Comparison with peer average
- Improvement trends (weekly/monthly)
- Weak area identification
- Badges/milestones

### Implementation
- Real-time calculation using WebSocket
- Graphical charts (Chart.js / Recharts)
- Export analytics as PDF
- Goal setting and tracking

---

## 6. Peer-Driven Metrics

### Description
Fluency ratings calculated from peer feedback.

### Requirements
- Post-call feedback form (1-5 star + optional tags)
- Feedback tags: Clear pronunciation, Good grammar, Good pace, Confidence, etc.
- Anonymous rating collection
- Mathematical aggregation algorithm
- Protection against rating manipulation
- Public rating display (with permission)

### Implementation
- Minimum 3 ratings before score is public
- Outlier detection and removal
- Weight recent ratings higher
- Separate ratings for different speaking aspects

---

## 7. AI Speaking Practice with Feedback

### Description
Practice conversations with AI providing real-time feedback.

### Requirements
- Pre-built conversation scenarios
- Real-time pronunciation correction
- Grammar and vocabulary suggestions
- Fluency recommendations
- Confidence scoring
- Difficulty levels (A1-C2 CEFR)

### Implementation
- OpenAI/Claude for conversational AI
- Speech-to-text for user input
- Real-time API streaming
- Audio synthesis for AI voice (Google Cloud TTS)

---

## 8. Pronunciation Analysis

### Description
Detailed pronunciation feedback on user speech.

### Requirements
- Word-level pronunciation accuracy
- Stress and intonation feedback
- Visual waveform display
- Comparison with native speaker
- Phonetic transcription (IPA)

### Implementation
- Google Cloud Speech-to-Text Confidence scores
- Custom ML model for stress detection
- Librosa for audio processing
- Visual feedback UI

---

## 9. Fluency Scoring

### Description
Comprehensive fluency assessment.

### Requirements
- Speech rate (words/minute)
- Pause frequency and duration
- Vocabulary diversity (unique word count)
- Grammar accuracy
- Confidence level
- Combined fluency score (0-100)

### Implementation
- Real-time calculation during calls
- ML model trained on native speaker data
- Adaptive scoring based on proficiency level

---

## 10. Conversation Simulations

### Description
AI-powered role-play scenarios for practice.

### Requirements
- Scenario categories (Job Interview, Restaurant, Hotel, etc.)
- Multiple difficulty levels
- Natural AI responses
- Feedback on each exchange
- Scenario completion tracking

### Implementation
- LLM-based conversation engine
- Pre-defined scenarios with branching paths
- Session history logging

---

## 11. Progress Tracking

### Description
Comprehensive progress visualization.

### Requirements
- Call statistics (total calls, average duration)
- Proficiency level progression
- Vocabulary learned count
- Weak areas identification
- Goal completion tracking
- Comparison metrics (vs. own past, vs. peer average)

### Implementation
- Historical data aggregation
- Trend analysis
- Personalized recommendations
- Export functionality

---

## 12. Multi-Platform Availability

### Requirements
- **Web (Windows/Mac/Linux)**: React + TypeScript
- **iOS**: React Native or Swift
- **Android**: React Native or Kotlin
- Cross-platform state synchronization
- Offline capability (limited)

### Implementation
- Shared backend API
- Platform-specific native modules for audio
- Cross-platform testing

---

## 13. User Levels

### Beginner (A1-A2)
- Limited vocabulary practice
- Simple conversation scenarios
- Pronunciation focus
- Basic voice clubs

### Intermediate (B1-B2)
- Full feature access
- Advanced voice clubs
- Business English options
- Peer feedback enabled

### Advanced (C1-C2)
- Interview preparation
- Professional English
- Advanced analytics
- Mentoring capabilities

---

## 14. Subscription Tiers

### Free
- Limited 1:1 calls (3/day)
- Daily vocabulary access
- AI conversation simulations (limited)
- Basic analytics
- Ads supported

### Premium
- Unlimited 1:1 calls
- Voice clubs access
- Advanced analytics
- Ad-free experience
- Priority matching
- Call recording
- Content downloads

### Pro
- Everything in Premium
- 1:1 coaching with native speakers
- Custom learning paths
- Advanced group features
- API access for integrations
