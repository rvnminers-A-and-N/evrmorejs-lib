import * as assert from 'assert';
import { describe, it } from 'mocha';
import { address, networks, payments, Transaction } from 'evrmorejs-lib';

// 5 GOLD (500000000 units) locked on a P2SH script; the canonical bytes are
// the ones Evrmore/Ravencoin core write (CScript << OP_EVR_ASSET << data <<
// OP_DROP) and are shared with core's htlc_vectors.json.
const HASH = Buffer.from('1560ea68776eb3a8c5d96b221c662aaa5e492f5f', 'hex');
const PUBKEY = Buffer.from(
  '0250d4d7393718a0a7cf0d0c759e960339d0bd44541ed6f381ae7f4d4a66148b33',
  'hex',
);
const GOLD = { name: 'GOLD', amount: 500000000 };
// "evrt" 04 "GOLD" <500000000 LE8>
const EVR_DATA = '6576727404474f4c440065cd1d00000000';
const P2SH_GOLD =
  'a9141560ea68776eb3a8c5d96b221c662aaa5e492f5f87c011' + EVR_DATA + '75';

describe('asset transfer scripts', () => {
  it('p2sh output is canonical: c0 <len> "evrt" ... 75', () => {
    const out = payments.p2sh({ hash: HASH, asset: GOLD }).output!;
    assert.strictEqual(out.toString('hex'), P2SH_GOLD);
  });

  it('no payment writes the stray 0x13 byte', () => {
    const outs = [
      payments.p2pkh({ hash: HASH, asset: GOLD }).output!,
      payments.p2sh({ hash: HASH, asset: GOLD }).output!,
      payments.p2pk({ pubkey: PUBKEY, asset: GOLD }).output!,
      payments.p2ms({ m: 1, pubkeys: [PUBKEY], asset: GOLD }).output!,
      payments.p2wsh({ hash: Buffer.alloc(32, 1), asset: GOLD }).output!,
    ];
    for (const out of outs) {
      const hex = out.toString('hex');
      assert.ok(hex.includes('c011' + EVR_DATA), hex);
      assert.ok(!hex.includes('13657672'), hex);
    }
  });

  it('p2pkh output', () => {
    const out = payments.p2pkh({ hash: HASH, asset: GOLD }).output!;
    assert.strictEqual(
      out.toString('hex'),
      '76a9141560ea68776eb3a8c5d96b221c662aaa5e492f5f88acc011' +
        EVR_DATA +
        '75',
    );
  });

  it('p2sh input appends the canonical asset push', () => {
    const redeem = payments.p2pkh({ hash: HASH });
    // validate: false, because p2sh's validation can't handle an asset input
    // (unchanged by this commit)
    const p = payments.p2sh(
      {
        redeem: { output: redeem.output, input: Buffer.from([0x51]) },
        asset: GOLD,
      },
      { validate: false },
    );
    assert.ok(p.input!.toString('hex').endsWith('c011' + EVR_DATA + '75'));
  });

  it('the marker comes from network.assetMarker', () => {
    assert.strictEqual(networks.evrmore.assetMarker, 'evr');
    assert.strictEqual(networks.evrmoreTestnet.assetMarker, 'evr');
    assert.strictEqual(networks.evrmoreRegtest.assetMarker, 'evr');
    const net = Object.assign({}, networks.evrmoreRegtest, {
      assetMarker: 'rvn',
    });
    const out = payments.p2sh({ hash: HASH, asset: GOLD, network: net })
      .output!;
    assert.strictEqual(
      out.toString('hex'),
      P2SH_GOLD.replace('65767274', '72766e74'),
    );
  });

  it('address.toOutputScript passes the network to the payment', () => {
    // the regtest/testnet P2SH address of HASH
    const addr = '2MuCGH8WSi7mmzx2WM1dDWVdC3CoH8Ak7Z9';
    const evr = address.toOutputScript(addr, networks.evrmoreRegtest, GOLD);
    assert.strictEqual(evr.toString('hex'), P2SH_GOLD);
    const net = Object.assign({}, networks.evrmoreRegtest, {
      assetMarker: 'rvn',
    });
    const rvn = address.toOutputScript(addr, net, GOLD);
    assert.strictEqual(
      rvn.toString('hex'),
      P2SH_GOLD.replace('65767274', '72766e74'),
    );
  });

  it('Transaction.addOutput with an asset writes the same script', () => {
    const tx = new Transaction();
    const spk = payments.p2sh({ hash: HASH }).output!;
    const i = tx.addOutput(spk, 0, GOLD);
    assert.strictEqual(tx.outs[i].script.toString('hex'), P2SH_GOLD);
    assert.strictEqual(tx.outs[i].value, 0);
  });

  it('Ravencoin networks: addresses and asset locks', () => {
    const p2sh = Buffer.from(
      'a9141560ea68776eb3a8c5d96b221c662aaa5e492f5f87',
      'hex',
    );
    assert.strictEqual(
      address.fromOutputScript(p2sh, networks.ravencoin),
      'r8BdR6T8AmUwUsi6XxyddDUyTsjUXABFCb',
    );
    assert.strictEqual(
      address.fromOutputScript(p2sh, networks.evrmore),
      'e43XsqWUsMaewsXVoNz55TKNak1BBQE1Wv',
    );
    for (const n of [networks.ravencoinTestnet, networks.ravencoinRegtest]) {
      assert.strictEqual(
        address.fromOutputScript(p2sh, n),
        '2MuCGH8WSi7mmzx2WM1dDWVdC3CoH8Ak7Z9',
      );
      assert.strictEqual(n.assetMarker, 'rvn');
    }
    const rvnGold = P2SH_GOLD.replace('65767274', '72766e74');
    const main = address.toOutputScript(
      'r8BdR6T8AmUwUsi6XxyddDUyTsjUXABFCb',
      networks.ravencoin,
      GOLD,
    );
    assert.strictEqual(main.toString('hex'), rvnGold);
    const p2pkh = payments.p2pkh({
      pubkey: PUBKEY,
      network: networks.ravencoin,
    });
    assert.ok(/^R/.test(p2pkh.address!), p2pkh.address);
  });
});
