import { useEffect, useState } from 'react';

export function useFetch<T = unknown>(url: string | null, delay = 0) {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState<Boolean>(Boolean(url));
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!url) {
            setData(null);
            setLoading(false);
            setError(null);
            return
        }
    
    const fetchUrl = url;
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    async function fetchData(): Promise<void> {
        try {
            const response = await fetch(fetchUrl, { signal: controller.signal});
            if (!response.ok) {
                throw new Error(`Network error: ${response.status}
                    ${response.statusText}`);
            }
            const result: T = await response.json();
            if (!controller.signal.aborted) setData(result);
        } catch (err) {
            if (controller.signal.aborted) return;
            console.error('Failed to fetch data', err);
            setError(err instanceof Error ? err.message : 'Failed to fetch data')
        } finally {
            if (!controller.signal.aborted) setLoading(false);
        }
    }

    const timer = setTimeout(() => {
        fetchData();
    }, delay);

    return () => {
        clearTimeout(timer);
        controller.abort();
    };
    }, [url, delay]);

    return { data, loading, error};
}