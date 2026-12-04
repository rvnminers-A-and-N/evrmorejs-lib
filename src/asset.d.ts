import { Network } from './networks';
export interface AssetTransfer {
    name: string;
    amount: number;
}
export declare function assetMarker(network?: Network): string;
export declare function assetTransferData(asset: AssetTransfer, network?: Network): Buffer;
