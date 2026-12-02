from fastapi import APIRouter, UploadFile, File, HTTPException, Query, Depends
from app.utils.file_handler import (
    save_uploaded_file,
    load_dataset,
    get_user_upload_dir,
    safe_filename,
)
from app.utils.validation import validate_dataset
from app.utils.auth import require_user_id
from app.services.profiler import profile_dataset

router = APIRouter(prefix="/dataset", tags=["Dataset"])


@router.post("/upload")
async def upload_dataset_endpoint(
    file: UploadFile = File(...),
    user_id: str = Depends(require_user_id),
):
    """Upload a CSV or Excel dataset into the signed-in user's workspace and profile it."""
    file_path = save_uploaded_file(file, user_id=user_id)
    df = load_dataset(file_path)
    validate_dataset(df)

    profiling_result = profile_dataset(df)
    return {
        "message": "Dataset uploaded successfully",
        "filename": file_path.name,
        "filepath": str(file_path),
        "profiling": profiling_result,
    }


@router.get("/profile")
async def get_dataset_profile(
    filename: str = Query(..., description="Uploaded file name"),
    user_id: str = Depends(require_user_id),
):
    """Retrieve statistical profile and preview for an already uploaded user dataset."""
    file_path = get_user_upload_dir(user_id) / safe_filename(filename)
    if not file_path.exists():
        raise HTTPException(status_code=404, detail="Dataset not found in your workspace.")

    df = load_dataset(file_path)
    validate_dataset(df)
    return profile_dataset(df)


@router.get("/list")
async def list_available_datasets(user_id: str = Depends(require_user_id)):
    """List all staged datasets available in the signed-in user's uploads folder."""
    files = []
    user_dir = get_user_upload_dir(user_id)
    for f in sorted(user_dir.glob("*.*"), key=lambda p: p.stat().st_mtime, reverse=True):
        if f.suffix.lower() in [".csv", ".xlsx", ".xls"]:
            files.append({
                "filename": f.name,
                "size_bytes": f.stat().st_size,
            })
    return {"datasets": files}


@router.delete("/delete")
async def delete_user_dataset(
    filename: str = Query(..., description="Uploaded file name"),
    user_id: str = Depends(require_user_id),
):
    """Delete a dataset from the signed-in user's uploads folder."""
    file_path = get_user_upload_dir(user_id) / safe_filename(filename)
    if file_path.exists():
        file_path.unlink()
    return {"deleted": True, "filename": filename}
