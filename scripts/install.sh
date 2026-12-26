#!/usr/bin/env bash
set -euo pipefail

# Nala 1-Line macOS Installer & Updater (with SHA256 verification)
# Usage:
#   curl -fsSL https://raw.githubusercontent.com/Nurhasan12/nala/main/scripts/install.sh | bash

REPO="${NALA_REPO:-Nurhasan12/nala}"
APP_NAME="Nala.app"
PROCESS_NAME="Nala"

if [[ -t 1 ]]; then
  BOLD=$'\033[1m'
  DIM=$'\033[2m'
  GREEN=$'\033[32m'
  CYAN=$'\033[36m'
  YELLOW=$'\033[33m'
  RED=$'\033[31m'
  RESET=$'\033[0m'
else
  BOLD="" DIM="" GREEN="" CYAN="" YELLOW="" RED="" RESET=""
fi

info()  { printf '%s▸%s %s\n' "${CYAN}" "${RESET}" "$1"; }
ok()    { printf '%s✓%s %s\n' "${GREEN}" "${RESET}" "$1"; }
warn()  { printf '%s!%s %s\n' "${YELLOW}" "${RESET}" "$1"; }
fail()  { printf '%s✗%s %s\n' "${RED}" "${RESET}" "$1" >&2; exit 1; }

if [[ "$(uname -s)" != "Darwin" ]]; then
  fail "Nala hanya mendukung macOS (Apple Silicon & Intel)."
fi

if [[ ! "${REPO}" =~ ^[A-Za-z0-9._-]+/[A-Za-z0-9._-]+$ ]]; then
  fail "Format repositori tidak valid: ${REPO}"
fi

API_URL="https://api.github.com/repos/${REPO}/releases/latest"
ALLOWED_DOWNLOAD_PREFIX="https://github.com/${REPO}/releases/"
FALLBACK_DMG_URL="https://github.com/${REPO}/releases/latest/download/Nala-macOS.dmg"
FALLBACK_SHA_URL="https://github.com/${REPO}/releases/latest/download/Nala-macOS.dmg.sha256"

printf '\n%sNala Installer%s %s— Native Dynamic Island & Widgets untuk macOS%s\n\n' "${BOLD}" "${RESET}" "${DIM}" "${RESET}"

TMP_DIR="$(mktemp -d /tmp/nala-install.XXXXXX)"
chmod 700 "${TMP_DIR}"
MOUNT_POINT="${TMP_DIR}/mnt"
MOUNTED=0
mkdir -p "${MOUNT_POINT}"

cleanup() {
  if [[ "${MOUNTED}" -eq 1 ]]; then
    hdiutil detach "${MOUNT_POINT}" -quiet >/dev/null 2>&1 \
      || hdiutil detach "${MOUNT_POINT}" -force -quiet >/dev/null 2>&1 \
      || true
    MOUNTED=0
  fi
  rm -rf "${TMP_DIR}" >/dev/null 2>&1 || true
}
trap cleanup EXIT

info "Mengecek rilis terbaru dari GitHub (${REPO})..."
RELEASE_JSON="$(curl -fsSL --proto '=https' --tlsv1.2 -H "Accept: application/vnd.github+json" -H "User-Agent: Nala-Installer" "${API_URL}" 2>/dev/null || true)"

DMG_URL=""
SHA_URL=""
TAG_NAME=""

# Parse assets[].browser_download_url strictly (never matching arbitrary links in release body)
if [[ -n "${RELEASE_JSON}" ]] && command -v python3 >/dev/null 2>&1; then
  PARSED="$(printf '%s' "${RELEASE_JSON}" | python3 -c '
import json, sys
try:
    data = json.load(sys.stdin)
except Exception:
    sys.exit(0)
tag = data.get("tag_name") or ""
dmg = ""
sha = ""
for a in data.get("assets") or []:
    name = (a.get("name") or "").lower()
    url = a.get("browser_download_url") or ""
    if name.endswith(".dmg") and not dmg:
        dmg = url
    elif name.endswith(".dmg.sha256") and not sha:
        sha = url
print(tag)
print(dmg)
print(sha)
' 2>/dev/null || true)"
  TAG_NAME="$(printf '%s\n' "${PARSED}" | sed -n '1p')"
  DMG_URL="$(printf '%s\n' "${PARSED}" | sed -n '2p')"
  SHA_URL="$(printf '%s\n' "${PARSED}" | sed -n '3p')"
elif [[ -n "${RELEASE_JSON}" ]]; then
  TAG_NAME="$(printf '%s' "${RELEASE_JSON}" | sed -n 's/.*"tag_name"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' | head -n 1 || true)"
  DMG_URL="$(printf '%s' "${RELEASE_JSON}" | grep -Eo '"browser_download_url"[[:space:]]*:[[:space:]]*"https://github\.com/[^"]+\.dmg"' | sed -E 's/.*"([^"]+)"$/\1/' | head -n 1 || true)"
  SHA_URL="$(printf '%s' "${RELEASE_JSON}" | grep -Eo '"browser_download_url"[[:space:]]*:[[:space:]]*"https://github\.com/[^"]+\.dmg\.sha256"' | sed -E 's/.*"([^"]+)"$/\1/' | head -n 1 || true)"
fi

if [[ -z "${DMG_URL}" ]]; then
  DMG_URL="${FALLBACK_DMG_URL}"
  SHA_URL="${FALLBACK_SHA_URL}"
  TAG_NAME="${TAG_NAME:-terbaru}"
fi

# Strictly enforce expected GitHub repository download URL prefix
if [[ "${DMG_URL}" != "${ALLOWED_DOWNLOAD_PREFIX}"* ]]; then
  fail "URL unduhan tidak dipercaya (${DMG_URL}). Instalasi dibatalkan demi keamanan."
fi
if [[ -n "${SHA_URL}" && "${SHA_URL}" != "${ALLOWED_DOWNLOAD_PREFIX}"* ]]; then
  SHA_URL=""
fi

info "Mengunduh Nala ${BOLD}${TAG_NAME}${RESET}..."
DMG_PATH="${TMP_DIR}/Nala.dmg"
if ! curl -fL --proto '=https' --tlsv1.2 --progress-bar "${DMG_URL}" -o "${DMG_PATH}"; then
  fail "Gagal mengunduh installer dari ${DMG_URL}. Cek koneksi internet atau unduh manual di https://github.com/${REPO}/releases"
fi

# Verify SHA256 checksum whenever published with the release
if [[ -n "${SHA_URL}" ]]; then
  SHA_PATH="${TMP_DIR}/Nala.dmg.sha256"
  if curl -fsSL --proto '=https' --tlsv1.2 "${SHA_URL}" -o "${SHA_PATH}" 2>/dev/null; then
    EXPECTED_SHA="$(awk '{print $1}' "${SHA_PATH}" | tr '[:upper:]' '[:lower:]' | head -n 1)"
    if [[ ! "${EXPECTED_SHA}" =~ ^[0-9a-f]{64}$ ]]; then
      fail "Format file checksum SHA256 tidak valid. Instalasi dibatalkan demi keamanan."
    fi
    ACTUAL_SHA="$(shasum -a 256 "${DMG_PATH}" | awk '{print $1}' | tr '[:upper:]' '[:lower:]')"
    if [[ "${ACTUAL_SHA}" != "${EXPECTED_SHA}" ]]; then
      fail "Verifikasi SHA256 GAGAL! File unduhan rusak atau tidak cocok (diharapkan ${EXPECTED_SHA}, didapat ${ACTUAL_SHA})."
    fi
    ok "Integritas file terverifikasi (SHA256 cocok)."
  else
    warn "File checksum .sha256 tidak tersedia pada rilis ini; melanjutkan instalasi."
  fi
else
  warn "Rilis ini belum menyertakan file .sha256; melanjutkan instalasi."
fi

info "Membuka paket installer (.dmg)..."
hdiutil attach "${DMG_PATH}" -mountpoint "${MOUNT_POINT}" -nobrowse -quiet
MOUNTED=1

if [[ ! -d "${MOUNT_POINT}/${APP_NAME}" ]]; then
  fail "${APP_NAME} tidak ditemukan di dalam file .dmg."
fi

if [[ -w "/Applications" ]] && { [[ ! -e "/Applications/${APP_NAME}" ]] || [[ -w "/Applications/${APP_NAME}" ]]; }; then
  INSTALL_DIR="/Applications"
else
  INSTALL_DIR="${HOME}/Applications"
  mkdir -p "${INSTALL_DIR}"
  warn "/Applications tidak bisa ditulis tanpa izin admin, memasang ke ${INSTALL_DIR}..."
fi
DEST_APP="${INSTALL_DIR}/${APP_NAME}"
IS_UPDATE=0
if [[ -d "${DEST_APP}" ]]; then
  IS_UPDATE=1
fi

if pgrep -x "${PROCESS_NAME}" >/dev/null 2>&1; then
  info "Menutup Nala yang sedang berjalan untuk pembaruan..."
  pkill -x "${PROCESS_NAME}" || true
  sleep 0.6
fi
pkill -f "NalaWidgetsExtension" >/dev/null 2>&1 || true

info "Memasang ke ${DEST_APP}..."
rm -rf "${DEST_APP}"
ditto "${MOUNT_POINT}/${APP_NAME}" "${DEST_APP}"

hdiutil detach "${MOUNT_POINT}" -quiet >/dev/null 2>&1 || true
MOUNTED=0

info "Membersihkan atribut karantina & mendaftarkan widget..."
xattr -cr "${DEST_APP}" >/dev/null 2>&1 || true

# Ad-hoc signed updates produce a new cdhash; clear stale Screen Recording entry for Nala
# so macOS prompts cleanly once instead of getting stuck with an old ON toggle.
if [[ "${IS_UPDATE}" -eq 1 ]] && command -v tccutil >/dev/null 2>&1; then
  info "Menyegarkan izin Perekaman Layar untuk versi baru Nala..."
  tccutil reset ScreenCapture com.nala.app >/dev/null 2>&1 || true
fi

LSREGISTER="/System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister"
if [[ -x "${LSREGISTER}" ]]; then
  "${LSREGISTER}" -f -R -trusted "${DEST_APP}" >/dev/null 2>&1 || true
fi

info "Membuka Nala..."
open "${DEST_APP}"

printf '\n'
ok "${BOLD}Nala berhasil terpasang!${RESET} (${DEST_APP})"
printf '  %s•%s Arahkan kursor ke poni atas layar untuk membuka Dynamic Island.\n' "${DIM}" "${RESET}"
printf '  %s•%s Klik kanan Desktop → Edit Widgets... → cari "Nala" untuk memasang widget.\n' "${DIM}" "${RESET}"
printf '  %s•%s Jalankan ulang perintah ini kapan saja untuk update ke versi terbaru.\n\n' "${DIM}" "${RESET}"
