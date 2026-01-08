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
    fetchChapters,
    deleteChapter,
    setUpdateChapterPagination,
    setUpdateChapterPageSize,
    setChapterSearchTerm,
    setEditChapter,
} from "../redux/slices/chapterSlice";
import { setFormModal } from "../redux/slices/modalSlice";
import { setloadTost } from "../redux/slices/toastSlice";
import Create from "../components/layout/Create";
import DotLoader from "../components/loaders/DotLoader";
import CustomTablePage2 from "../components/CustomTablePage2";
import { BASE_URL } from "../config/settings";
import httpRequest from "../utils/httpRequest";

const Chapter = () => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [uploadError, setUploadError] = useState("");
    const { isOpen, onOpen, onClose } = useDisclosure();
    const [uploadFile, setUploadFile] = useState(null);

    const chapterData = useSelector((state) => state?.chapter);
    const errorsArray = Array.isArray(error) ? error : [error];
    const uploadErrorsArray = Array.isArray(uploadError) ? uploadError : [uploadError];

    const getChapters = useCallback(async () => {
        setError("");
        setLoading(true);
        try {
            const response = await dispatch(fetchChapters());
            if (response?.payload?.name === "AxiosError") {
                setLoading(false);
                setError(
                    response?.payload?.response?.data?.errors?.map((err) => err) ||
                    response?.payload?.response?.data?.error?.description ||
                    "Failed to get chapters"
                );
            }
        } catch (error) {
            setLoading(false);
            setError(error?.payload?.message || "Failed to get chapters");
        } finally {
            setLoading(false);
        }
    }, [dispatch]);

    useEffect(() => {
        getChapters();
    }, [dispatch, getChapters, chapterData?.chapterParams]);

    const handleAddChapter = () => {
        dispatch(setEditChapter(null));
        dispatch(setFormModal({ status: true, title: "Add Chapter", type: "addChapter" }));
    };

    const handleEdit = (chapter) => {
        dispatch(setEditChapter(chapter));
        dispatch(setFormModal({ status: true, title: "Edit Chapter", type: "editChapter" }));
    };

    const handleDelete = async (chapterId) => {
        setError("");
        try {
            const response = await dispatch(deleteChapter(chapterId));
            if (response?.payload?.isSuccess === true) {
                setError("");
                dispatch(fetchChapters());
                dispatch(
                    setloadTost({
                        title: "Chapter Deleted",
                        description: "Chapter deleted successfully",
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
                    "Failed to delete chapter"
                );
            }
        } catch (error) {
            setError(error?.message || "Failed to delete chapter");
        }
    };

    const handleSearch = (e) => {
        const searchValue = e.target.value;
        dispatch(setChapterSearchTerm(searchValue));
    };

    const handlePagination = (page) => {
        dispatch(setUpdateChapterPagination(page));
        dispatch(fetchChapters());
    };

    const handlePageSize = (size) => {
        dispatch(setUpdateChapterPageSize(size));
        dispatch(fetchChapters());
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

    const handleUploadChapters = async () => {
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
                `${BASE_URL}/v2/Chapter/upload-chapters`,
                "post",
                formData,
                null,
                "multipart/form-data"
            );

            if (response?.isSuccess === true) {
                dispatch(fetchChapters());
                dispatch(
                    setloadTost({
                        title: "Chapters Uploaded",
                        description: "Chapters uploaded successfully",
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
                    "Failed to upload chapters"
                );
            }
        } catch (error) {
            setUploadError(error?.message || "Failed to upload chapters");
        } finally {
            setLoading(false);
        }
    };

    const tableProps = {
        data: chapterData?.chapters?.data || [],
        title: {
            name: 'Name',
            state: 'State',
            isActive: 'Status',
            Action: 'Action',
        },
        dataKeys: [
            'name',
            'state',
            'isActive',
            'Action',
        ],
        sn: true,
        handlePagination,
        handlePageSize,
        itemsPerPage: chapterData?.chapters?.currentPageRecord,
        totalRecord: chapterData?.chapters?.totalRecord,
        pageNumber: chapterData?.chapterParams?.page,
        pageCount: Math.ceil((chapterData?.chapters?.totalRecord || 0) / (chapterData?.chapterParams?.pageSize || 10)),
        nextPage: chapterData?.chapters?.nextPage,
        previousPage: chapterData?.chapters?.previousPage,
        pageSize: chapterData?.chapterParams?.pageSize,
        transformRow: (chapter) => ({
            name: chapter?.name,
            state: chapter?.state,
            isActive: (
                <Box
                    as="span"
                    px={3}
                    py={1}
                    borderRadius="full"
                    fontSize="sm"
                    fontWeight="bold"
                    bgColor={chapter?.isActive ? "green.100" : "red.100"}
                    color={chapter?.isActive ? "green.800" : "red.800"}
                >
                    {chapter?.isActive ? "Active" : "Inactive"}
                </Box>
            ),
            Action: (
                <Menu>
                    <MenuButton as={Button} variant="ghost" size="sm">
                        <BsThreeDotsVertical />
                    </MenuButton>
                    <MenuList>
                        <MenuItem onClick={() => handleEdit(chapter)}>
                            Edit
                        </MenuItem>
                        <MenuItem
                            onClick={() => handleDelete(chapter?.id)}
                            color="red.600"
                        >
                            Delete
                        </MenuItem>
                    </MenuList>
                </Menu>
            ),
        }),
    };

    if (loading && (!chapterData?.chapters?.data || chapterData.chapters.data.length === 0)) {
        return <DotLoader />;
    }

    return (
        <Box p={6}>
            <Flex justify="space-between" align="center" mb={6}>
                <Heading as="h1" size="lg">
                    Chapter Setup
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
                    <Create onClick={handleAddChapter} createText="Add Chapter" />
                </Flex>
            </Flex>

            {/* Search Input */}
            <Flex mb={6} gap={4}>
                <Input
                    placeholder="Search chapters by name or state..."
                    value={chapterData?.chapterParams?.searchTerm}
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
                    <ModalHeader>Upload Chapters CSV</ModalHeader>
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
                            onClick={handleUploadChapters}
                            isLoading={loading}
                        >
                            Upload
                        </Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>

            {/* Chapters Table */}
            <CustomTablePage2 {...tableProps} />
        </Box>
    );
};

export default Chapter;
