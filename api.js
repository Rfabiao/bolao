
const cfg = window.BOLAO;
let token = null;

async function request(path, body, auth = false) {
    if (cfg.key.includes('COLE_')) {
        throw Error('Configure a chave publicável em config.js.');
    }

    const headers = {
        apikey: cfg.key,
        'Content-Type': 'application/json'
    };

    if (token) {
        headers.Authorization = 'Bearer ' + token;
    } else if (cfg.key.startsWith('ey')) {
        headers.Authorization = 'Bearer ' + cfg.key;
    }

    if (!auth) {
        headers['Content-Profile'] = 'bolao';
    }

    const r = await fetch(cfg.url + path, {
        method: 'POST',
        headers,
        body: JSON.stringify(body)
    });

    const raw = await r.text();
    let data = null;

    if (raw.trim()) {
        try {
            data = JSON.parse(raw);
        } catch {
            throw Error(
                r.ok
                    ? 'Resposta inválida do servidor.'
                    : `Falha HTTP ${r.status}: ${raw}`
            );
        }
    }

    if (!r.ok) {
        throw Error(
            data?.message ||
            data?.msg ||
            data?.error_description ||
            `Falha na comunicação (HTTP ${r.status})`
        );
    }

    return data;
}

const rpc = (name, body = {}) =>
    request('/rest/v1/rpc/' + name, body);

async function login(email, password) {
    const d = await request(
        '/auth/v1/token?grant_type=password',
        { email, password },
        true
    );

    token = d.access_token;
}
