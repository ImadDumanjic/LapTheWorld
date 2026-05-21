import sequelize from '../../config/database.js'
import { guideTranslationsBs } from '../data/guideTranslationsBs.js'

async function seedGuideTranslations() {
  for (const translation of guideTranslationsBs) {
    await sequelize.query(
      `
        INSERT INTO guide_translations (
          guide_slug,
          locale,
          title,
          country,
          city,
          circuit,
          weather_location,
          circuit_info,
          guide_sections,
          hotels,
          created_at,
          updated_at
        )
        SELECT
          :guideSlug,
          :locale,
          :title,
          :country,
          :city,
          :circuit,
          :weatherLocation,
          CAST(:circuitInfo AS JSONB),
          CAST(:guideSections AS JSONB),
          CAST(:hotels AS JSONB),
          NOW(),
          NOW()
        WHERE EXISTS (
          SELECT 1 FROM guides WHERE slug = :guideSlug
        )
        ON CONFLICT (guide_slug, locale) DO UPDATE SET
          title = EXCLUDED.title,
          country = EXCLUDED.country,
          city = EXCLUDED.city,
          circuit = EXCLUDED.circuit,
          weather_location = EXCLUDED.weather_location,
          circuit_info = EXCLUDED.circuit_info,
          guide_sections = EXCLUDED.guide_sections,
          hotels = EXCLUDED.hotels,
          updated_at = NOW();
      `,
      {
        logging: false,
        replacements: {
          guideSlug: translation.guide_slug,
          locale: translation.locale,
          title: translation.title,
          country: translation.country,
          city: translation.city,
          circuit: translation.circuit,
          weatherLocation: translation.weather_location,
          circuitInfo: translation.circuit_info ? JSON.stringify(translation.circuit_info) : null,
          guideSections: translation.guide_sections ? JSON.stringify(translation.guide_sections) : null,
          hotels: translation.hotels ? JSON.stringify(translation.hotels) : null,
        },
      }
    )
  }
}

export async function runMigrations() {
  await sequelize.query(`
    CREATE TABLE IF NOT EXISTS guides (
      slug             VARCHAR(64) PRIMARY KEY,
      title            TEXT        NOT NULL,
      country          TEXT        NOT NULL,
      city             TEXT        NOT NULL,
      circuit          TEXT        NOT NULL,
      lat              DECIMAL(9,6) NOT NULL,
      lng              DECIMAL(9,6) NOT NULL,
      weather_location TEXT        NOT NULL,
      circuit_info     JSONB       NOT NULL DEFAULT '{}',
      guide_sections   JSONB       NOT NULL DEFAULT '{}',
      hotels           JSONB       NOT NULL DEFAULT '[]'
    );
  `)
  await sequelize.query(`
    CREATE TABLE IF NOT EXISTS guide_translations (
      guide_slug       VARCHAR(64) NOT NULL REFERENCES guides(slug) ON UPDATE CASCADE ON DELETE CASCADE,
      locale           VARCHAR(8)  NOT NULL,
      title            TEXT,
      country          TEXT,
      city             TEXT,
      circuit          TEXT,
      weather_location TEXT,
      circuit_info     JSONB,
      guide_sections   JSONB,
      hotels           JSONB,
      created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      PRIMARY KEY (guide_slug, locale)
    );
  `)
  await sequelize.query(`
    CREATE INDEX IF NOT EXISTS guide_translations_locale_idx
      ON guide_translations(locale);
  `)
  await seedGuideTranslations()

  await sequelize.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS "totpSecret" VARCHAR(255);`)
  await sequelize.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS "banned" BOOLEAN NOT NULL DEFAULT FALSE;`)
  await sequelize.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS "bannedBy" UUID REFERENCES users(id) ON DELETE SET NULL;`)
  await sequelize.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS "bannedAt" TIMESTAMPTZ;`)

  // Google Sign-In columns
  await sequelize.query(`
    DO $$ BEGIN
      CREATE TYPE "enum_users_auth_provider" AS ENUM ('password', 'google');
    EXCEPTION WHEN duplicate_object THEN null;
    END $$;
  `)
  await sequelize.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS "auth_provider" "enum_users_auth_provider" NOT NULL DEFAULT 'password';`)
  await sequelize.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS "google_sub" VARCHAR(255);`)
  await sequelize.query(`
    DO $$ BEGIN
      IF EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'users' AND column_name = 'password' AND is_nullable = 'NO'
      ) THEN
        ALTER TABLE users ALTER COLUMN "password" DROP NOT NULL;
      END IF;
    END $$;
  `)
}
