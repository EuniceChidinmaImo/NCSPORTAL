import React, { useState, useCallback, useEffect } from 'react';
import { Form, Formik } from 'formik';
import {
    Button,
    FormControl,
    FormErrorMessage,
    FormLabel,
    Input,
    Select,
    Flex,
    Alert,
    AlertIcon,
    AlertTitle,
} from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';
import { setFormModal } from '../redux/slices/modalSlice';
import { BASE_URL } from '../config/settings';
import httpRequest from '../utils/httpRequest';
import { fetchMembers } from '../redux/slices/memberSlice';
import { setloadTost } from '../redux/slices/toastSlice';
import { fetchAllChapters } from '../redux/slices/chapterSlice';

const MembershipCategory = {
    // Academic / Professional grades
    STUDENT: 1,
    AFFILIATE: 2,
    TECHNOLOGIST: 3,
    GRADUATE: 4,
    ASSOCIATE: 5,
    MEMBER: 6,
    FELLOW: 7,
    HONORARYFELLOW: 8,
    FELLOWRETIRED: 9,
    MEMBERLIFEMEMBER: 10,
    FELLOWLIFEMEMBER: 11,

    // Subscription / plan tiers
    STANDARD: 12,
    BRONZE: 13,
    SILVER: 14,
    GOLD: 15,
    GOLDPLUS: 16,
    DIAMOND: 17,
    PLATINUM: 18,
    PLATINUMPLUS: 19,

    // Utility
    ALL: 21
};

const EditMemberForm = () => {
    const dispatch = useDispatch();
    const editMember = useSelector((state) => state.member.editMember);
    const state = useSelector((state) => state);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const errorsArray = Array.isArray(error) ? error : [error];

    const chapterData = useSelector((state) => state?.chapter);

    const getChapters = useCallback(async () => {
        setError("");
        try {
            const response = await dispatch(fetchAllChapters());
            if (response?.payload?.name === "AxiosError") {
                setError(
                    response?.payload?.response?.data?.errors?.map((err) => err) ||
                    response?.payload?.response?.data?.error?.description ||
                    "Failed to get chapters"
                );
            }
        } catch (error) {
            setError(error?.payload?.message || "Failed to get chapters");
        }
    }, [dispatch]);

    useEffect(() => {
        if (!chapterData?.allChapters?.data || chapterData?.allChapters?.data?.length === 0) {
            getChapters();
        }
    }, []);

    // Function to get numeric value from category name
    const getCategoryValue = (categoryName) => {
        if (!categoryName) return '';
        const upperCaseName = categoryName.toUpperCase();
        return MembershipCategory[upperCaseName] ? String(MembershipCategory[upperCaseName]) : '';
    };

    const initialValues = {
        firstName: editMember?.firstName || '',
        lastName: editMember?.lastName || '',
        otherName: editMember?.otherName || '',
        email: editMember?.email || '',
        phoneNumber: editMember?.phoneNumber || '',
        chapterId: editMember?.chapterId || '',
        membershipCategory: getCategoryValue(editMember?.membershipCategory),
    };

    const handleSubmit = async (values) => {
        setLoading(true);
        setError('');
        try {
            const formData = {
                firstName: values?.firstName,
                lastName: values?.lastName,
                otherName: values?.otherName,
                email: values?.email,
                phoneNumber: values?.phoneNumber,
                chapterId: values?.chapterId,
                membershipCategory: parseInt(values?.membershipCategory),
                isActive: true,
            };

            const response = await httpRequest(
                `${BASE_URL}/v2/Administrative/${editMember?.id}/update-member`,
                'post',
                formData,
            );

            if (response?.isSuccess === true) {
                setLoading(false);
                dispatch(setFormModal({ status: false, data: null }));
                dispatch(fetchMembers({
                    page: state?.member?.pagination?.currentPage || 1,
                    pageSize: state?.member?.pagination?.pageSize || 10
                }));
                dispatch(
                    setloadTost({
                        title: 'Member Edited',
                        description: `${values?.firstName} ${values?.lastName} edited successfully`,
                        status: 'success',
                        duration: 5000,
                        isClosable: true,
                        position: 'top',
                    }),
                );
            } else {
                setLoading(false);
                setError(
                    response?.response?.data?.errors?.map((errors) => errors) ||
                    response?.response?.data?.error?.description ||
                    'Failed to Edit member',
                );
            }
        } catch (error) {
            setError(
                error?.payload?.message ||
                'Failed to edit member, please check your network',
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {error && (
                <Alert status="error" className="mt-3" mb={3}>
                    <AlertIcon />
                    <AlertTitle>{errorsArray.join(', ')}</AlertTitle>
                </Alert>
            )}
            <Formik
                enableReinitialize
                initialValues={initialValues}
                onSubmit={(values) => handleSubmit(values)}
            >
                {({ errors, touched, values, handleBlur, handleChange }) => (
                    <Form>
                        <Flex
                            flexDirection={['column', 'row', 'row']}
                            alignItems={'center'}
                            gap={3}
                        >
                            <FormControl
                                mt={4}
                                isInvalid={errors.firstName && touched.firstName}
                                color="#121212"
                                fontFamily={'inter'}
                            >
                                <FormLabel htmlFor="firstName" fontSize={'16px'}>
                                    First Name
                                </FormLabel>
                                <Input
                                    placeholder="Enter Here"
                                    fontSize={'small'}
                                    bg={'#F3F3F3'}
                                    name="firstName"
                                    focusBorderColor="#ffffff"
                                    borderRadius={'0'}
                                    borderColor={'#FFFFFF'}
                                    _placeholder={{ color: '#B4B1B1' }}
                                    _hover={{ borderColor: '#FFFFFF' }}
                                    type="text"
                                    onBlur={handleBlur}
                                    onChange={handleChange}
                                    value={values?.firstName}
                                />
                                {touched.firstName && errors.firstName && (
                                    <FormErrorMessage>{errors.firstName}</FormErrorMessage>
                                )}
                            </FormControl>
                            <FormControl
                                mt={4}
                                isInvalid={errors.lastName && touched.lastName}
                                color="#121212"
                                fontFamily={'inter'}
                            >
                                <FormLabel htmlFor="lastName" fontSize={'16px'}>
                                    Last Name
                                </FormLabel>
                                <Input
                                    placeholder="Enter Here "
                                    fontSize={'small'}
                                    bg={'#F3F3F3'}
                                    name="lastName"
                                    focusBorderColor="#ffffff"
                                    borderRadius={'0'}
                                    borderColor={'#FFFFFF'}
                                    _placeholder={{ color: '#B4B1B1' }}
                                    _hover={{ borderColor: '#FFFFFF' }}
                                    type="text"
                                    onBlur={handleBlur}
                                    onChange={handleChange}
                                    value={values?.lastName}
                                />
                                {touched.lastName && errors.lastName && (
                                    <FormErrorMessage>{errors.lastName}</FormErrorMessage>
                                )}
                            </FormControl>
                        </Flex>
                        <Flex
                            flexDirection={['column', 'row', 'row']}
                            alignItems={'center'}
                            gap={3}
                        >
                            <FormControl
                                mt={4}
                                isInvalid={errors.otherName && touched.otherName}
                                color="#121212"
                                fontFamily={'inter'}
                            >
                                <FormLabel htmlFor="otherName" fontSize={'16px'}>
                                    Other Name
                                </FormLabel>
                                <Input
                                    placeholder="Enter Here"
                                    fontSize={'small'}
                                    bg={'#F3F3F3'}
                                    name="otherName"
                                    focusBorderColor="#ffffff"
                                    borderRadius={'0'}
                                    borderColor={'#FFFFFF'}
                                    _placeholder={{ color: '#B4B1B1' }}
                                    _hover={{ borderColor: '#FFFFFF' }}
                                    type="text"
                                    onBlur={handleBlur}
                                    onChange={handleChange}
                                    value={values?.otherName}
                                />
                                {touched.otherName && errors.otherName && (
                                    <FormErrorMessage>{errors.otherName}</FormErrorMessage>
                                )}
                            </FormControl>
                            <FormControl
                                mt={4}
                                isInvalid={errors.email && touched.email}
                                color="#121212"
                                fontFamily={'inter'}
                            >
                                <FormLabel htmlFor="email" fontSize={'16px'}>
                                    Email
                                </FormLabel>
                                <Input
                                    placeholder="Enter Here"
                                    fontSize={'small'}
                                    bg={'#F3F3F3'}
                                    name="email"
                                    focusBorderColor="#ffffff"
                                    borderRadius={'0'}
                                    borderColor={'#FFFFFF'}
                                    _placeholder={{ color: '#B4B1B1' }}
                                    _hover={{ borderColor: '#FFFFFF' }}
                                    type="email"
                                    onBlur={handleBlur}
                                    onChange={handleChange}
                                    value={values?.email}
                                />
                                {touched.email && errors.email && (
                                    <FormErrorMessage>{errors.email}</FormErrorMessage>
                                )}
                            </FormControl>
                        </Flex>
                        <Flex
                            flexDirection={['column', 'row', 'row']}
                            alignItems={'center'}
                            gap={3}
                        >
                            <FormControl
                                mt={4}
                                isInvalid={errors.phoneNumber && touched.phoneNumber}
                                color="#121212"
                                fontFamily={'inter'}
                            >
                                <FormLabel htmlFor="phoneNumber" fontSize={'16px'}>
                                    Phone Number
                                </FormLabel>
                                <Input
                                    placeholder="Enter Here"
                                    fontSize={'small'}
                                    bg={'#F3F3F3'}
                                    name="phoneNumber"
                                    focusBorderColor="#ffffff"
                                    borderRadius={'0'}
                                    borderColor={'#FFFFFF'}
                                    _placeholder={{ color: '#B4B1B1' }}
                                    _hover={{ borderColor: '#FFFFFF' }}
                                    type="tel"
                                    onBlur={handleBlur}
                                    onChange={handleChange}
                                    value={values?.phoneNumber}
                                />
                                {touched.phoneNumber && errors.phoneNumber && (
                                    <FormErrorMessage>{errors.phoneNumber}</FormErrorMessage>
                                )}
                            </FormControl>
                            <FormControl
                                mt={4}
                                isInvalid={errors.chapterId && touched.chapterId}
                                color="#121212"
                                fontFamily={'inter'}
                            >
                                <FormLabel htmlFor="chapterId" fontSize={'16px'}>
                                    Chapter
                                </FormLabel>
                                <Select
                                    name="chapterId"
                                    onBlur={handleBlur}
                                    onChange={handleChange}
                                    bg={'#F3F3F3'}
                                    borderRadius={'0'}
                                    focusBorderColor="#ffffff"
                                    borderColor={'#FFFFFF'}
                                    placeholder="Select Chapter"
                                    _hover={{ borderColor: '#FFFFFF' }}
                                    _placeholder={{ color: '#B4B1B1' }}
                                    value={values?.chapterId}
                                >
                                    {Array.isArray(chapterData?.allChapters?.data) && chapterData?.allChapters?.data?.map((chapter) => (
                                        <option key={chapter?.id} value={chapter?.id}>
                                            {chapter?.name}
                                        </option>
                                    ))}
                                </Select>
                                {touched.chapterId && errors.chapterId && (
                                    <FormErrorMessage>{errors.chapterId}</FormErrorMessage>
                                )}
                            </FormControl>
                        </Flex>
                        <Flex
                            flexDirection={['column', 'row', 'row']}
                            alignItems={'center'}
                            gap={3}
                        >
                            <FormControl
                                mt={4}
                                isInvalid={errors.membershipCategory && touched.membershipCategory}
                                color="#121212"
                                fontFamily={'inter'}
                            >
                                <FormLabel htmlFor="membershipCategory" fontSize={'16px'}>
                                    Membership Category
                                </FormLabel>
                                <Select
                                    name="membershipCategory"
                                    onBlur={handleBlur}
                                    onChange={handleChange}
                                    bg={'#F3F3F3'}
                                    borderRadius={'0'}
                                    focusBorderColor="#ffffff"
                                    borderColor={'#FFFFFF'}
                                    placeholder="Select Category"
                                    _hover={{ borderColor: '#FFFFFF' }}
                                    _placeholder={{ color: '#B4B1B1' }}
                                    value={values?.membershipCategory}
                                >
                                    {Object.entries(MembershipCategory).map(([key, value]) => (
                                        <option key={value} value={value}>
                                            {key}
                                        </option>
                                    ))}
                                </Select>
                                {touched.membershipCategory && errors.membershipCategory && (
                                    <FormErrorMessage>{errors.membershipCategory}</FormErrorMessage>
                                )}
                            </FormControl>
                        </Flex>

                        <Flex justifyContent={'center'} alignItems={'center'} gap={5}>
                            <Button
                                mt={10}
                                fontSize={'14px'}
                                fontWeight={'500'}
                                lineHeight={'16px'}
                                width={'118px'}
                                background={'brand.primary'}
                                _hover={{ background: ' ' }}
                                color={'#FFFFFF'}
                                type="submit"
                                isLoading={loading}
                                loadingText="Saving ..."
                            >
                                Edit Member
                            </Button>
                            <Button
                                mt={10}
                                fontSize={'14px'}
                                fontWeight={'500'}
                                lineHeight={'16px'}
                                width={'118px'}
                                background={''}
                                _hover={{ background: ' ' }}
                                color={'#8F9BB3'}
                                onClick={() => {
                                    dispatch(setFormModal({ status: false, data: null }));
                                }}
                            >
                                Cancel
                            </Button>
                        </Flex>
                    </Form>
                )}
            </Formik>
        </>
    );
};

export default EditMemberForm;