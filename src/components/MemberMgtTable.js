import React, { useState, useEffect } from 'react';
import { Box, Menu, MenuButton, MenuItem, MenuList, Alert, AlertIcon, AlertTitle, Input } from '@chakra-ui/react';
import { BsThreeDotsVertical } from 'react-icons/bs';
import { useDispatch, useSelector } from 'react-redux';
import { setMemberDetails, setEditMember } from '../redux/slices/memberSlice';
import { useNavigate } from 'react-router-dom';
import { setFormModal } from '../redux/slices/modalSlice';
import { checkPermissions } from '../components/CheckPermission';
import { BASE_URL } from '../config/settings';
import { setloadTost } from '../redux/slices/toastSlice';
import { fetchMembers, setUpdateMemberPagination, setUpdateMemberPageSize } from '../redux/slices/memberSlice';
import httpRequest from '../utils/httpRequest';
import CustomTablePage2 from './CustomTablePage2';

const MemberMgtTable = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const errorsArray = Array.isArray(error) ? error : [error];
    const memberData = useSelector((state) => state?.member);
    const editMemberPermission = checkPermissions('Member Management', 'Members', 'Edit', 'Granted');
    const deleteMemberPermission = checkPermissions('Member Management', 'Members', 'Delete', 'Granted');

    const handlePagination = (page) => {
        dispatch(setUpdateMemberPagination(page));
        dispatch(fetchMembers({ page: page, pageSize: memberData.pagination.pageSize, searchTerm }));
    };

    const handlePageSize = (size) => {
        dispatch(setUpdateMemberPageSize(size));
        dispatch(fetchMembers({ page: 1, pageSize: size, searchTerm }));
    };

    const handleEdit = (item) => {
        dispatch(setEditMember(item));
        dispatch(setFormModal({ status: true, title: 'Edit Member', type: 'editMember' }));
    };

    const handleUpdate = (item) => {
        dispatch(setMemberDetails(item));
        navigate('/membermanagement/member-profile');
    };

    const handleChangeStatus = async (item) => {
        setError('');
        try {
            if (item?.isActive === true) {
                const response = await httpRequest(
                    `${BASE_URL}/v2/Member/${item?.id}/status?active=false`,
                    'post'
                );

                if (response?.isSuccess === true) {
                    setError('');
                    dispatch(fetchMembers({ page: memberData.pagination.currentPage, pageSize: memberData.pagination.pageSize, searchTerm }));
                    dispatch(setloadTost({
                        title: 'Member Deactivated',
                        description: `${item?.firstName} ${item?.lastName} Deactivated successfully`,
                        status: 'success',
                        duration: 5000,
                        isClosable: true,
                        position: 'top'
                    }));
                } else {
                    setError(response?.response?.data?.errors?.map((errors) => errors) || response?.response?.data?.error?.description || 'Failed to deactivate member');
                }
            } else {
                const response = await httpRequest(
                    `${BASE_URL}/v2/Member/${item?.id}/status?active=true`,
                    'post'
                );

                if (response?.isSuccess === true) {
                    setError('');
                    dispatch(fetchMembers({ page: memberData.pagination.currentPage, pageSize: memberData.pagination.pageSize, searchTerm }));
                    dispatch(setloadTost({
                        title: 'Member Activated',
                        description: `${item?.firstName} ${item?.lastName} Activated successfully`,
                        status: 'success',
                        duration: 5000,
                        isClosable: true,
                        position: 'top'
                    }));
                } else {
                    setError(response?.response?.data?.errors?.map((errors) => errors) || response?.response?.data?.error?.description || 'Failed to Activate member');
                }
            }
        } catch (error) {
            setError(error?.response?.message || 'Request Failed');
        }
    };

    const { currentPage, totalPages } = memberData.pagination;

    const tableProps = {
        data: memberData?.members,
        title: {
            membershipId: 'Membership ID',
            fullName: 'Full Name',
            email: 'Email',
            phoneNumber: 'Phone Number',
            category: 'Category',
            status: 'Status',
            Action: '',
        },
        dataKeys: [
            'membershipId',
            'fullName',
            'email',
            'phoneNumber',
            'category',
            'status',
            'Action',
        ],
        sn: false,
        handlePagination,
        handlePageSize,
        itemsPerPage: memberData?.pagination?.pageSize,
        totalRecord: memberData?.pagination?.totalRecords,
        pageNumber: currentPage,
        pageCount: totalPages,
        nextPage: currentPage < totalPages ? currentPage + 1 : null,
        previousPage: currentPage > 1 ? currentPage - 1 : null,
        pageSize: memberData?.pagination?.pageSize,
        transformRow: (item) => ({
            membershipId: (
                <div style={{ cursor: 'pointer' }} onClick={() => handleUpdate(item)}>
                    {item?.membershipId}
                </div>
            ),
            fullName: (
                <div style={{ cursor: 'pointer' }} onClick={() => handleUpdate(item)}>
                    {item?.firstName} {item?.lastName} {item?.otherName || ''}
                </div>
            ),
            email: (
                <div style={{ cursor: 'pointer' }} onClick={() => handleUpdate(item)}>
                    {item?.email}
                </div>
            ),
            phoneNumber: (
                <div style={{ cursor: 'pointer' }} onClick={() => handleUpdate(item)}>
                    {item?.phoneNumber}
                </div>
            ),
            category: (
                <div style={{ cursor: 'pointer' }} onClick={() => handleUpdate(item)}>
                    {item?.membershipCategory}
                </div>
            ),
            status: item && (
                <Box
                    style={{ cursor: 'pointer' }}
                    color={item?.isActive === true ? '#0ADB13' : '#D11A2A'}
                >
                    {item?.isActive === true ? 'Active' : 'Inactive'}
                </Box>
            ),
            Action: item && (
                <Menu>
                    <MenuButton>
                        <BsThreeDotsVertical />
                    </MenuButton>
                    <MenuList>
                        <MenuItem onClick={() => handleEdit(item)}>Edit Member</MenuItem>
                    </MenuList>
                </Menu>
            ),
        }),
    };

    // Debounce search input and fetch members when searchTerm changes
    useEffect(() => {
        const handler = setTimeout(() => {
            // reset to first page when searching
            dispatch(setUpdateMemberPagination(1));
            dispatch(fetchMembers({ page: 1, pageSize: memberData.pagination.pageSize, searchTerm }));
        }, 500);

        return () => clearTimeout(handler);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchTerm]);

    return (
        <Box>
            <Box mb={4}>
                <Input
                    placeholder="Search members"
                    value={searchTerm}
                    onChange={(e) => {
                        const value = e.target.value;
                        setSearchTerm(value);
                    }}
                    width={{ base: '100%', md: '300px' }}
                />
            </Box>
            {error && (
                <Alert status="error" className="mt-3" mb={3}>
                    <AlertIcon />
                    <AlertTitle>{errorsArray.join(', ')}</AlertTitle>
                </Alert>
            )}
            <CustomTablePage2 {...tableProps} />
        </Box>
    );
};

// Debounce effect for searchTerm: triggers fetchMembers 500ms after typing stops
// Using effect at the end to avoid changing earlier logic flow
// Note: this effect will run on searchTerm changes
// and fetch using current pagination settings


export default MemberMgtTable;