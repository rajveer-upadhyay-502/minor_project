import re
from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from google.auth.transport import requests as google_requests
from google.oauth2 import id_token
from app.config import settings

_bearer_scheme = HTTPBearer(auto_error=False)
_google_request = google_requests.Request()
_SAFE_UID_RE = re.compile(r"^[a-zA-Z0-9_-]{4,128}$")


def verify_firebase_bearer(
    credentials: HTTPAuthorizationCredentials | None = Depends(_bearer_scheme),
) -> str:
    """Verify Firebase ID token from Authorization: Bearer header and return the user's UID."""
    if credentials is None or not credentials.credentials:
        raise HTTPException(
            status_code=401,
            detail="Please sign in first to access your personal workspace.",
        )

    token = credentials.credentials
    audience = settings.FIREBASE_PROJECT_ID or None

    try:
        decoded = id_token.verify_firebase_token(
            token,
            _google_request,
            audience=audience,
        )
    except Exception as exc:
        raise HTTPException(
            status_code=401,
            detail=f"Invalid or expired session token. Please sign in again. ({exc})",
        )

    uid = decoded.get("user_id") or decoded.get("sub")
    if not uid or not _SAFE_UID_RE.match(uid):
        raise HTTPException(status_code=401, detail="Invalid Firebase user ID in token.")

    return uid


require_user_id = verify_firebase_bearer
