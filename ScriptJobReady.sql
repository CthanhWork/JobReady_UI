-- =========================================================
-- Social Recruiting (School Project) - Full Schema (PostgreSQL)
-- Chat 1–1 using direct_conversations
-- Idempotent objects creation (create-if-not-exists)
-- =========================================================
CREATE EXTENSION IF NOT EXISTS pgcrypto;  -- gen_random_uuid()

-- =========================================================
-- ENUM types
-- =========================================================
DO $$
BEGIN
  -- Auth / account
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'auth_provider_enum') THEN
    CREATE TYPE auth_provider_enum AS ENUM ('local','google','github','facebook','apple');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'role_enum') THEN
    CREATE TYPE role_enum AS ENUM ('candidate','company','admin');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'account_status_enum') THEN
    CREATE TYPE account_status_enum AS ENUM ('active','suspended','banned','unverified');
  END IF;

  -- Generic / content
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'visibility_enum') THEN
    CREATE TYPE visibility_enum AS ENUM ('public','connections','private');
  END IF;

  -- Employment
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'employment_type_enum') THEN
    CREATE TYPE employment_type_enum AS ENUM ('full_time','part_time','intern','contract','freelance');
  END IF;

  -- Social graph
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'connection_status_enum') THEN
    CREATE TYPE connection_status_enum AS ENUM ('pending','accepted','declined','blocked','cancelled');
  END IF;

  -- Chat
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'message_type_enum') THEN
    CREATE TYPE message_type_enum AS ENUM ('text','image','file','system');
  END IF;

  -- Reports/moderation
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'report_target_enum') THEN
    CREATE TYPE report_target_enum AS ENUM ('post','account','message');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'report_reason_enum') THEN
    CREATE TYPE report_reason_enum AS ENUM ('spam','harassment','hate','nsfw','fake_profile','illegal','other');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'report_status_enum') THEN
    CREATE TYPE report_status_enum AS ENUM ('open','reviewing','action_taken','dismissed');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'moderation_action_enum') THEN
    CREATE TYPE moderation_action_enum AS ENUM ('hide_post','suspend_account','warn','none');
  END IF;

  -- Notifications
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'notification_type_enum') THEN
    CREATE TYPE notification_type_enum AS ENUM (
      'NEW_MESSAGE','NEW_CONNECTION_REQUEST','CONNECTION_ACCEPTED',
      'POST_REPORTED_RESULT','SYSTEM_ANNOUNCEMENT',
      'PAYMENT_SUCCESS','PAYMENT_FAILED','SUBSCRIPTION_RENEWED','SUBSCRIPTION_EXPIRING'
    );
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'notification_channel_enum') THEN
    CREATE TYPE notification_channel_enum AS ENUM ('inapp','email','push');
  END IF;

  -- Monetization
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'subscription_status_enum') THEN
    CREATE TYPE subscription_status_enum AS ENUM ('active','cancelled','expired','past_due');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'period_enum') THEN
    CREATE TYPE period_enum AS ENUM ('monthly','quarterly','yearly');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'payment_status_enum') THEN
    CREATE TYPE payment_status_enum AS ENUM ('pending','succeeded','failed','refunded');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'txn_direction_enum') THEN
    CREATE TYPE txn_direction_enum AS ENUM ('in','out');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'txn_method_enum') THEN
    CREATE TYPE txn_method_enum AS ENUM ('bank_transfer','card','momo','zalopay','internal');
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'txn_ref_type_enum') THEN
    CREATE TYPE txn_ref_type_enum AS ENUM ('subscription','ad','refund','manual','penalty');
  END IF;

  -- Wallet status (separate from account status)
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'wallet_status_enum') THEN
    CREATE TYPE wallet_status_enum AS ENUM ('active','frozen','closed');
  END IF;
END$$;

-- =========================================================
-- Core: Accounts / Dictionaries / Profiles
-- =========================================================
CREATE TABLE IF NOT EXISTS accounts (
  account_id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username          VARCHAR(64) UNIQUE NOT NULL,
  email             VARCHAR(255) UNIQUE NOT NULL,
  password_hash     TEXT,
  auth_provider     auth_provider_enum NOT NULL DEFAULT 'local',
  role              role_enum NOT NULL,
  status            account_status_enum NOT NULL DEFAULT 'active',
  email_verified_at TIMESTAMPTZ,
  last_login_at     TIMESTAMPTZ,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT password_required_when_local
    CHECK ((auth_provider <> 'local') OR (password_hash IS NOT NULL))
);

COMMENT ON TABLE accounts IS 'Tài khoản người dùng (ứng viên/công ty/admin).';

CREATE TABLE IF NOT EXISTS positions (
  position_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        VARCHAR(128) UNIQUE NOT NULL,
  slug        VARCHAR(128) UNIQUE NOT NULL,
  description TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS company_types (
  company_type_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name            VARCHAR(128) UNIQUE NOT NULL,
  slug            VARCHAR(128) UNIQUE NOT NULL,
  description     TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS companies (
  company_id      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id      UUID UNIQUE NOT NULL REFERENCES accounts(account_id),
  company_name    VARCHAR(255) UNIQUE NOT NULL,
  company_type_id UUID REFERENCES company_types(company_type_id),
  website         TEXT,
  size_range      VARCHAR(32),
  founded_year    INT,
  country         VARCHAR(128),
  logo_url        TEXT,
  about           TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS candidates (
  candidate_id      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id        UUID UNIQUE NOT NULL REFERENCES accounts(account_id),
  full_name         VARCHAR(128),
  headline          VARCHAR(255),
  summary           TEXT,
  years_experience  INT,
  position_id       UUID REFERENCES positions(position_id),
  skills            TEXT,
  location_city     VARCHAR(128),
  location_country  VARCHAR(128),
  avatar_url        TEXT,
  github_url        TEXT,
  linkedin_url      TEXT,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =========================================================
-- Employment Histories
-- =========================================================
CREATE TABLE IF NOT EXISTS employment_histories (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  candidate_id     UUID NOT NULL REFERENCES candidates(candidate_id) ON DELETE CASCADE,
  company_id       UUID REFERENCES companies(company_id),
  company_name     VARCHAR(255),
  position_title   VARCHAR(255),
  position_id      UUID REFERENCES positions(position_id),
  employment_type  employment_type_enum NOT NULL DEFAULT 'full_time',
  start_date       DATE NOT NULL,
  end_date         DATE,
  is_current       BOOLEAN NOT NULL DEFAULT FALSE,
  location_city    VARCHAR(128),
  location_country VARCHAR(128),
  description      TEXT,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT emp_dates_valid CHECK (end_date IS NULL OR end_date >= start_date)
);

CREATE INDEX IF NOT EXISTS idx_emphist_candidate ON employment_histories(candidate_id);
CREATE INDEX IF NOT EXISTS idx_emphist_company ON employment_histories(company_id);
CREATE INDEX IF NOT EXISTS idx_emphist_start ON employment_histories(start_date);

-- =========================================================
-- Social: Posts / Tags / Votes / Post Medias / Reposts
-- =========================================================
CREATE TABLE IF NOT EXISTS posts (
  post_id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_account_id UUID NOT NULL REFERENCES accounts(account_id),
  content           TEXT NOT NULL,
  visibility        visibility_enum NOT NULL DEFAULT 'public',
  upvote_count      INT NOT NULL DEFAULT 0,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_posts_author_created ON posts(author_account_id, created_at DESC);

CREATE TABLE IF NOT EXISTS tags (
  tag_id      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        VARCHAR(64) UNIQUE NOT NULL,
  slug        VARCHAR(64) UNIQUE NOT NULL,
  description TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS post_tags (
  post_id UUID NOT NULL REFERENCES posts(post_id) ON DELETE CASCADE,
  tag_id  UUID NOT NULL REFERENCES tags(tag_id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, tag_id)
);

CREATE TABLE IF NOT EXISTS votes (
  post_id    UUID NOT NULL REFERENCES posts(post_id) ON DELETE CASCADE,
  account_id UUID NOT NULL REFERENCES accounts(account_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (post_id, account_id)
);

CREATE TABLE IF NOT EXISTS post_medias (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id     UUID NOT NULL REFERENCES posts(post_id) ON DELETE CASCADE,
  url         TEXT NOT NULL,
  mime_type   VARCHAR(128),
  size_bytes  BIGINT,
  width       INT,
  height      INT,
  blurhash    VARCHAR(128),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS reposts (
  repost_id     UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id       UUID NOT NULL REFERENCES posts(post_id) ON DELETE CASCADE,
  by_account_id UUID NOT NULL REFERENCES accounts(account_id),
  quote_text    TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT uq_reposts_unique UNIQUE (post_id, by_account_id)
);

-- =========================================================
-- Social Graph: Follows / Connections
-- =========================================================
CREATE TABLE IF NOT EXISTS follows (
  follower_account_id UUID NOT NULL REFERENCES accounts(account_id),
  followee_account_id UUID NOT NULL REFERENCES accounts(account_id),
  created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (follower_account_id, followee_account_id),
  CONSTRAINT follow_self CHECK (follower_account_id <> followee_account_id)
);

CREATE TABLE IF NOT EXISTS connections (
  connection_id  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  requester_id   UUID NOT NULL REFERENCES accounts(account_id),
  addressee_id   UUID NOT NULL REFERENCES accounts(account_id),
  status         connection_status_enum NOT NULL DEFAULT 'pending',
  requested_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  responded_at   TIMESTAMPTZ,
  message        TEXT,
  CONSTRAINT connection_self CHECK (requester_id <> addressee_id)
);

-- Unique normalized pair (A-B == B-A)
CREATE UNIQUE INDEX IF NOT EXISTS uq_connections_pair_norm
  ON connections (LEAST(requester_id, addressee_id), GREATEST(requester_id, addressee_id));

CREATE INDEX IF NOT EXISTS idx_connections_addressee_status ON connections(addressee_id, status);

-- =========================================================
-- Chat 1–1: Direct Conversations / Chat Messages / Message Attachments
-- =========================================================
CREATE TABLE IF NOT EXISTS direct_conversations (
  conversation_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_a          UUID NOT NULL REFERENCES accounts(account_id),
  user_b          UUID NOT NULL REFERENCES accounts(account_id),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT dc_distinct CHECK (user_a <> user_b)
);

-- Enforce one conversation per pair (A-B == B-A)
CREATE UNIQUE INDEX IF NOT EXISTS uq_dc_pair_norm
  ON direct_conversations ((LEAST(user_a, user_b)), (GREATEST(user_a, user_b)));

CREATE TABLE IF NOT EXISTS chat_messages (
  message_id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id   UUID NOT NULL REFERENCES direct_conversations(conversation_id) ON DELETE CASCADE,
  sender_account_id UUID NOT NULL REFERENCES accounts(account_id),
  message_type      message_type_enum NOT NULL DEFAULT 'text',
  message           TEXT,
  is_seen           BOOLEAN NOT NULL DEFAULT FALSE,
  sent_at           TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_chat_messages_conv_sent ON chat_messages(conversation_id, sent_at);
CREATE INDEX IF NOT EXISTS idx_chat_messages_sender ON chat_messages(sender_account_id, sent_at);

CREATE TABLE IF NOT EXISTS message_attachments (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  message_id  UUID NOT NULL REFERENCES chat_messages(message_id) ON DELETE CASCADE,
  url         TEXT NOT NULL,
  mime_type   VARCHAR(128),
  size_bytes  BIGINT,
  file_name   TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =========================================================
-- Search Logs
-- =========================================================
CREATE TABLE IF NOT EXISTS search_logs (
  search_id     UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id    UUID NOT NULL REFERENCES accounts(account_id),
  query_text    TEXT NOT NULL,
  filters       JSONB NOT NULL DEFAULT '{}'::jsonb,
  result_count  INT,
  clicked_type  VARCHAR(32),
  clicked_id    UUID,
  searched_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_search_logs_account ON search_logs(account_id, searched_at);

-- =========================================================
-- Notifications
-- =========================================================
CREATE TABLE IF NOT EXISTS notifications (
  notification_id    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id         UUID NOT NULL REFERENCES accounts(account_id),
  type               notification_type_enum NOT NULL,
  payload            JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_read            BOOLEAN NOT NULL DEFAULT FALSE,
  delivered_channels JSONB NOT NULL DEFAULT '[]'::jsonb,
  read_at            TIMESTAMPTZ,
  created_at         TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_notifications_account ON notifications(account_id, created_at);

CREATE TABLE IF NOT EXISTS notification_preferences (
  account_id UUID NOT NULL REFERENCES accounts(account_id),
  type       notification_type_enum NOT NULL,
  channel    notification_channel_enum NOT NULL,
  enabled    BOOLEAN NOT NULL DEFAULT TRUE,
  PRIMARY KEY (account_id, type, channel)
);

-- =========================================================
-- Reports & Moderation Logs
-- =========================================================
CREATE TABLE IF NOT EXISTS reports (
  report_id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reporter_account_id UUID NOT NULL REFERENCES accounts(account_id),
  target_type         report_target_enum NOT NULL,
  target_id           UUID NOT NULL,
  reason              report_reason_enum NOT NULL,
  description         TEXT,
  status              report_status_enum NOT NULL DEFAULT 'open',
  moderator_id        UUID REFERENCES accounts(account_id),
  action              moderation_action_enum NOT NULL DEFAULT 'none',
  action_note         TEXT,
  resolved_at         TIMESTAMPTZ,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_reports_target ON reports(target_type, target_id);
CREATE INDEX IF NOT EXISTS idx_reports_status ON reports(status);

CREATE TABLE IF NOT EXISTS moderation_logs (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  moderator_id UUID NOT NULL REFERENCES accounts(account_id),
  action       moderation_action_enum NOT NULL,
  target_type  report_target_enum NOT NULL,
  target_id    UUID NOT NULL,
  details      JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- =========================================================
-- Wallets, Subscriptions, Payments
-- =========================================================
CREATE TABLE IF NOT EXISTS wallets (
  wallet_id     UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id    UUID UNIQUE NOT NULL REFERENCES accounts(account_id),
  balance_cents BIGINT NOT NULL DEFAULT 0,
  currency      CHAR(3) NOT NULL DEFAULT 'VND',
  status        wallet_status_enum NOT NULL DEFAULT 'active',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS wallet_transactions (
  txn_id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wallet_id           UUID NOT NULL REFERENCES wallets(wallet_id) ON DELETE CASCADE,
  direction           txn_direction_enum NOT NULL,
  amount_cents        BIGINT NOT NULL CHECK (amount_cents > 0),
  method              txn_method_enum NOT NULL,
  ref_type            txn_ref_type_enum,
  ref_id              UUID,
  status              payment_status_enum NOT NULL DEFAULT 'pending',
  description         TEXT,
  occurred_at         TIMESTAMPTZ NOT NULL DEFAULT now(),
  balance_after_cents BIGINT,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_wallet_transactions_wallet ON wallet_transactions(wallet_id, occurred_at);

CREATE TABLE IF NOT EXISTS packages (
  package_id   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name         VARCHAR(128) UNIQUE NOT NULL,
  description  TEXT,
  period       period_enum NOT NULL DEFAULT 'monthly',
  price_cents  BIGINT NOT NULL,
  features     JSONB NOT NULL DEFAULT '{}'::jsonb,
  is_active    BOOLEAN NOT NULL DEFAULT TRUE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS subscriptions (
  subscription_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id      UUID NOT NULL REFERENCES accounts(account_id),
  package_id      UUID NOT NULL REFERENCES packages(package_id),
  status          subscription_status_enum NOT NULL DEFAULT 'active',
  start_date      DATE NOT NULL,
  end_date        DATE NOT NULL,
  auto_renew      BOOLEAN NOT NULL DEFAULT TRUE,
  next_billing_at TIMESTAMPTZ,
  cancel_at       TIMESTAMPTZ,
  meta            JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT subs_dates CHECK (end_date >= start_date)
);

CREATE INDEX IF NOT EXISTS idx_subscriptions_account_status ON subscriptions(account_id, status, end_date);

CREATE TABLE IF NOT EXISTS payments (
  payment_id      UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subscription_id UUID NOT NULL REFERENCES subscriptions(subscription_id) ON DELETE CASCADE,
  wallet_txn_id   UUID REFERENCES wallet_transactions(txn_id),
  external_ref    VARCHAR(128),
  amount_cents    BIGINT NOT NULL,
  status          payment_status_enum NOT NULL DEFAULT 'pending',
  paid_at         TIMESTAMPTZ,
  failure_reason  TEXT,
  invoice_url     TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_payments_subscription ON payments(subscription_id, created_at);

-- =========================================================
-- Demo trigger: apply wallet balance when txn succeeded
-- =========================================================
CREATE OR REPLACE FUNCTION apply_wallet_txn_balance()
RETURNS TRIGGER AS $$
BEGIN
  IF (NEW.status = 'succeeded') THEN
    IF NEW.direction = 'in' THEN
      UPDATE wallets SET balance_cents = balance_cents + NEW.amount_cents, updated_at = now()
      WHERE wallet_id = NEW.wallet_id;
    ELSE
      UPDATE wallets SET balance_cents = balance_cents - NEW.amount_cents, updated_at = now()
      WHERE wallet_id = NEW.wallet_id;
    END IF;

    UPDATE wallet_transactions
      SET balance_after_cents = (SELECT balance_cents FROM wallets WHERE wallet_id = NEW.wallet_id)
    WHERE txn_id = NEW.txn_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_apply_wallet_txn_balance ON wallet_transactions;
CREATE TRIGGER trg_apply_wallet_txn_balance
AFTER INSERT OR UPDATE OF status ON wallet_transactions
FOR EACH ROW EXECUTE FUNCTION apply_wallet_txn_balance();

-- =========================================================
-- Comments
-- =========================================================
COMMENT ON TABLE positions IS 'Danh mục vị trí nghề nghiệp.';
COMMENT ON TABLE company_types IS 'Danh mục loại hình công ty.';
COMMENT ON TABLE companies IS 'Hồ sơ công ty.';
COMMENT ON TABLE candidates IS 'Hồ sơ ứng viên.';
COMMENT ON TABLE employment_histories IS 'Lịch sử làm việc của ứng viên.';
COMMENT ON TABLE posts IS 'Bài viết social.';
COMMENT ON TABLE post_medias IS 'Media đính kèm bài viết.';
COMMENT ON TABLE reposts IS 'Repost bài viết.';
COMMENT ON TABLE tags IS 'Danh mục tag.';
COMMENT ON TABLE post_tags IS 'Liên kết bài viết - tag.';
COMMENT ON TABLE votes IS 'Upvote/like bài viết.';
COMMENT ON TABLE follows IS 'Follow 1 chiều.';
COMMENT ON TABLE connections IS 'Kết nối 2 chiều (friend/connect).';
COMMENT ON TABLE direct_conversations IS 'Hội thoại 1–1, mỗi cặp user đúng 1 conversation.';
COMMENT ON TABLE chat_messages IS 'Tin nhắn trong hội thoại 1–1.';
COMMENT ON TABLE message_attachments IS 'Tệp đính kèm tin nhắn.';
COMMENT ON TABLE search_logs IS 'Nhật ký tìm kiếm.';
COMMENT ON TABLE notifications IS 'Thông báo.';
COMMENT ON TABLE notification_preferences IS 'Tuỳ chọn nhận thông báo.';
COMMENT ON TABLE reports IS 'Báo cáo vi phạm.';
COMMENT ON TABLE moderation_logs IS 'Nhật ký kiểm duyệt.';
COMMENT ON TABLE wallets IS 'Ví điện tử.';
COMMENT ON TABLE wallet_transactions IS 'Giao dịch ví.';
COMMENT ON TABLE packages IS 'Gói dịch vụ.';
COMMENT ON TABLE subscriptions IS 'Đăng ký gói.';
COMMENT ON TABLE payments IS 'Thanh toán đăng ký.';
