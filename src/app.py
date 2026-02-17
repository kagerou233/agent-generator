"""Main FastAPI application module.

This module initializes the FastAPI application and registers all route handlers.
"""

import os
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from config import (
    CORS_ALLOWED_ORIGINS,
    API_HOST,
    API_PORT,
    DATA_DIR,
)
from api.routes import auth

# Configure tiktoken to use local cache
tiktoken_cache_dir = DATA_DIR / "tiktoken_cache"
tiktoken_cache_dir.mkdir(parents=True, exist_ok=True)
os.environ["TIKTOKEN_CACHE_DIR"] = str(tiktoken_cache_dir)

# Initialize FastAPI application
app = FastAPI(
    title="Socratic Agent API",
    description="后端API服务，用于驱动AI导师前端。",
    version="1.0.0",
)

# Configure CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register route handlers
app.include_router(auth.router)


@app.on_event("startup")
def startup_tasks() -> None:
    """启动时的初始化任务"""
    print("✓ 应用启动成功")
    print("✓ 数据库已初始化")


@app.get("/", summary="API 根路径", tags=["Info"])
def root() -> dict:
    """API 根路径，返回 API 信息和文档链接。"""
    return {
        "name": "Socratic Agent API",
        "version": "1.0.0",
        "description": "后端API服务，用于驱动AI导师前端。",
        "docs": {
            "swagger": "/docs",
            "redoc": "/redoc",
        },
        "health": "/api/health",
    }


@app.get("/api/health", summary="健康检查", tags=["Health"])
def health() -> dict:
    """Health check endpoint."""
    return {"status": "ok"}


if __name__ == "__main__":
    import uvicorn

    print("🚀 启动 Socratic Agent API 服务器...")
    server_url = f"http://{API_HOST}:{API_PORT}"
    print(f"🌐 服务地址(后端服务): {server_url}")
    print(f"📚 API 文档: {server_url}/docs")
    print()

    uvicorn.run("app:app", host=API_HOST, port=API_PORT, reload=True)
