
export async function firecraft_browser_fetch(url, method, headers_json, body) {
    const opts = { method, mode: 'cors', headers: JSON.parse(headers_json || '{}') };
    if (body !== null && body !== undefined) {
        opts.body = body;
    }
    let resp;
    try {
        resp = await fetch(url, opts);
    } catch (err) {
        return JSON.stringify({
            ok: false,
            status: 0,
            error: `Network/CORS error fetching ${url}: ${err && err.message ? err.message : String(err)} (ensure the server enables CORS)`,
            body: ""
        });
    }
    const text = await resp.text();
    return JSON.stringify({
        ok: resp.ok,
        status: resp.status,
        error: resp.ok ? "" : `HTTP ${resp.status} ${resp.statusText}`,
        body: text
    });
}
