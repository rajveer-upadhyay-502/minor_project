import sys
from pathlib import Path
import pytest
from fastapi import HTTPException
from fastapi.security import HTTPAuthorizationCredentials

backend_dir = Path(__file__).resolve().parent.parent / "backend"
sys.path.insert(0, str(backend_dir))

from app.utils.auth import verify_firebase_bearer
from app.utils.file_handler import get_user_upload_dir, get_user_model_dir, safe_filename


def test_unauthenticated_token_rejected():
    with pytest.raises(HTTPException) as exc_info:
        verify_firebase_bearer(None)
    assert exc_info.value.status_code == 401


def test_verified_firebase_token_returns_uid(monkeypatch):
    from app.utils import auth as auth_mod
    monkeypatch.setattr(
        auth_mod.id_token,
        "verify_firebase_token",
        lambda token, req, audience=None: {"user_id": "uid_abc_123"},
    )
    creds = HTTPAuthorizationCredentials(scheme="Bearer", credentials="fake.jwt.token")
    assert verify_firebase_bearer(creds) == "uid_abc_123"


def test_per_user_workspace_isolation(tmp_path, monkeypatch):
    from app.config import settings
    monkeypatch.setattr(settings, "UPLOAD_DIR", tmp_path / "uploads")
    monkeypatch.setattr(settings, "MODEL_DIR", tmp_path / "models")

    user_a_dir = get_user_upload_dir("user_a_1234")
    user_b_dir = get_user_upload_dir("user_b_5678")
    (user_a_dir / "a_secret.csv").write_text("x,y\n1,0\n2,1\n")
    (user_b_dir / "b_secret.csv").write_text("x,y\n3,0\n4,1\n")

    assert [p.name for p in user_a_dir.glob("*.csv")] == ["a_secret.csv"]
    assert [p.name for p in user_b_dir.glob("*.csv")] == ["b_secret.csv"]
    assert get_user_model_dir("user_a_1234") != get_user_model_dir("user_b_5678")
    assert safe_filename("../../etc/passwd.csv") == "passwd.csv"
