import React, { useState } from 'react';
import { Card, CardBody } from '@windmill/react-ui';
import { useClaimsCtx } from './useClaimsCtx';
import ExportBtn from '@/components/ui/button/ExportBtn';
import useForm from '@/components/ui/form/store/useForm';
import Select from '@/components/ui/form/elements/select/_choices/simpleSelect/Select';
import InputText from '@/components/ui/form/elements/input/InputText';
import Btn from '@/components/ui/button/Button';
import ResetBtn from '@/components/ui/button/ResetBtn';
import ClaimsServices from './ClaimsServices';
import useClaims, { claimProcessStatus } from './useClaims';

export const tokenTypes = {
    All: '전체 보기',
    AssetNFT: 'AssetNFT',
    CopyrightNFT: 'CopyrightNFT',
    LicenseNFT: 'LicenseNFT',
};

export const eventTypes = {
    MINTED: 'Minted',
    BURNED: 'Burned',
};

const processStatusOptions = [
    {
        label: '전체 보기',
        value: null,
    },
    {
        label: '📅 대기중',
        value: claimProcessStatus.WAITING,
    },
    {
        label: '✅ 소명완료',
        value: claimProcessStatus.EXPLANATION_COMPLETE,
    },
    {
        label: '🔥 소각완료',
        value: claimProcessStatus.INCINERATION_COMPLETE,
    },
];

function ClaimsPageTop() {
    const {
        claimList,
        setClaimList,
        allClaimList,
        setAllClaimList,
        setIsToggleReset,
        setPagination,
        setClaimsListQueryParams,
    } = useClaimsCtx();
    const { calcExportClaimData } = useClaims();

    const [initialFormState] = useState({
        searchWord: { value: null, error: null },
        processStatus: { value: null, error: null },
    });
    const [exportEventData, setExportEventData] = useState(null);
    const {
        onChange,
        onChangeWithoutEvent,
        onChangeFile,
        formState,
        onError,
        resetFormFields,
        resetFormField,
        setValueField,
    } = useForm(initialFormState);

    async function handleFilter(e) {
        e.preventDefault();
        try {
            const queryParams = {};
            if (formState?.searchWord?.value) {
                queryParams['searchWord'] = formState?.searchWord?.value;
            }
            if (formState?.processStatus?.value) {
                queryParams['processStatus'] = formState?.processStatus?.value;
            }
            setClaimsListQueryParams(queryParams);
            const res = await ClaimsServices.getClaimList(queryParams);
            setPagination((prev) => ({
                ...prev,
                totalElement: res?.result?.totalElements,
            }));
            setClaimList(res);
        } catch (e) {
            console.error(e);
        }
    }

    function handleClickExportBtn() {
        if (claimList) {
            ClaimsServices.getClaimList({ perPage: claimList?.totalItems }).then((res) => {
                setAllClaimList(res);
                calcExportClaimData(res?.items).then((calcedEvents) =>
                    setExportEventData(calcedEvents),
                );
            });
        }
    }

    function handleReset(e) {
        e.preventDefault();
        resetFormField('searchWord');
        setValueField('processStatus', '처리현황');
        setIsToggleReset((prev) => !prev);
    }

    const exportHeaders = {
        type: '토큰 타입',
        tokenId: '토큰ID',
        assetTokenId: '에셋토큰ID',
        owner: '소유자',
    };
    return (
        <>
            <Card className='mb-5 overflow-visible'>
                <CardBody>
                    <ExportBtn
                        onClick={handleClickExportBtn}
                        data={exportEventData}
                        exportHeaders={exportHeaders}
                    />
                </CardBody>
            </Card>
            <Card className='min-w-0 shadow-xs overflow-hidden bg-white dark:bg-gray-800 mb-5'>
                <CardBody>
                    <form className='py-3 grid gap-4 lg:gap-6 xl:gap-6 md:flex md:flex-col'>
                        <div className='flex items-center gap-2 w-full'>
                            <InputText
                                name='searchWord'
                                value={formState?.searchWord?.value}
                                onChange={onChange}
                                placeholder='Search Claim by assetId/claimer'
                            />
                            <Select
                                name='processStatus'
                                options={processStatusOptions}
                                onChange={onChange}
                                placeholder='처리현황'
                            />
                            <Btn onClick={handleFilter}>Filter</Btn>
                            <ResetBtn onClick={handleReset}>Reset</ResetBtn>
                        </div>
                    </form>
                </CardBody>
            </Card>
        </>
    );
}

export default ClaimsPageTop;
