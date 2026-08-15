/**
 * AICoinUp - AI Trader Frontend
 * Connects to GMGN OpenAPI Skills via your backend proxy.
 * Docs: https://docs.gmgn.ai/index/gmgn-agent-api
 */

const CONFIG = {
  chain: 'sol',
  // Point this to your backend proxy (see api/proxy.php)
  apiBase: '/api',
  refreshInterval: 30000, // 30 seconds
};

// ── Utility ──────────────────────────────────────────────────────────────────
function fmtNum(n) {
  if (!n && n !== 0) return '—';
  if (n >= 1e6) return (n / 1e6).toFixed(2) + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(1) + 'K';
  return Number(n).toFixed(2);
}

function fmtPct(n) {
  if (!n && n !== 0) return '—';
  const c = n > 0 ? 'green' : 'red';
  return `<span class="${c}">${n > 0 ? '+' : ''}${Number(n).toFixed(1)}%</span>`;
}

// ── Fetch wrapper ─────────────────────────────────────────────────────────────
async function gmgnFetch(skill, params = {}) {
  try {
    const qs = new URLSearchParams({ skill, chain: CONFIG.chain, ...params }).toString();
    const res = await fetch(`${CONFIG.apiBase}/gmgn.php?${qs}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (e) {
    console.warn(`[AICoinUp] Skill "${skill}" fetch failed:`, e.message);
    return null;
  }
}

// ── Trending ticker ───────────────────────────────────────────────────────────
async function loadTicker() {
  const data = await gmgnFetch('5min-trending-tokens', { limit: 10 });
  if (!data?.data?.length) return;
  const ticker = document.getElementById('ticker');
  if (!ticker) return;
  const html = data.data
    .map(t => `${t.symbol || t.name} $${fmtNum(t.market_cap)} ${fmtPct(t.price_change_5m)}`)
    .join('  ·  ');
  ticker.innerHTML = `<span>${html}</span>`;
}

// ── Smart Money Signal feed ───────────────────────────────────────────────────
async function loadSignals() {
  const data = await gmgnFetch('smart-money-buy-signal', { min_smart_count: 2 });
  const container = document.getElementById('signal-feed');
  if (!container || !data?.data?.length) return;
  container.innerHTML = data.data.slice(0, 5).map(t => `
    <div class="skill-card">
      <span>💰</span>
      <h4>${t.symbol || t.address?.slice(0, 8) + '...'}</h4>
      <p>Smart wallets: ${t.smart_count || '?'} · MC: $${fmtNum(t.market_cap)}</p>
      <a href="https://gmgn.ai/sol/token/${t.address}" target="_blank">View on GMGN →</a>
    </div>
  `).join('');
}

// ── Init ──────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Insert ticker bar after header
  const header = document.querySelector('header');
  if (header) {
    const tickerBar = document.createElement('div');
    tickerBar.id = 'ticker';
    tickerBar.innerHTML = '<span>Loading live token data...</span>';
    header.after(tickerBar);
  }

  // Inject signal feed container into signals section
  const signalSection = document.getElementById('signals');
  if (signalSection) {
    const feed = document.createElement('div');
    feed.id = 'signal-feed';
    feed.className = 'skills-grid';
    feed.style.marginTop = '1.5rem';
    signalSection.appendChild(feed);
  }

  loadTicker();
  loadSignals();
  setInterval(() => { loadTicker(); loadSignals(); }, CONFIG.refreshInterval);
});
