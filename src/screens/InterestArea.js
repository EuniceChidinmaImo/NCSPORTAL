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
    fetchInterestAreas,
    deleteInterestArea,
    setUpdateInterestAreaPagination,
    setUpdateInterestAreaPageSize,
    setInterestAreaSearchTerm,
    setEditInterestArea,
} from "../redux/slices/interestAreaSlice";
import { setFormModal } from "../redux/slices/modalSlice";
import { setloadTost } from "../redux/slices/toastSlice";
import Create from "../components/layout/Create";
import PaginationMain from "../components/layout/PaginationMain";
import DotLoader from "../components/loaders/DotLoader";
import { BASE_URL } from "../config/settings";
import httpRequest from "../utils/httpRequest";
import CustomTablePage2 from "../components/CustomTablePage2";

const InterestArea = () => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [uploadError, setUploadError] = useState("");
    const { isOpen, onOpen, onClose } = useDisclosure();
    const [uploadFile, setUploadFile] = useState(null);

    const interestAreaData = useSelector((state) => state?.interestArea);
    const errorsArray = Array.isArray(error) ? error : [error];
    const uploadErrorsArray = Array.isArray(uploadError) ? uploadError : [uploadError];

    const getInterestAreas = useCallback(async () => {
        setError("");
        setLoading(true);
        try {
            const response = await dispatch(fetchInterestAreas());
            if (response?.payload?.name === "AxiosError") {
                setLoading(false);
                setError(
                    response?.payload?.response?.data?.errors?.map((err) => err) ||
                    response?.payload?.response?.data?.error?.description ||
                    "Failed to get interest areas"
                );
            }
        } catch (error) {
            setLoading(false);
            setError(error?.payload?.message || "Failed to get interest areas");
        } finally {
            setLoading(false);
        }
    }, [dispatch]);

    useEffect(() => {
        getInterestAreas();
    }, [dispatch, getInterestAreas, interestAreaData?.interestAreaParams]);

    const handleAddInterestArea = () => {
        dispatch(setEditInterestArea(null));
        dispatch(
            setFormModal({
                status: true,
                title: "Add Interest Area",
                type: "addInterestArea",
            })
        );
    };

    const handleEdit = (interestArea) => {
        dispatch(setEditInterestArea(interestArea));
        dispatch(
            setFormModal({
                status: true,
                title: "Edit Interest Area",
                type: "editInterestArea",
            })
        );
    };

    const handleDelete = async (interestAreaId) => {
        setError("");
        try {
            const response = await dispatch(deleteInterestArea(interestAreaId));
            if (response?.payload?.isSuccess === true) {
                setError("");
                dispatch(fetchInterestAreas());
                dispatch(
                    setloadTost({
                        title: "Interest Area Deleted",
                        description: "Interest Area deleted successfully",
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
                    "Failed to delete interest area"
                );
            }
        } catch (error) {
            setError(error?.message || "Failed to delete interest area");
        }
    };

    const handleSearch = (e) => {
        const searchValue = e.target.value;
        dispatch(setInterestAreaSearchTerm(searchValue));
    };

    const handlePagination = (page) => {
        dispatch(setUpdateInterestAreaPagination(page));
        dispatch(fetchInterestAreas());
    };

    const handlePageSize = (size) => {
        dispatch(setUpdateInterestAreaPageSize(size));
        dispatch(fetchInterestAreas());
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

    const handleUploadInterestAreas = async () => {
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
                `${BASE_URL}/v2/InterestArea/upload`,
                "post",
                formData,
                null,
                "multipart/form-data"
            );

            if (response?.isSuccess === true) {
                dispatch(fetchInterestAreas());
                dispatch(
                    setloadTost({
                        title: "Interest Areas Uploaded",
                        description: "Interest Areas uploaded successfully",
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
                    "Failed to upload interest areas"
                );
            }
        } catch (error) {
            setUploadError(error?.message || "Failed to upload interest areas");
        } finally {
            setLoading(false);
        }
    };

    const pageData = {
        handlePagination,
        handlePageSize,
        itemsPerPage: interestAreaData?.interestAreas?.currentPageRecord,
        totalRecord: interestAreaData?.interestAreas?.totalRecord,
        currentPage: interestAreaData?.interestAreaParams?.page,
        nextPage: interestAreaData?.interestAreas?.nextPage,
        previousPage: interestAreaData?.interestAreas?.previousPage,
        pageSize: interestAreaData?.interestAreaParams?.pageSize,
    };

    const snStart = ((interestAreaData?.interestAreaParams?.page || 1) - 1) * (interestAreaData?.interestAreaParams?.pageSize || 10);

    const tableProps = {
        data: interestAreaData?.interestAreas?.data || [],
        title: {
            name: 'Name',
            isActive: 'Status',
            Action: 'Action',
        },
        dataKeys: [
            'name',
            'isActive',
            'Action',
        ],
        sn: true,
        handlePagination,
        handlePageSize,
        itemsPerPage: interestAreaData?.interestAreas?.currentPageRecord,
        totalRecord: interestAreaData?.interestAreas?.totalRecord,
        pageNumber: interestAreaData?.interestAreaParams?.page,
        pageCount: Math.ceil((interestAreaData?.interestAreas?.totalRecord || 0) / (interestAreaData?.interestAreaParams?.pageSize || 10)),
        nextPage: interestAreaData?.interestAreas?.nextPage,
        previousPage: interestAreaData?.interestAreas?.previousPage,
        pageSize: interestAreaData?.interestAreaParams?.pageSize,
        transformRow: (area) => ({
            name: area?.name,
            isActive: (
                <Box
                    as="span"
                    px={3}
                    py={1}
                    borderRadius="full"
                    fontSize="sm"
                    fontWeight="bold"
                    bgColor={area?.isActive ? "green.100" : "red.100"}
                    color={area?.isActive ? "green.800" : "red.800"}
                >
                    {area?.isActive ? "Active" : "Inactive"}
                </Box>
            ),
            Action: (
                <Menu>
                    <MenuButton as={Button} variant="ghost" size="sm">
                        <BsThreeDotsVertical />
                    </MenuButton>
                    <MenuList>
                        <MenuItem onClick={() => handleEdit(area)}>
                            Edit
                        </MenuItem>
                        <MenuItem
                            onClick={() => handleDelete(area?.id)}
                            color="red.600"
                        >
                            Delete
                        </MenuItem>
                    </MenuList>
                </Menu>
            ),
        }),
    };

    if (loading && (!interestAreaData?.interestAreas?.data || interestAreaData.interestAreas.data.length === 0)) {
        return <DotLoader />;
    }

    return (
        <Box p={6}>
            <Flex justify="space-between" align="center" mb={6}>
                <Heading as="h1" size="lg">
                    Interest Area Setup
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
                    <Create onClick={handleAddInterestArea} createText="Add Interest Area" />
                </Flex>
            </Flex>

            {/* Search Input */}
            <Flex mb={6} gap={4}>
                <Input
                    placeholder="Search interest areas..."
                    value={interestAreaData?.interestAreaParams?.searchTerm}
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
                    <ModalHeader>Upload Interest Areas CSV</ModalHeader>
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
                            onClick={handleUploadInterestAreas}
                            isLoading={loading}
                        >
                            Upload
                        </Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>

            {/* Interest Areas Table */}
            <CustomTablePage2 {...tableProps} />
        </Box>
    );
}

export default InterestArea;