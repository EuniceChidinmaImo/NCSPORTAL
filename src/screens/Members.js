import React, { useCallback, useEffect, useState } from 'react';
import {
    Box,
    Button,
    Flex,
    Text,
    Alert,
    AlertIcon,
    AlertTitle,
} from '@chakra-ui/react';
import MemberEmptyState from '../components/MemberEmptyState';
import MemberMgtTable from '../components/MemberMgtTable';
import { LuUpload } from 'react-icons/lu';
import Create from '../components/layout/Create';
import { useDispatch, useSelector } from 'react-redux';
import { setFormModal } from '../redux/slices/modalSlice';
import SortBy from '../components/SortBy';
import { fetchMembers } from '../redux/slices/memberSlice';
import { checkPermissions } from '../components/CheckPermission';
import { clearsearchFilter } from '../redux/slices/searchFilterSlice';
import DotLoader from '../components/loaders/DotLoader';

const Members = () => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const errorsArray = Array.isArray(error) ? error : [error];
    const memberData = useSelector((state) => state?.member);

    const getAllMembers = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const response = await dispatch(fetchMembers({ page: 1, pageSize: 10 }));

            if (response?.payload?.name === 'AxiosError') {
                setLoading(false);
                setError(
                    response?.payload?.response?.data?.errors?.map((errors) => errors) ||
                    response?.payload?.response?.data?.error?.description ||
                    'Failed to get members, please check your request/network'
                );
            }
            setLoading(false);
        } catch (error) {
            setError(
                error?.payload?.message ||
                'Failed to get members, please check your network'
            );
        }
    }, [dispatch]);

    useEffect(() => {
        dispatch(clearsearchFilter());
        getAllMembers();
    }, [dispatch, getAllMembers]);

    const members = useSelector((state) => state?.member?.members);
    const addMemberPermission = checkPermissions(
        'Member Management',
        'Members',
        'Create',
        'Granted'
    );
    const createData = {
        onClick: () => {
            dispatch(
                setFormModal({ status: true, title: 'Add Member', type: 'addMember' })
            );
        },
        createText: 'Add member',
    };

    return (
        <Box bg={'#FFFFFF'} py={'30px'} minH={'100vh'} px={3}>
            <Flex
                flexDirection={'row'}
                justifyContent={'space-between'}
                alignItems={'center'}
                gap={'20px'}
                borderBottom={'1px solid #B4B1B1'}
                pb={2}
                mb={5}
            >
                <Text fontSize={'18px'} fontWeight={'700'} color={'brand.primary'}>
                    MEMBERS
                </Text>
                {members?.length > 0 ? (
                    <Flex
                        flexDirection={['column', 'column', 'row']}
                        gap={3}
                        justifyContent={['center', 'center', 'flex-start']}
                        alignItems={'center'}
                    >
                        {addMemberPermission ? (
                            <>
                                <Button
                                    rightIcon={<LuUpload />}
                                    color={'brand.primary'}
                                    fontSize={'14px'}
                                    fontWeight={'500'}
                                    lineHeight={'16px'}
                                    bg={'transparent'}
                                    _hover={{ bg: 'transparent' }}
                                >
                                    Bulk upload
                                </Button>
                                <Create {...createData} />
                            </>
                        ) : null}
                        <SortBy show={true} />
                    </Flex>
                ) : null}
            </Flex>
            {loading ? (
                <Flex justifyContent={'center'} alignItems={'center'}>
                    <DotLoader />
                </Flex>
            ) : (
                <>
                    {members?.length > 0 ? (
                        <MemberMgtTable />
                    ) : error ? (
                        <Alert status="error" className="mt-3" mb={3}>
                            <AlertIcon />
                            <AlertTitle>{errorsArray.join(', ')}</AlertTitle>
                        </Alert>
                    ) : (
                        <MemberEmptyState createData={createData} text={'Member'} />
                    )}
                </>
            )}
        </Box>
    );
};

export default Members;