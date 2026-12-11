const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

function jsonResponse(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

function isValidText(value: unknown, maxLength: number): value is string {
  return typeof value === 'string' && value.trim().length > 0 && value.length <= maxLength;
}

Deno.serve(async (request: Request) => {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  if (request.method !== 'POST') {
    return jsonResponse({ error: 'Methode nicht erlaubt' }, 405);
  }

  try {
    const payload = await request.json() as Record<string, unknown>;
    const name = payload.name;
    const email = payload.email;
    const message = payload.message;
    const website = payload.website;

    if (typeof website === 'string' && website.trim()) {
      return jsonResponse({ ok: true });
    }

    if (!isValidText(name, 120) || !isValidText(email, 200) || !isValidText(message, 2000)) {
      return jsonResponse({ error: 'Bitte fülle alle Felder korrekt aus.' }, 400);
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonResponse({ error: 'Bitte gib eine gültige E-Mail-Adresse an.' }, 400);
    }

    const providerResponse = await fetch('https://formsubmit.co/ajax/martin.supnig@gmail.com', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        _subject: `Anfrage Tennisstunde von ${name.trim()}`,
        _replyto: email.trim(),
        _captcha: 'true',
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      }),
    });

    const providerPayload = await providerResponse.json().catch(() => null) as {
      success?: boolean | string;
      message?: string;
    } | null;

    if (
      !providerResponse.ok ||
      (providerPayload?.success !== true && providerPayload?.success !== 'true')
    ) {
      console.error('Email provider rejected contact request', providerResponse.status, providerPayload?.message);
      return jsonResponse({ error: 'Die Nachricht konnte nicht versendet werden.' }, 502);
    }

    return jsonResponse({ ok: true });
  } catch (error) {
    console.error('Contact email function failed', error);
    return jsonResponse({ error: 'Die Nachricht konnte nicht versendet werden.' }, 500);
  }
});
