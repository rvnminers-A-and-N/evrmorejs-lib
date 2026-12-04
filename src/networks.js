'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.ravencoinRegtest = exports.ravencoinTestnet = exports.ravencoin = exports.evrmoreRegtest = exports.evrmoreTestnet = exports.evrmore = exports.testnet = exports.regtest = exports.bitcoin = void 0;
exports.bitcoin = {
  messagePrefix: '\x18Bitcoin Signed Message:\n',
  bech32: 'bc',
  bip32: {
    public: 0x0488b21e,
    private: 0x0488ade4,
  },
  pubKeyHash: 0x00,
  scriptHash: 0x05,
  wif: 0x80,
};
exports.regtest = {
  messagePrefix: '\x18Bitcoin Signed Message:\n',
  bech32: 'bcrt',
  bip32: {
    public: 0x043587cf,
    private: 0x04358394,
  },
  pubKeyHash: 0x6f,
  scriptHash: 0xc4,
  wif: 0xef,
};
exports.testnet = {
  messagePrefix: '\x18Bitcoin Signed Message:\n',
  bech32: 'tb',
  bip32: {
    public: 0x043587cf,
    private: 0x04358394,
  },
  pubKeyHash: 0x6f,
  scriptHash: 0xc4,
  wif: 0xef,
};
exports.evrmore = {
  messagePrefix: '\x18Evrmore Signed Message:\n',
  bech32: 'ev',
  bip32: {
    public: 0x0488b21e,
    private: 0x0488ade4,
  },
  pubKeyHash: 0x21,
  scriptHash: 0x5c,
  wif: 0x80,
  assetMarker: 'evr',
};
exports.evrmoreTestnet = {
  messagePrefix: '\x18Evrmore Signed Message:\n',
  bech32: '',
  bip32: {
    public: 0x043587cf,
    private: 0x04358394,
  },
  pubKeyHash: 0x6f,
  scriptHash: 0xc4,
  wif: 0xef,
  assetMarker: 'evr',
};
exports.evrmoreRegtest = {
  messagePrefix: '\x18Evrmore Signed Message:\n',
  bech32: '',
  bip32: {
    public: 0x043587cf,
    private: 0x04358394,
  },
  pubKeyHash: 0x6f,
  scriptHash: 0xc4,
  wif: 0xef,
  assetMarker: 'evr',
};
// Ravencoin: the same layout as Evrmore, asset marker "rvn"
exports.ravencoin = {
  messagePrefix: '\x16Raven Signed Message:\n',
  bech32: '',
  bip32: {
    public: 0x0488b21e,
    private: 0x0488ade4,
  },
  pubKeyHash: 0x3c,
  scriptHash: 0x7a,
  wif: 0x80,
  assetMarker: 'rvn',
};
exports.ravencoinTestnet = {
  messagePrefix: '\x16Raven Signed Message:\n',
  bech32: '',
  bip32: {
    public: 0x043587cf,
    private: 0x04358394,
  },
  pubKeyHash: 0x6f,
  scriptHash: 0xc4,
  wif: 0xef,
  assetMarker: 'rvn',
};
exports.ravencoinRegtest = {
  messagePrefix: '\x16Raven Signed Message:\n',
  bech32: '',
  bip32: {
    public: 0x043587cf,
    private: 0x04358394,
  },
  pubKeyHash: 0x6f,
  scriptHash: 0xc4,
  wif: 0xef,
  assetMarker: 'rvn',
};
