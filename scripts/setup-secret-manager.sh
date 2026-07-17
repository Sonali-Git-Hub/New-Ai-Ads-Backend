#!/usr/bin/env bash
# =============================================================================
# setup-secret-manager.sh
#
# One-time script to load Apple Pay / Apple Sign-In credentials into
# GCP Secret Manager. Run this ONCE locally (before deploying), then
# delete the local cert files and never commit them again.
#
# Prerequisites:
#   - gcloud CLI authenticated: gcloud auth login
#   - Project set: gcloud config set project YOUR_PROJECT_ID
#   - Secret Manager API enabled: gcloud services enable secretmanager.googleapis.com
#   - Cloud Run SA granted: roles/secretmanager.secretAccessor
#
# Usage:
#   bash setup-secret-manager.sh <YOUR_PROJECT_ID> <CLOUD_RUN_SERVICE_ACCOUNT_EMAIL>
#
# Example:
#   bash setup-secret-manager.sh my-gcp-project-id 12345-compute@developer.gserviceaccount.com
# =============================================================================

set -euo pipefail

PROJECT_ID="${1:-}"
SERVICE_ACCOUNT="${2:-}"

if [[ -z "$PROJECT_ID" || -z "$SERVICE_ACCOUNT" ]]; then
  echo "Usage: $0 <PROJECT_ID> <CLOUD_RUN_SERVICE_ACCOUNT>"
  echo "Example: $0 my-project 123-compute@developer.gserviceaccount.com"
  exit 1
fi

echo "▶ Using project: $PROJECT_ID"
echo "▶ Cloud Run SA : $SERVICE_ACCOUNT"
echo ""

# ─── Helper: create or update a secret ──────────────────────────────────────
create_or_update_secret() {
  local NAME="$1"
  local DATA_FILE="$2"

  if [[ ! -f "$DATA_FILE" ]]; then
    echo "⚠️  Skipping $NAME — file not found: $DATA_FILE"
    return
  fi

  if gcloud secrets describe "$NAME" --project="$PROJECT_ID" &>/dev/null; then
    echo "🔄 Updating existing secret: $NAME"
    gcloud secrets versions add "$NAME" \
      --data-file="$DATA_FILE" \
      --project="$PROJECT_ID"
  else
    echo "✅ Creating new secret: $NAME"
    gcloud secrets create "$NAME" \
      --data-file="$DATA_FILE" \
      --replication-policy="automatic" \
      --project="$PROJECT_ID"
  fi

  # Grant Cloud Run service account access
  gcloud secrets add-iam-policy-binding "$NAME" \
    --member="serviceAccount:$SERVICE_ACCOUNT" \
    --role="roles/secretmanager.secretAccessor" \
    --project="$PROJECT_ID" \
    --quiet
  echo "   ✓ IAM granted to $SERVICE_ACCOUNT"
}

# ─── Store each secret ───────────────────────────────────────────────────────
# NOTE: Run this script from the AISA_New_Backend root directory where the
# cert files are stored. After running, delete the cert files locally and
# never commit them to git.

echo "════════════════════════════════════════════════"
echo " Uploading Apple Pay Merchant Certificate"
echo "════════════════════════════════════════════════"
# Base64-encode the .cer file so it matches what the app expects
if [[ -f "merchant_id.cer" ]]; then
  base64 merchant_id.cer > /tmp/APPLE_MERCHANT_ID_CERT.b64
  create_or_update_secret "APPLE_MERCHANT_ID_CERT" "/tmp/APPLE_MERCHANT_ID_CERT.b64"
  rm /tmp/APPLE_MERCHANT_ID_CERT.b64
elif [[ -f "apple-pay-cert.cer" ]]; then
  base64 apple-pay-cert.cer > /tmp/APPLE_PAY_CERT_B64.b64
  create_or_update_secret "APPLE_PAY_CERT_B64" "/tmp/APPLE_PAY_CERT_B64.b64"
  rm /tmp/APPLE_PAY_CERT_B64.b64
fi

echo ""
echo "════════════════════════════════════════════════"
echo " Uploading Apple Pay Merchant Private Key"
echo "════════════════════════════════════════════════"
if [[ -f "apple-pay-merchant-NEW.key" ]]; then
  base64 apple-pay-merchant-NEW.key > /tmp/APPLE_PAY_KEY_B64.b64
  create_or_update_secret "APPLE_PAY_KEY_B64" "/tmp/APPLE_PAY_KEY_B64.b64"
  rm /tmp/APPLE_PAY_KEY_B64.b64
elif [[ -f "apple-pay-merchant.key" ]]; then
  base64 apple-pay-merchant.key > /tmp/APPLE_PAY_KEY_B64.b64
  create_or_update_secret "APPLE_PAY_KEY_B64" "/tmp/APPLE_PAY_KEY_B64.b64"
  rm /tmp/APPLE_PAY_KEY_B64.b64
fi

echo ""
echo "════════════════════════════════════════════════"
echo " Uploading Apple Sign-In AuthKey (.p8)"
echo "════════════════════════════════════════════════"
P8_FILE=$(ls AuthKey_*.p8 2>/dev/null | head -1 || echo "")
if [[ -n "$P8_FILE" ]]; then
  create_or_update_secret "APPLE_AUTHKEY_P8" "$P8_FILE"
fi

echo ""
echo "════════════════════════════════════════════════"
echo " All secrets uploaded successfully!"
echo " ✅ NEXT STEPS:"
echo "    1. Delete local cert/key files: they are now in Secret Manager"
echo "    2. Rotate compromised certs on Apple Developer Portal"
echo "    3. Push the updated cloudbuild.yaml (no secrets inside)"
echo "    4. Trigger a Cloud Build — it will pull secrets automatically"
echo "════════════════════════════════════════════════"
