-- Users table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  bio TEXT,
  proficiency_level VARCHAR(50) NOT NULL CHECK (proficiency_level IN ('beginner', 'intermediate', 'advanced')),
  avatar_url VARCHAR(255),
  is_verified BOOLEAN DEFAULT FALSE,
  subscription_tier VARCHAR(50) DEFAULT 'free' CHECK (subscription_tier IN ('free', 'premium', 'pro')),
  subscription_expires_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_proficiency_level ON users(proficiency_level);

-- Calls table
CREATE TABLE IF NOT EXISTS calls (
  id UUID PRIMARY KEY,
  initiator_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  receiver_id UUID REFERENCES users(id) ON DELETE CASCADE,
  status VARCHAR(50) NOT NULL CHECK (status IN ('pending', 'active', 'ended', 'cancelled')),
  incognito BOOLEAN DEFAULT FALSE,
  duration_seconds INTEGER,
  audio_quality VARCHAR(50),
  call_recording_url VARCHAR(255),
  started_at TIMESTAMP,
  ended_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_calls_initiator_id ON calls(initiator_id);
CREATE INDEX idx_calls_receiver_id ON calls(receiver_id);
CREATE INDEX idx_calls_status ON calls(status);
CREATE INDEX idx_calls_created_at ON calls(created_at);

-- Ratings table
CREATE TABLE IF NOT EXISTS ratings (
  id UUID PRIMARY KEY,
  call_id UUID NOT NULL REFERENCES calls(id) ON DELETE CASCADE,
  rater_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  rated_user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  tags JSONB,
  comment TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_ratings_call_id ON ratings(call_id);
CREATE INDEX idx_ratings_rated_user_id ON ratings(rated_user_id);
CREATE INDEX idx_ratings_created_at ON ratings(created_at);

-- Voice clubs table
CREATE TABLE IF NOT EXISTS voice_clubs (
  id UUID PRIMARY KEY,
  creator_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  topic VARCHAR(100) NOT NULL,
  max_participants INTEGER DEFAULT 10,
  current_participants INTEGER DEFAULT 0,
  status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'scheduled', 'ended', 'cancelled')),
  start_time TIMESTAMP NOT NULL,
  end_time TIMESTAMP,
  duration INTEGER,
  recording_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_voice_clubs_creator_id ON voice_clubs(creator_id);
CREATE INDEX idx_voice_clubs_topic ON voice_clubs(topic);
CREATE INDEX idx_voice_clubs_status ON voice_clubs(status);
CREATE INDEX idx_voice_clubs_start_time ON voice_clubs(start_time);

-- Voice club participants table
CREATE TABLE IF NOT EXISTS voice_club_participants (
  id UUID PRIMARY KEY,
  club_id UUID NOT NULL REFERENCES voice_clubs(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  left_at TIMESTAMP,
  UNIQUE(club_id, user_id)
);

CREATE INDEX idx_voice_club_participants_club_id ON voice_club_participants(club_id);
CREATE INDEX idx_voice_club_participants_user_id ON voice_club_participants(user_id);

-- Vocabulary table
CREATE TABLE IF NOT EXISTS vocabulary (
  id UUID PRIMARY KEY,
  word VARCHAR(255) NOT NULL UNIQUE,
  definition TEXT NOT NULL,
  example_usage TEXT,
  pronunciation_url VARCHAR(255),
  difficulty_level VARCHAR(50) CHECK (difficulty_level IN ('beginner', 'intermediate', 'advanced')),
  related_words JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_vocabulary_difficulty_level ON vocabulary(difficulty_level);

-- Idioms table
CREATE TABLE IF NOT EXISTS idioms (
  id UUID PRIMARY KEY,
  idiom VARCHAR(255) NOT NULL UNIQUE,
  meaning TEXT NOT NULL,
  example TEXT,
  pronunciation_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Phrasal verbs table
CREATE TABLE IF NOT EXISTS phrasal_verbs (
  id UUID PRIMARY KEY,
  phrasal_verb VARCHAR(255) NOT NULL UNIQUE,
  meaning TEXT NOT NULL,
  examples JSONB,
  pronunciation_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- AI Practice sessions table
CREATE TABLE IF NOT EXISTS ai_practice_sessions (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  scenario VARCHAR(100) NOT NULL,
  difficulty VARCHAR(50) NOT NULL CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  topic VARCHAR(100),
  status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'completed', 'abandoned')),
  feedback JSONB,
  started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP
);

CREATE INDEX idx_ai_practice_sessions_user_id ON ai_practice_sessions(user_id);
CREATE INDEX idx_ai_practice_sessions_scenario ON ai_practice_sessions(scenario);

-- AI Practice exchanges table (conversation turns)
CREATE TABLE IF NOT EXISTS ai_practice_exchanges (
  id UUID PRIMARY KEY,
  session_id UUID NOT NULL REFERENCES ai_practice_sessions(id) ON DELETE CASCADE,
  user_message TEXT NOT NULL,
  ai_response TEXT NOT NULL,
  user_audio_url VARCHAR(255),
  ai_audio_url VARCHAR(255),
  feedback JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_ai_practice_exchanges_session_id ON ai_practice_exchanges(session_id);

-- User analytics table
CREATE TABLE IF NOT EXISTS user_analytics (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  total_calls INTEGER DEFAULT 0,
  total_call_duration INTEGER DEFAULT 0,
  average_call_duration FLOAT DEFAULT 0,
  fluency_score FLOAT DEFAULT 0,
  weekly_calls INTEGER DEFAULT 0,
  vocabulary_learned INTEGER DEFAULT 0,
  last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_user_analytics_user_id ON user_analytics(user_id);
CREATE INDEX idx_user_analytics_fluency_score ON user_analytics(fluency_score);

-- User achievements/badges table
CREATE TABLE IF NOT EXISTS user_badges (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  badge_name VARCHAR(100) NOT NULL,
  badge_description TEXT,
  earned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, badge_name)
);

CREATE INDEX idx_user_badges_user_id ON user_badges(user_id);

-- Feedback tags table
CREATE TABLE IF NOT EXISTS feedback_tags (
  id UUID PRIMARY KEY,
  tag_name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT
);

-- Insert default feedback tags
INSERT INTO feedback_tags (id, tag_name, description) VALUES
  ('d1e2f3g4-h5i6-j7k8-l9m0-n1o2p3q4r5s6', 'clear_pronunciation', 'Clear and understandable pronunciation'),
  ('e2f3g4h5-i6j7-k8l9-m0n1-o2p3q4r5s6t7', 'good_grammar', 'Good grammar and sentence structure'),
  ('f3g4h5i6-j7k8-l9m0-n1o2-p3q4r5s6t7u8', 'good_pace', 'Appropriate speaking pace'),
  ('g4h5i6j7-k8l9-m0n1-o2p3-q4r5s6t7u8v9', 'confidence', 'High confidence in speaking'),
  ('h5i6j7k8-l9m0-n1o2-p3q4-r5s6t7u8v9w0', 'vocabulary_rich', 'Rich vocabulary usage'),
  ('i6j7k8l9-m0n1-o2p3-q4r5-s6t7u8v9w0x1', 'active_listener', 'Good listening and comprehension'),
  ('j7k8l9m0-n1o2-p3q4-r5s6-t7u8v9w0x1y2', 'helpful_corrections', 'Willing to correct errors'),
  ('k8l9m0n1-o2p3-q4r5-s6t7-u8v9w0x1y2z3', 'engaging', 'Engaging and enjoyable conversation partner')
ON CONFLICT DO NOTHING;

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at columns
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_calls_updated_at BEFORE UPDATE ON calls
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_voice_clubs_updated_at BEFORE UPDATE ON voice_clubs
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
