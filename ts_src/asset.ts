import { Network } from './networks';

export interface AssetTransfer {
  name: string;
  amount: number;
}

// The asset marker of a network: "evr" on Evrmore (the default), "rvn" on
// Ravencoin. A transfer payload starts with the marker followed by "t".
export function assetMarker(network?: Network): string {
  return (network && network.assetMarker) || 'evr';
}

// The data pushed after OP_EVR_ASSET in an asset transfer script:
//   "<marker>t" <name length> <name> <amount, 8 bytes little-endian>
// bscript.compile() adds the push length, so an output reads
//   ... OP_EVR_ASSET <len> "evrt" <name len> <name> <amount LE8> OP_DROP
// which is the form the nodes write (CScript << vchData).
export function assetTransferData(
  asset: AssetTransfer,
  network?: Network,
): Buffer {
  const name = Buffer.from(asset.name, 'utf8');
  const amount = Buffer.alloc(8);
  amount.writeBigUInt64LE(BigInt(asset.amount));
  return Buffer.concat([
    Buffer.from(assetMarker(network) + 't', 'utf8'),
    Buffer.from([name.length]),
    name,
    amount,
  ]);
}
