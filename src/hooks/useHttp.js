import { useCallback, useEffect, useState } from "react";

async function sendHttpRequest(url, config) {
    const response = await fetch(url, config);
    const responseData = await response.json();

    if (!response.ok) {
        throw new Error(responseData.message || 'Request failed!');
    }
    return responseData;
}

export default function useHttp(url, config, initialData = null) {
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState(initialData);
    
    function clearData() {
        setData(initialData);
    }

    const sendRequest = useCallback(
        async function sendRequest(requestPayload) {
            const parsedRequestPayload = typeof requestPayload === 'object' ? JSON.stringify(requestPayload) : requestPayload;
            setLoading(true);
            try {
                const response = await sendHttpRequest(url, { ...config, body: parsedRequestPayload });
                setData(response);
            } catch (error) {
                setError(error.message || 'Something went wrong!');
            } 
            setLoading(false);
        },
        [url, config]
    )

    

    useEffect(() => {
        if (config && config.method === 'GET' || !config || !config.method) {
            sendRequest();
        }
    }, [sendRequest, config]);

    return { data, error, loading, sendRequest , clearData};
}