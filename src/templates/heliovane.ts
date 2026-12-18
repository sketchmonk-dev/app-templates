import { LOGOS_URL, REPOSITORY_URL } from "@/constant";
import { TemplateType, type Template } from "@/types";

const template: Template = {
  type: TemplateType.ComposeStack,
  title: "Heliovane",
  name: "heliovane",
  logo: `${LOGOS_URL}/heliovane.svg`,
  platform: "linux",
  categories: ["Application", "SEO"],
  description:
    "AI-assisted SEO and AI-visibility platform by Sketchmonk, built with Bun, React, and PostgreSQL with pgvector.",
  repository: {
    url: REPOSITORY_URL,
    stackfile: "stacks/heliovane/docker-compose.yml",
  },
  env: [
    {
      name: "NAME",
      label: "Project Name",
      description: "Project name used for the deployment using docker compose.",
      default: "heliovane",
    },
    {
      name: "HOSTNAME",
      label: "Hostname",
      description: "Public hostname used to access the application.",
    },
    {
      name: "DB_USER",
      label: "Database User",
      description: "PostgreSQL username used by the app.",
    },
    {
      name: "DB_PASSWORD",
      label: "Database Password",
      description:
        "PostgreSQL password. Use a URL-safe value, e.g. `openssl rand -hex 16`.",
    },
    {
      name: "DB_NAME",
      label: "Database Name",
      description: "PostgreSQL database name used by the app.",
    },
    {
      name: "API_IMAGE",
      label: "API Image",
      description: "Container image reference for the API service.",
      default: "ghcr.io/sketchmonk-team/heliovane-api",
      preset: true,
    },
    {
      name: "WORKER_IMAGE",
      label: "Worker Image",
      description: "Container image reference for the background worker.",
      default: "ghcr.io/sketchmonk-team/heliovane-worker",
      preset: true,
    },
    {
      name: "WEB_IMAGE",
      label: "Web Image",
      description: "Container image reference for the frontend web service.",
      default: "ghcr.io/sketchmonk-team/heliovane-web-ui",
      preset: true,
    },
    {
      name: "MIGRATION_IMAGE",
      label: "Migration Image",
      description: "Container image reference for the database migration job.",
      default: "ghcr.io/sketchmonk-team/heliovane-migrate",
      preset: true,
    },
    {
      name: "BACKUP_IMAGE",
      label: "Backup Image",
      description: "Container image reference for the nightly database backup.",
      default: "ghcr.io/sketchmonk-team/heliovane-backup",
      preset: true,
    },
    {
      name: "VERSION",
      label: "Version",
      description: "Image tag to deploy: a full commit SHA built by CI.",
    },
    {
      name: "BETTER_AUTH_SECRET",
      label: "Better Auth Secret",
      description:
        "Secret key for session signing, at least 32 characters, e.g. `openssl rand -base64 32`.",
    },
    {
      name: "ENCRYPTION_MASTER_KEY",
      label: "Encryption Master Key",
      description:
        "keyId:base64 of 32 random bytes, e.g. `k1:` followed by `openssl rand -base64 32`. Keep a copy outside the server: saved settings and stored credentials cannot be decrypted without it.",
    },
    {
      name: "RESEND_API_KEY",
      label: "Resend API Key",
      description:
        "For password reset and invitation emails, with Email From. Optional: leave empty to set it up later in the app's Superadmin panel, where it can be changed.",
    },
    {
      name: "EMAIL_FROM",
      label: "Email From",
      description: "Sender on a domain verified in Resend.",
    },
    {
      name: "EMBEDDINGS_PROVIDER",
      label: "Embeddings Provider",
      description:
        "Embedding provider for knowledge search. Optional: leave empty to set it up later in the app's Superadmin panel, where it can be changed.",
      select: [
        { text: "None (full-text search only)", value: "", default: true },
        { text: "Gemini", value: "gemini" },
        { text: "OpenAI", value: "openai" },
        { text: "Ollama", value: "ollama" },
      ],
    },
    {
      name: "EMBEDDINGS_MODEL",
      label: "Embeddings Model",
      description: "Leave empty for the provider's default model.",
    },
    {
      name: "EMBEDDINGS_API_KEY",
      label: "Embeddings API Key",
      description: "Gemini or OpenAI API key.",
    },
    {
      name: "EMBEDDINGS_OLLAMA_URL",
      label: "Ollama URL",
      description: "Ollama only, e.g. http://ollama:11434.",
    },
    {
      name: "BACKUP_AGE_RECIPIENT",
      label: "Backup Public Key",
      description:
        "age public key (age1...) that nightly backups are encrypted to. Optional: leave empty to set it up later in the app's Superadmin panel, where it can be changed. Set here, every backup field is then read-only in the app.",
    },
    {
      name: "BACKUP_S3_BUCKET",
      label: "Backup S3 Bucket",
      description: "S3-compatible bucket for the backups.",
    },
    {
      name: "BACKUP_S3_ENDPOINT",
      label: "Backup S3 Endpoint",
      description: "Leave empty for AWS S3; set for R2, B2 or MinIO.",
    },
    {
      name: "AWS_ACCESS_KEY_ID",
      label: "Backup Access Key ID",
      description: "Access key ID for the backup bucket.",
    },
    {
      name: "AWS_SECRET_ACCESS_KEY",
      label: "Backup Secret Access Key",
      description: "Secret access key for the backup bucket.",
    },
    {
      name: "AWS_DEFAULT_REGION",
      label: "Backup Region",
      description:
        "e.g. us-east-1 for AWS, auto for Cloudflare R2. Empty means us-east-1.",
    },
    {
      name: "BACKUP_DEADMAN_URL",
      label: "Backup Ping URL",
      description:
        "Optional dead-man's switch URL (e.g. healthchecks.io), pinged after each backup.",
    },
  ],
};

export default template;
