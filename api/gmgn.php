<?php
/**
 * AICoinUp - GMGN API Proxy
 * Keeps your API key server-side.
 * Deploy this file to HostGator inside the /api/ directory.
 *
 * GMGN Agent API Docs: https://docs.gmgn.ai/index/gmgn-agent-api
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: https://aicoinup.ai');
header('Access-Control-Allow-Methods: GET');

// ── Config ────────────────────────────────────────────────────────────────────
$GMGN_API_KEY = getenv('GMGN_API_KEY') ?: 'YOUR_GMGN_API_KEY_HERE';
$ALLOWED_SKILLS = [
  '5min-trending-tokens',
  'pumpfun-trending-tokens',
  'newly-created-tokens',
  'pumpfun-newly-created-tokens',
  'kol-bought-new-tokens',
  'migrated-tokens',
  'migrated-token-quality-screener',
  'near-completion-tokens',
  'token-basic-info',
  'token-security-check',
  'dev-info-analysis',
  'liquidity-pool-analysis',
  'top100-holders-analysis',
  'top100-traders-analysis',
  'smart-money-holders-analysis',
  'kol-holders-analysis',
  'smart-money-buy-signal',
  'smart-money-exit-signal',
  'price-surge-signal',
  'price-surge-signal-token-screening',
  'kol-call-signal',
  'kol-trades',
  'smart-money-trades',
  'wallet-profit-loss-stats',
  'wallet-holdings',
  'wallet-trade-history',
  'wallet-copy-trade-assessment',
  'token-kline-data',
  'query-open-orders',
];
$BASE_URL = 'https://gmgn.ai/api/v1/skills';

// ── Validate input ────────────────────────────────────────────────────────────
$skill = $_GET['skill'] ?? '';
$chain = $_GET['chain'] ?? 'sol';

if (!in_array($skill, $ALLOWED_SKILLS, true)) {
  http_response_code(400);
  echo json_encode(['error' => 'Skill not allowed: ' . htmlspecialchars($skill)]);
  exit;
}

// Build query params (pass through everything except 'skill')
$params = $_GET;
unset($params['skill']);
$params['chain'] = $chain;
$qs = http_build_query($params);

// ── Proxy request ─────────────────────────────────────────────────────────────
$url = "{$BASE_URL}/{$skill}?{$qs}";
$ctx = stream_context_create([
  'http' => [
    'method'  => 'GET',
    'header'  => [
      'Authorization: Bearer ' . $GMGN_API_KEY,
      'Accept: application/json',
      'User-Agent: AICoinUp/1.0',
    ],
    'timeout' => 10,
  ],
]);

$response = @file_get_contents($url, false, $ctx);
if ($response === false) {
  http_response_code(502);
  echo json_encode(['error' => 'Upstream request failed']);
  exit;
}

echo $response;
