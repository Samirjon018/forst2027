-- frost27 Tilaklar Devori (Wishes Wall) va Tabriknomalar sxemasi

CREATE TABLE IF NOT EXISTS holiday_wishes (
  id BIGSERIAL PRIMARY KEY,
  author_name VARCHAR(80) NOT NULL,
  message TEXT NOT NULL CHECK (char_length(message) BETWEEN 3 AND 400),
  locale VARCHAR(5) NOT NULL DEFAULT 'uz' CHECK (locale IN ('uz', 'en', 'ru')),
  theme_accent VARCHAR(20) NOT NULL DEFAULT 'cyan',
  likes_count INTEGER NOT NULL DEFAULT 0 CHECK (likes_count >= 0),
  is_approved BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS greeting_cards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recipient_name VARCHAR(80) NOT NULL,
  sender_name VARCHAR(80) NOT NULL,
  wish_text TEXT NOT NULL CHECK (char_length(wish_text) BETWEEN 3 AND 500),
  template_code VARCHAR(32) NOT NULL DEFAULT 'aurora-gold',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_holiday_wishes_created_at
  ON holiday_wishes (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_holiday_wishes_locale
  ON holiday_wishes (locale);

CREATE INDEX IF NOT EXISTS idx_greeting_cards_created_at
  ON greeting_cards (created_at DESC);
