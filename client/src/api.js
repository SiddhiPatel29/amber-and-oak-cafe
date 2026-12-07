import { API_BASE_URL } from './config.js'

// Sends `data` as JSON to the backend. Resolves with the server's JSON answer, or throws an Error whose message is the server's own error text.
export async function postJSON(path, data) {
    const response = await fetch(`${API_BASE_URL}${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })

    if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}))
        throw new Error(errorBody.error || `Server responded with status ${response.status}`)
    }

    return response.json()
}