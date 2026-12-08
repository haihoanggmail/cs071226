import assert from 'node:assert/strict';
import { OfflineHost } from '../src/offline/offlineHost.js';
import { GameMap } from '../../server/src/game/map.js';
import { Room } from '../../server/src/rooms/room.js';
import { Player } from '../../server/src/rooms/player.js';
import { applyPose } from '../../server/src/game/movement.js';
import { buy } from '../../server/src/combat/combat.js';

for (const offline of [true, false]) {
  for (const [floors, loss] of [[0, 0], [1, 5], [2, 20], [3, 40], [4, 50], [5, 100]]) {
    const height = floors * 3.6;
    const data = {
      id: 'test', size: 40, boxes: [{ p: [0, height - 0.1, 0], s: [2, 0.2, 2] }],
      spawns: { A: { points: [[0, height, 0]], yaw: 0 }, B: { points: [[8, 0, 8]], yaw: 0 } }
    };
    const host = offline ? new OfflineHost({ maps: { test: data }, defaultMapId: 'test' }) : new Room('1234', {});
    let player;
    if (offline) {
      host.receive({ t: 'create', name: 'Tester' });
      host.receive({ t: 'offline_preset', preset: 'solo' });
      player = host.players.get(host.humanId);
    } else {
      host.map = new GameMap(data);
      player = new Player(1, 'Tester', { readyState: 1, send() {} });
      host.addPlayer(player);
    }
    const match = offline ? host : host.match;
    host.settings.mode = 'tdm';
    match.startRound(1000);
    match.phase = 'live';
    player.money = 10000;
    const purchase = (item, time) => offline ? host.buy(player, item, time) : buy(host, player, item, time);
    for (let i = 0; i < 3; i++) assert.equal(purchase('frag', 1001), null);
    player.nades.frag--;
    assert.match(purchase('frag', 1002), /đủ 3/);
    player.x = 15.01;
    assert.match(purchase('smoke', 1002), /15 m/);
    player.x = 15;
    assert.equal(purchase('smoke', 60999), null);
    assert.match(purchase('armor', 61000), /hết thời gian/);
    player.x = 0;
    player.armor = 100;
    let time = 1000;
    function move(x, y) {
      const m = { x, y, z: 0, yaw: 0, pitch: 0 };
      time += 100;
      if (offline) host.applyPose(player, m, time);
      else assert.equal(applyPose(host, player, m, time), true);
    }
    move(0, height);
    move(0.8, height + 1);
    move(1.6, height + 0.7);
    for (let y = height - 0.3; y > 0; y -= 1) move(2, y);
    assert.equal(player.hp, 100);
    move(2, 0);
    assert.equal(player.hp, 100 - loss);
    assert.equal(player.armor, 100);
    assert.equal(player.deaths, loss === 100 ? 1 : 0);
    assert.equal(player.kills, 0);
    if (loss === 100) {
      assert.ok(player.respawnAt > time);
      match.update ? match.update(player.respawnAt) : host.tick(player.respawnAt);
      assert.equal(player.fragsBought, 3);
    } else {
      move(2, 0);
      assert.equal(player.hp, 100 - loss);
    }
    match.startRound(70000);
    assert.equal(player.fragsBought, 0);
    if (offline) host.stop();
  }
}
console.log('OK: offline and server landing tiers, shop boundaries, quota and respawn');
