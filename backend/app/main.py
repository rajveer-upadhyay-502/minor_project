import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient

from app.config import settings
from app.routes.dataset import router as dataset_router
from app.routes.training import router as training_router
from app.routes.prediction import router as prediction_router
from app.routes.model import router as model_router

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("ModelForge")

# Global MongoDB client reference
mongodb_client: AsyncIOMotorClient | None = None
database = None

@asynccontextmanager
async def lifespan(app: FastAPI):
    global mongodb_client, database
    logger.info("Initializing ModelForge server...")
    # Setup MongoDB connection
    try:
        mongodb_client = AsyncIOMotorClient(
            settings.MONGODB_URL,
            serverSelectionTimeoutMS=2000
        )
        database = mongodb_client[settings.DATABASE_NAME]
        # Quick ping (non-blocking failure)
        await mongodb_client.admin.command("ping")
        logger.info(f"Connected to MongoDB at {settings.MONGODB_URL}")
    except Exception as e:
        logger.warning(f"MongoDB connection skipped or unavailable ({e}). Continuing with in-memory / file storage mode.")

    yield

    # Teardown
    if mongodb_client:
        mongodb_client.close()
        logger.info("Closed MongoDB connection.")

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="Automated Machine Learning (AutoML) Backend API for ModelForge",
    lifespan=lifespan
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API routers
app.include_router(dataset_router, prefix=settings.API_PREFIX)
app.include_router(training_router, prefix=settings.API_PREFIX)
app.include_router(prediction_router, prefix=settings.API_PREFIX)
app.include_router(model_router, prefix=settings.API_PREFIX)

@app.get("/")
async def root():
    return {
        "message": "Welcome to ModelForge API",
        "version": settings.VERSION,
        "docs": "/docs",
        "status": "online"
    }

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "database": "connected" if mongodb_client is not None else "disconnected"
    }
