"""Configuration module for Socratic Agent Generator.

This module provides centralized configuration management, including directory
paths, API server settings, LLM configuration, and application defaults.
All configuration values can be overridden via environment variables.
"""

import os
from pathlib import Path
from typing import Any, Dict, List, Optional

from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# --- Directory Configuration ---

# Root directory of the project
ROOT_DIR = Path(__file__).parent.parent.resolve()

# Data directory name
DATA_DIR_NAME = "data"
DATA_DIR = ROOT_DIR / DATA_DIR_NAME

# Documents directory
DOCUMENTS_DIR_NAME = "documents"
DOCUMENTS_DIR = DATA_DIR / DOCUMENTS_DIR_NAME

# Legacy: Keep RAW_DATA_DIR for backward compatibility
RAW_DATA_DIR = DOCUMENTS_DIR

# Generated tutor profiles directory name
PROFILES_DIR_NAME = "tutor_profiles"
PROFILES_DIR = DATA_DIR / PROFILES_DIR_NAME

# Session data directory name
SESSION_DATA_DIR_NAME = "session_data"
SESSION_DATA_DIR = DATA_DIR / SESSION_DATA_DIR_NAME

# Prompt templates directory name
PROMPT_TEMPLATE_DIR_NAME = "templates"
PROMPT_TEMPLATE_DIR = ROOT_DIR / "src" / PROMPT_TEMPLATE_DIR_NAME

# HuggingFace models cache directory
HF_MODELS_DIR_NAME = os.getenv("HF_MODELS_DIR", "models")
HF_MODELS_DIR = ROOT_DIR / HF_MODELS_DIR_NAME

# --- Model Configuration ---
REQUIRED_MODELS: Dict[str, str] = {
    "sentence-transformers/all-MiniLM-L6-v2": "Embeddings model for RAG",
}

# --- API Server Configuration ---

API_HOST: str = os.getenv("API_HOST", "0.0.0.0")
API_PORT: int = int(os.getenv("API_PORT", "8000"))

_CORS_ALLOWED_ORIGINS_STR: str = os.getenv(
    "CORS_ALLOWED_ORIGINS",
    "http://localhost:5173,http://127.0.0.1:5173,http://localhost:3000,"
    "http://127.0.0.1:3000,http://0.0.0.0:5173",
)
CORS_ALLOWED_ORIGINS: List[str] = [
    origin.strip()
    for origin in _CORS_ALLOWED_ORIGINS_STR.split(",")
    if origin.strip()
]

# --- LLM Configuration ---

TEMPERATURE: float = float(os.getenv("TEMPERATURE", "0.7"))
MAX_INPUT_TOKENS: int = int(os.getenv("MAX_INPUT_TOKENS", "128000"))
MAX_HISTORY_TOKENS: int = int(os.getenv("MAX_HISTORY_TOKENS", "60000"))

DEFAULT_LLM_PROVIDER: str = os.getenv("DEFAULT_LLM_PROVIDER", "deepseek")

LLM_PROVIDERS: Dict[str, Dict[str, Optional[str]]] = {
    "deepseek": {
        "display_name": "DeepSeek",
        "base_url": "https://api.deepseek.com",
        "default_model": "deepseek-chat",
        "env_key": "DEEPSEEK_API_KEY",
    },
    "gemini": {
        "display_name": "Google Gemini",
        "base_url": "https://generativelanguage.googleapis.com/v1beta/openai/",
        "default_model": "gemini-2.5-flash",
        "env_key": "GOOGLE_API_KEY",
    },
    "openai": {
        "display_name": "OpenAI",
        "base_url": None,
        "default_model": "gpt-4o",
        "env_key": "OPENAI_API_KEY",
    },
    "glm": {
        "display_name": "GLM",
        "base_url": "https://open.bigmodel.cn/api/paas/v4/",
        "default_model": "glm-4.7",
        "env_key": "GLM_API_KEY",
    },
    "minimax": {
        "display_name": "MiniMax",
        "base_url": "https://api.minimax.io/v1",
        "default_model": "abab6.5s-chat",
        "env_key": "MINIMAX_API_KEY",
    },
    "siliconflow": {
        "display_name": "SiliconFlow",
        "base_url": "https://api.siliconflow.cn/v1",
        "default_model": "Qwen/Qwen2.5-72B-Instruct",
        "env_key": "SILICONFLOW_API_KEY",
    },
}

# --- LangChain Agent Configuration ---

LANGCHAIN_VERBOSE: bool = os.getenv("LANGCHAIN_VERBOSE", "false").lower() == "true"
LANGCHAIN_MAX_ITERATIONS: int = int(os.getenv("LANGCHAIN_MAX_ITERATIONS", "3"))

# --- Evaluation Configuration ---

EVALUATION_PASS_THRESHOLD: float = float(
    os.getenv("EVALUATION_PASS_THRESHOLD", "0.70")
)

EVALUATION_FALLBACK_THRESHOLD: float = float(
    os.getenv("EVALUATION_FALLBACK_THRESHOLD", "0.50")
)

EVALUATION_TEMPERATURE: float = float(
    os.getenv("EVALUATION_TEMPERATURE", "0.2")
)


def get_default_llm() -> Any:
    """Get the default LLM instance."""
    from langchain_openai import ChatOpenAI
    
    provider = DEFAULT_LLM_PROVIDER
    if provider not in LLM_PROVIDERS:
        raise ValueError(f"Unknown LLM provider: {provider}")
    
    provider_config = LLM_PROVIDERS[provider]
    api_key = os.getenv(provider_config["env_key"])
    
    if not api_key:
        raise ValueError(
            f"{provider_config['env_key']} must be set to use {provider_config['display_name']}"
        )
    
    model_kwargs = {}
    model_name = provider_config["default_model"]
    if "Qwen" in model_name or "qwen" in model_name:
        model_kwargs["response_format"] = {"type": "json_object"}
    
    return ChatOpenAI(
        model=model_name,
        api_key=api_key,
        base_url=provider_config["base_url"],
        temperature=TEMPERATURE,
        model_kwargs=model_kwargs,
    )


# --- Output Language Configuration ---

SUPPORTED_LANGUAGES: Dict[str, str] = {
    "简体中文": "Simplified Chinese",
    "English": "English",
}

DEFAULT_OUTPUT_LANGUAGE: str = "Simplified Chinese"

# --- Conversation Configuration ---

DEFAULT_SESSION_NAME: str = "新会话"

# --- Authentication Configuration ---

ADMIN_TOKEN: Optional[str] = os.getenv("ADMIN_TOKEN")

# --- User Document Domain Configuration ---

VECTOR_STORE_DIR_NAME = "vector_stores"
VECTOR_STORE_DIR = DATA_DIR / VECTOR_STORE_DIR_NAME


def get_user_doc_dir(user_id: str) -> Path:
    """获取指定用户的文档目录"""
    return DOCUMENTS_DIR / user_id


def get_user_vector_store_dir(user_id: str) -> Path:
    """获取指定用户的向量存储目录"""
    return VECTOR_STORE_DIR / user_id
