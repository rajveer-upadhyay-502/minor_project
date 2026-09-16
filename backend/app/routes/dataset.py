from fastapi import APIRouter, UploadFile, File, HTTPException, Query
from app.utils.file_handler import save_uploaded_file, load_dataset
from app.utils.validation import validate_dataset
from app.services.profiler import profile_dataset
from app.config import settings

router = APIRouter(prefix="/dataset", tags=["Dataset"])

@router.post("/upload")
async def upload_dataset_endpoint(file: UploadFile = File(...)):
    """Upload a CSV or Excel dataset, save to uploads folder, and profile it."""
    file_path = save_uploaded_file(file)
    df = load_dataset(file_path)
    validate_dataset(df)
    
    profiling_result = profile_dataset(df)
    return {
        "message": "Dataset uploaded successfully",
        "filename": file_path.name,
        "filepath": str(file_path),
        "profiling": profiling_result
    }

@router.get("/profile")
async def get_dataset_profile(filename: str = Query(..., description="Uploaded file name")):
    """Retrieve statistical profile and preview for an already uploaded dataset."""
    file_path = settings.UPLOAD_DIR / filename
    if not file_path.exists():
        raise HTTPException(status_code=404, detail="Dataset not found")
        
    df = load_dataset(file_path)
    validate_dataset(df)
    return profile_dataset(df)

@router.get("/list")
async def list_available_datasets():
    """List all staged datasets available in uploads folder."""
    files = []
    for f in settings.UPLOAD_DIR.glob("*.*"):
        if f.suffix.lower() in [".csv", ".xlsx", ".xls"]:
            files.append({
                "filename": f.name,
                "size_bytes": f.stat().st_size
            })
    return {"datasets": files}
