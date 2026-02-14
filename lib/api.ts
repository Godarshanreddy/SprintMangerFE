const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
    const token = typeof window !== 'undefined' ? localStorage.getItem("token") : null;
    const headers = {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
    };

    // Ensure endpoint starts with / if needed or handle absolute URLs
    const url = endpoint.startsWith('http') ? endpoint : `${API_URL}${endpoint}`;

    const res = await fetch(url, { ...options, headers });
    if (!res.ok) {
        const errText = await res.text();
        throw new Error(`API Error ${res.status}: ${errText || res.statusText}`);
    }
    return res.json();
};
