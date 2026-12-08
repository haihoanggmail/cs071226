'use strict';

const FLOOR_HEIGHT = 3.6;
const BUY_RADIUS = 15;
const FRAG_LIMIT = 3;

function beginPlayerRound(player, spawn) {
  player.buyOrigin = { x: spawn.x, y: spawn.y, z: spawn.z };
  player.fragsBought = 0;
}

function purchaseError(match, player, item, now) {
  if (!['freeze', 'live'].includes(match.phase) || !(now < match.buyEndsAt)) {
    return 'Đã hết thời gian mua đồ.';
  }
  const origin = player.buyOrigin;
  if (!origin || Math.hypot(player.x - origin.x, player.y - origin.y, player.z - origin.z) > BUY_RADIUS) {
    return 'Hãy về trong phạm vi 15 m quanh điểm xuất phát để mua đồ.';
  }
  if (item === 'frag' && player.fragsBought >= FRAG_LIMIT) {
    return 'Bạn đã mua đủ 3 bom nổ trong vòng này.';
  }
  return null;
}

// Track the last supporting surface. Jump height does not change the damage tier.
function landingDamage(player, supported) {
  if (!supported) return 0;
  const drop = (player.lastSupportY ?? player.y) - player.y;
  player.lastSupportY = player.y;
  // Pavement and floor trim can differ from the nominal floor height by 8–10 cm.
  const floors = Math.max(0, Math.floor((drop + 0.12) / FLOOR_HEIGHT));
  return [0, 5, 20, 40, 50][floors] ?? player.hp;
}

module.exports = { beginPlayerRound, purchaseError, landingDamage };
