import { useClaimsCtx } from './useClaimsCtx';
import { reportTypes } from '@/utils/constants';

export const claimProcessStatus = {
    WAITING: 'WAITING',
    INCINERATION_COMPLETE: 'INCINERATION_COMPLETE',
    EXPLANATION_COMPLETE: 'EXPLANATION_COMPLETE',
};

function useClaims() {
    const { setClaimList } = useClaimsCtx();

    async function calcExportClaimData(data) {
        const newData = data.map((nft) => ({
            type: nft.type,
            tokenId: nft?.tokenId,
            assetTokenId: nft.assetTokenId,
            owner: nft?.owner,
        }));
        return newData;
    }

    function displayClaimType(claimType) {
        return reportTypes.find((report) => report.value === claimType).label;
    }

    return {
        calcExportClaimData,
        displayClaimType,
    };
}

export default useClaims;
