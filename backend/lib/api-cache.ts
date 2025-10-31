/**
 * Server-Side API Response Caching Middleware
 * 
 * Provides in-memory caching for API routes to reduce database queries
 * and improve response times.
 */

import { NextResponse, NextRequest } from 'next/server';

interface CacheEntry {
  data: any;
  timestamp: number;
  headers?: Record<string, string>;
}

interface CacheOptions {
  ttl?: number; // Time to live in milliseconds
  tags?: string[]; // Tags for cache invalidation
  staleWhileRevalidate?: boolean; // Return stale data while fetching fresh
  keyGenerator?: (req: NextRequest, tags?: string[]) => string; // Custom cache key function
}

// In-memory cache store
const cache = new Map<string, CacheEntry>();

// Track cache statistics for monitoring
export const cacheStats = {
  hits: 0,
  misses: 0,
  invalidations: 0,
  size: () => cache.size,
  hitRate: () => {
    const total = cacheStats.hits + cacheStats.misses;
    return total > 0 ? (cacheStats.hits / total * 100).toFixed(2) + '%' : '0%';
  }
};

/**
 * Generate cache key from request
 */
function generateCacheKey(req: NextRequest, tags: string[] = []): string {
  const url = new URL(req.url);
  const path = url.pathname;
  const searchParams = url.searchParams.toString();
  const tagString = tags.join(',');
  
  return `${path}?${searchParams}#${tagString}`;
}

/**
 * Wrap an API route handler with caching
 */
export function withCache<T = any>(
  handler: (req: NextRequest) => Promise<NextResponse>,
  options: CacheOptions = {}
) {
  return async (req: NextRequest): Promise<NextResponse> => {
    const {
      ttl = 300000, // 5 minutes default
      tags = [],
      staleWhileRevalidate = false,
      keyGenerator = generateCacheKey
    } = options;

    // Generate cache key
    const cacheKey = keyGenerator(req, tags);

    // Check if caching is enabled via environment variable
    const cachingEnabled = process.env.ENABLE_API_CACHE !== 'false';
    
    if (!cachingEnabled) {
      return handler(req);
    }

    // Check cache
    const cached = cache.get(cacheKey);
    const now = Date.now();
    
    if (cached) {
      const age = now - cached.timestamp;
      const isStale = age > ttl;
      
      if (!isStale) {
        // Cache hit - return fresh data
        cacheStats.hits++;
        
        if (process.env.NODE_ENV === 'development') {
          console.log(`[Cache HIT] ${req.url} (age: ${Math.floor(age / 1000)}s)`);
        }
        
        return NextResponse.json(cached.data, {
          headers: {
            'X-Cache': 'HIT',
            'X-Cache-Age': Math.floor(age / 1000).toString(),
            'Cache-Control': `public, max-age=${Math.floor((ttl - age) / 1000)}`,
            ...(cached.headers || {})
          }
        });
      } else if (staleWhileRevalidate) {
        // Return stale data but trigger background revalidation
        cacheStats.hits++;
        
        if (process.env.NODE_ENV === 'development') {
          console.log(`[Cache STALE] ${req.url} - revalidating in background`);
        }
        
        // Revalidate in background (don't await)
        handler(req).then(response => {
          response.json().then(data => {
            cache.set(cacheKey, {
              data,
              timestamp: Date.now()
            });
          });
        }).catch(err => {
          console.error('[Cache] Background revalidation failed:', err);
        });
        
        return NextResponse.json(cached.data, {
          headers: {
            'X-Cache': 'STALE',
            'X-Cache-Age': Math.floor(age / 1000).toString(),
            'Cache-Control': 'public, max-age=0, stale-while-revalidate=60',
            ...(cached.headers || {})
          }
        });
      }
    }
    
    // Cache miss - execute handler
    cacheStats.misses++;
    
    if (process.env.NODE_ENV === 'development') {
      console.log(`[Cache MISS] ${req.url}`);
    }
    
    try {
      const response = await handler(req);
      
      // Only cache successful responses
      if (response.status === 200) {
        const clonedResponse = response.clone();
        const data = await clonedResponse.json();
        
        // Store in cache
        cache.set(cacheKey, {
          data,
          timestamp: now,
          headers: {
            'Content-Type': 'application/json'
          }
        });
        
        // Return response with cache headers
        return NextResponse.json(data, {
          status: response.status,
          headers: {
            'X-Cache': 'MISS',
            'Cache-Control': `public, max-age=${Math.floor(ttl / 1000)}`,
            'Content-Type': 'application/json'
          }
        });
      }
      
      return response;
    } catch (error) {
      console.error('[Cache] Handler error:', error);
      throw error;
    }
  };
}

/**
 * Invalidate cache entries by tags
 */
export function invalidateCache(tags: string[]): number {
  let deleted = 0;
  
  for (const [key] of cache) {
    // Check if key contains any of the tags
    const keyTags = key.split('#')[1] || '';
    if (tags.some(tag => keyTags.includes(tag))) {
      cache.delete(key);
      deleted++;
    }
  }
  
  cacheStats.invalidations += deleted;
  
  if (process.env.NODE_ENV === 'development') {
    console.log(`[Cache] Invalidated ${deleted} entries for tags: ${tags.join(', ')}`);
  }
  
  return deleted;
}

/**
 * Invalidate all cache entries
 */
export function invalidateAll(): number {
  const size = cache.size;
  cache.clear();
  cacheStats.invalidations += size;
  
  if (process.env.NODE_ENV === 'development') {
    console.log(`[Cache] Cleared all ${size} entries`);
  }
  
  return size;
}

/**
 * Get cache statistics
 */
export function getCacheStats() {
  return {
    hits: cacheStats.hits,
    misses: cacheStats.misses,
    invalidations: cacheStats.invalidations,
    size: cacheStats.size(),
    hitRate: cacheStats.hitRate(),
    entries: Array.from(cache.keys()).map(key => ({
      key,
      age: Math.floor((Date.now() - (cache.get(key)?.timestamp || 0)) / 1000)
    }))
  };
}

/**
 * Warm cache by making requests to specified URLs
 */
export async function warmCache(urls: string[]) {
  console.log(`[Cache] Warming cache with ${urls.length} URLs...`);
  
  const results = await Promise.allSettled(
    urls.map(url => fetch(url).then(r => r.json()))
  );
  
  const successful = results.filter(r => r.status === 'fulfilled').length;
  console.log(`[Cache] Warmed ${successful}/${urls.length} URLs`);
  
  return successful;
}

/**
 * Cleanup old cache entries (run periodically)
 */
export function cleanupCache(maxAge: number = 3600000): number {
  const now = Date.now();
  let deleted = 0;
  
  for (const [key, entry] of cache) {
    if (now - entry.timestamp > maxAge) {
      cache.delete(key);
      deleted++;
    }
  }
  
  if (deleted > 0 && process.env.NODE_ENV === 'development') {
    console.log(`[Cache] Cleaned up ${deleted} old entries`);
  }
  
  return deleted;
}

// Auto-cleanup every hour
if (typeof setInterval !== 'undefined') {
  setInterval(() => {
    cleanupCache();
  }, 3600000);
}

export default {
  withCache,
  invalidateCache,
  invalidateAll,
  getCacheStats,
  warmCache,
  cleanupCache
};














