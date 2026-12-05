
import asyncio
import os
import time
from concurrent.futures import ThreadPoolExecutor, TimeoutError as FutureTimeout
from typing import Optional

from upstash_redis import Redis

# A cache is an optimisation, never a dependency. Upstash is reached over HTTP, and
# when that host is unreachable the client can block for many seconds. Every call is
# therefore bounded: past this budget the call is treated as a cache miss.
CACHE_TIMEOUT_SECONDS = float(os.environ.get("UPSTASH_TIMEOUT_SECONDS", "0.75"))
# How long to leave the cache alone after it fails, so every request is not paying for it.
CACHE_COOLDOWN_SECONDS = float(os.environ.get("UPSTASH_COOLDOWN_SECONDS", "60"))

class RedisClient:
    """
    Wrapper for Upstash Redis client.
    Handles connection and basic operations.
    """
    
    def __init__(self):
        url = os.environ.get("UPSTASH_REDIS_REST_URL")
        token = os.environ.get("UPSTASH_REDIS_REST_TOKEN")
        
        if url and token:
            self.redis = Redis(url=url, token=token)
            self.enabled = True
        else:
            print("Redis credentials not found. Caching disabled.")
            self.enabled = False
            self.redis = None

        self._executor = ThreadPoolExecutor(max_workers=4, thread_name_prefix="redis-cache")
        # When the cache host stops answering, stop paying for it: skip calls for a while.
        self._skip_until = 0.0

    def _call(self, fn, *args, **kwargs):
        """Run one Redis call with a hard time budget, returning None when it runs out."""
        if not self.enabled:
            return None
        if time.monotonic() < self._skip_until:
            return None
        try:
            return self._executor.submit(fn, *args, **kwargs).result(timeout=CACHE_TIMEOUT_SECONDS)
        except FutureTimeout:
            self._skip_until = time.monotonic() + CACHE_COOLDOWN_SECONDS
            print("Redis call timed out; skipping the cache for a while.")
            return None
        except Exception as e:
            self._skip_until = time.monotonic() + CACHE_COOLDOWN_SECONDS
            print(f"Redis call error: {e}")
            return None

    async def aget(self, key: str) -> Optional[str]:
        """Non-blocking get for request handlers."""
        return await asyncio.to_thread(self.get, key)

    async def aset(self, key: str, value: str, ex: int = 300) -> bool:
        """Non-blocking set for request handlers."""
        return await asyncio.to_thread(self.set, key, value, ex)

    async def adelete(self, key: str) -> bool:
        """Non-blocking delete for request handlers."""
        return await asyncio.to_thread(self.delete, key)

    def get(self, key: str) -> Optional[str]:
        """Get value from Redis."""
        return self._call(self.redis.get, key) if self.enabled else None

    def set(self, key: str, value: str, ex: int = 300) -> bool:
        """Set value in Redis with expiration (default 5 mins)."""
        if not self.enabled:
            return False
        return bool(self._call(self.redis.set, key, value, ex=ex))

    def delete(self, key: str) -> bool:
        """Delete key from Redis."""
        if not self.enabled:
            return False
        return bool(self._call(self.redis.delete, key))
            
    def delete_pattern(self, match: str):
        """
        Delete keys matching pattern.
        Note: Upstash/HTTP doesn't support SCAN cursor easily in one go, 
        but we can use keys() carefully or just manage specific keys.
        For safety/performance in serverless, best to delete specific keys.
        We'll try to find keys and delete them.
        """
        if not self.enabled:
            return
            
        keys = self._call(self.redis.keys, match)
        if keys:
            self._call(self.redis.delete, *keys)

    def invalidate_dashboard_cache(self):
        """Invalidate cached dashboard metrics."""
        if not self.enabled:
            return
        try:
            self.delete_pattern("dashboard_metrics_counts*")
        except Exception as e:
            print(f"Redis invalidate_dashboard_cache error: {e}")


# Global redis client singleton used across services.
redis_client = RedisClient()
