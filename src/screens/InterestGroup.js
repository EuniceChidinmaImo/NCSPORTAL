import React, { useEffect, useState, useCallback } from "react";
import {
    Box,
    Heading,
    Flex,
    Input,
    Button,
    Menu,
    MenuButton,
    MenuList,
    MenuItem,
    Alert,
    AlertIcon,
    AlertTitle,
    useDisclosure,
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
} from "@chakra-ui/react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { MdOutlineFileUpload } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import {
    fetchInterestGroups,
    deleteInterestGroup,
    setUpdateInterestGroupPagination,
    setUpdateInterestGroupPageSize,
    setInterestGroupSearchTerm,
    setEditInterestGroup,
} from "../redux/slices/interestGroupSlice";
import { setFormModal } from "../redux/slices/modalSlice";
import { setloadTost } from "../redux/slices/toastSlice";
import Create from "../components/layout/Create";
import PaginationMain from "../components/layout/PaginationMain";
import DotLoader from "../components/loaders/DotLoader";
import { BASE_URL } from "../config/settings";
import httpRequest from "../utils/httpRequest";
import CustomTablePage2 from "../components/CustomTablePage2";

const InterestGroup = () => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [uploadError, setUploadError] = useState("");
    const { isOpen, onOpen, onClose } = useDisclosure();
    const [uploadFile, setUploadFile] = useState(null);

    const interestGroupData = useSelector((state) => state?.interestGroup);
    const errorsArray = Array.isArray(error) ? error : [error];
    const uploadErrorsArray = Array.isArray(uploadError) ? uploadError : [uploadError];

    const getInterestGroups = useCallback(async () => {
        setError("");
        setLoading(true);
        try {
            const response = await dispatch(fetchInterestGroups());
            if (response?.payload?.name === "AxiosError") {
                setLoading(false);
                setError(
                    response?.payload?.response?.data?.errors?.map((err) => err) ||
                    response?.payload?.response?.data?.error?.description ||
                    "Failed to get interest groups"
                );
            }
        } catch (error) {
            setLoading(false);
            setError(error?.payload?.message || "Failed to get interest groups");
        } finally {
            setLoading(false);
        }
    }, [dispatch]);

    useEffect(() => {
        getInterestGroups();
    }, [dispatch, getInterestGroups, interestGroupData?.interestGroupParams]);

    const handleAddInterestGroup = () => {
        dispatch(setEditInterestGroup(null));
        dispatch(
            setFormModal({
                status: true,
                title: "Add Interest Group",
                type: "addInterestGroup",
            })
        );
    };

    const handleEdit = (interestGroup) => {
        dispatch(setEditInterestGroup(interestGroup));
        dispatch(
            setFormModal({
                status: true,
                title: "Edit Interest Group",
                type: "editInterestGroup",
            })
        );
    };

    const handleDelete = async (interestGroupId) => {
        setError("");
        try {
            const response = await dispatch(deleteInterestGroup(interestGroupId));
            if (response?.payload?.isSuccess === true) {
                setError("");
                dispatch(fetchInterestGroups());
                dispatch(
                    setloadTost({
                        title: "Interest Group Deleted",
                        description: "Interest Group deleted successfully",
                        status: "success",
                        duration: 5000,
                        isClosable: true,
                        position: "top",
                    })
                );
            } else {
                setError(
                    response?.payload?.response?.data?.errors?.map((err) => err) ||
                    response?.payload?.response?.data?.error?.description ||
                    "Failed to delete interest group"
                );
            }
        } catch (error) {
            setError(error?.message || "Failed to delete interest group");
        }
    };

    const handleSearch = (e) => {
        const searchValue = e.target.value;
        dispatch(setInterestGroupSearchTerm(searchValue));
    };

    const handlePagination = (page) => {
        dispatch(setUpdateInterestGroupPagination(page));
        dispatch(fetchInterestGroups());
    };

    const handlePageSize = (size) => {
        dispatch(setUpdateInterestGroupPageSize(size));
        dispatch(fetchInterestGroups());
    };

    const handleUploadFile = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.type !== "text/csv") {
                setUploadError("Only CSV files are allowed");
                return;
            }
            setUploadFile(file);
            setUploadError("");
        }
    };

    const handleUploadInterestGroups = async () => {
        if (!uploadFile) {
            setUploadError("Please select a CSV file");
            return;
        }

        setUploadError("");
        setLoading(true);

        try {
            const formData = new FormData();
            formData.append("File", uploadFile);

            const response = await httpRequest(
                `${BASE_URL}/v2/InterestGroup/upload`,
                "post",
                formData,
                null,
                "multipart/form-data"
            );

            if (response?.isSuccess === true) {
                dispatch(fetchInterestGroups());
                dispatch(
                    setloadTost({
                        title: "Interest Groups Uploaded",
                        description: "Interest Groups uploaded successfully",
                        status: "success",
                        duration: 5000,
                        isClosable: true,
                        position: "top",
                    })
                );
                setUploadFile(null);
                onClose();
            } else {
                setUploadError(
                    response?.response?.data?.errors?.map((err) => err).join(", ") ||
                    response?.response?.data?.error?.description ||
                    "Failed to upload interest groups"
                );
            }
        } catch (error) {
            setUploadError(error?.message || "Failed to upload interest groups");
        } finally {
            setLoading(false);
        }
    };

    const tableProps = {
        data: interestGroupData?.interestGroups?.data || [],
        title: {
            name: 'Name',
            code: 'Code',
            isActive: 'Status',
            Action: 'Action',
        },
        dataKeys: [
            'name',
            'code',
            'isActive',
            'Action',
        ],
        sn: true,
        handlePagination,
        handlePageSize,
        itemsPerPage: interestGroupData?.interestGroups?.currentPageRecord,
        totalRecord: interestGroupData?.interestGroups?.totalRecord,
        pageNumber: interestGroupData?.interestGroupParams?.page,
        pageCount: Math.ceil((interestGroupData?.interestGroups?.totalRecord || 0) / (interestGroupData?.interestGroupParams?.pageSize || 10)),
        nextPage: interestGroupData?.interestGroups?.nextPage,
        previousPage: interestGroupData?.interestGroups?.previousPage,
        pageSize: interestGroupData?.interestGroupParams?.pageSize,
        transformRow: (group) => ({
            name: group?.name,
            code: group?.code || "-",
            isActive: (
                <Box
                    as="span"
                    px={3}
                    py={1}
                    borderRadius="full"
                    fontSize="sm"
                    fontWeight="bold"
                    bgColor={group?.isActive ? "green.100" : "red.100"}
                    color={group?.isActive ? "green.800" : "red.800"}
                >
                    {group?.isActive ? "Active" : "Inactive"}
                </Box>
            ),
            Action: (
                <Menu>
                    <MenuButton as={Button} variant="ghost" size="sm">
                        <BsThreeDotsVertical />
                    </MenuButton>
                    <MenuList>
                        <MenuItem onClick={() => handleEdit(group)}>
                            Edit
                        </MenuItem>
                        <MenuItem
                            onClick={() => handleDelete(group?.id)}
                            color="red.600"
                        >
                            Delete
                        </MenuItem>
                    </MenuList>
                </Menu>
            ),
        }),
    };

    if (loading && (!interestGroupData?.interestGroups?.data || interestGroupData.interestGroups.data.length === 0)) {
        return <DotLoader />;
    }

    return (
        <Box p={6}>
            <Flex justify="space-between" align="center" mb={6}>
                <Heading as="h1" size="lg">
                    Interest Group Setup
                </Heading>
                <Flex gap={3}>
                    <Button
                        leftIcon={<MdOutlineFileUpload />}
                        colorScheme="blue"
                        variant="outline"
                        onClick={onOpen}
                    >
                        Upload CSV
                    </Button>
                    <Create onClick={handleAddInterestGroup} createText="Add Interest Group" />
                </Flex>
            </Flex>

            {/* Search Input */}
            <Flex mb={6} gap={4}>
                <Input
                    placeholder="Search interest groups..."
                    value={interestGroupData?.interestGroupParams?.searchTerm}
                    onChange={handleSearch}
                    w="300px"
                />
            </Flex>

            {/* Error Messages */}
            {error && errorsArray[0] && (
                <Alert status="error" mb={4} borderRadius="md">
                    <AlertIcon />
                    <AlertTitle>{errorsArray[0]}</AlertTitle>
                </Alert>
            )}

            {/* Upload Modal */}
            <Modal isOpen={isOpen} onClose={onClose}>
                <ModalOverlay />
                <ModalContent>
                    <ModalHeader>Upload Interest Groups CSV</ModalHeader>
                    <ModalBody>
                        {uploadErrorsArray[0] && (
                            <Alert status="error" mb={4} borderRadius="md">
                                <AlertIcon />
                                <AlertTitle>{uploadErrorsArray[0]}</AlertTitle>
                            </Alert>
                        )}
                        <Input
                            type="file"
                            accept=".csv"
                            onChange={handleUploadFile}
                            mb={4}
                        />
                        <Box fontSize="sm" color="gray.600">
                            Only CSV files are accepted
                        </Box>
                    </ModalBody>
                    <ModalFooter>
                        <Button variant="ghost" mr={3} onClick={onClose}>
                            Cancel
                        </Button>
                        <Button
                            colorScheme="blue"
                            onClick={handleUploadInterestGroups}
                            isLoading={loading}
                        >
                            Upload
                        </Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>

            {/* Interest Groups Table */}
            <CustomTablePage2 {...tableProps} />
        </Box>
    );
}

export default InterestGroup;