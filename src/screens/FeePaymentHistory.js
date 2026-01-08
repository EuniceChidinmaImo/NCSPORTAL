import React, { useEffect, useCallback, useState } from "react";
import {
    Box,
    Heading,
    Flex,
    Input,
    Button,
    Select,
    Alert,
    AlertIcon,
    AlertTitle,
    useDisclosure,
} from "@chakra-ui/react";
import { useDispatch, useSelector } from "react-redux";
import {
    fetchFeePayments,
    setUpdateFeePaymentPagination,
    setUpdateFeePaymentPageSize,
    setFeePaymentSearchTerm,
    setFeePaymentFilters,
} from "../redux/slices/feePaymentSlice";
import DotLoader from "../components/loaders/DotLoader";
import CustomTablePage2 from "../components/CustomTablePage2";

// Category and FeeType options (from provided enums)
const categoryOptions = [
    { label: "All", value: 21 },
    { label: "Student", value: 1 },
    { label: "Affiliate", value: 2 },
    { label: "Technologist", value: 3 },
    { label: "Graduate", value: 4 },
    { label: "Associate", value: 5 },
    { label: "Member", value: 6 },
    { label: "Fellow", value: 7 },
    { label: "HonoraryFellow", value: 8 },
    { label: "Standard", value: 11 },
    { label: "Bronze", value: 12 },
    { label: "Silver", value: 13 },
    { label: "Gold", value: 14 },
    { label: "GoldPlus", value: 15 },
    { label: "Diamond", value: 16 },
    { label: "Platinum", value: 17 },
    { label: "PlatinumPlus", value: 18 },
];

const feeTypeOptions = [
    { label: "Registration", value: 0 },
    { label: "Application", value: 1 },
    { label: "Upgrade", value: 2 },
    { label: "Event", value: 3 },
    { label: "AnnualDue", value: 4 },
    { label: "BuildingLevy", value: 5 },
    { label: "TechnologyFee", value: 6 },
];

const FeePaymentHistory = () => {
    const dispatch = useDispatch();
    const [error, setError] = useState("");
    const feePaymentData = useSelector((state) => state?.feePayment);
    const errorsArray = Array.isArray(error) ? error : [error];

    const getFeePayments = useCallback(async () => {
        setError("");
        try {
            const response = await dispatch(fetchFeePayments());
            if (response?.payload?.name === "AxiosError") {
                setError(
                    response?.payload?.response?.data?.errors?.map((err) => err) ||
                    response?.payload?.response?.data?.error?.description ||
                    "Failed to get fee payments"
                );
            }
        } catch (err) {
            setError(err?.message || "Failed to get fee payments");
        }
    }, [dispatch]);

    useEffect(() => {
        getFeePayments();
    }, [dispatch, getFeePayments, feePaymentData?.feePaymentParams]);

    const handleSearch = (e) => {
        const searchValue = e.target.value;
        dispatch(setFeePaymentSearchTerm(searchValue));
    };

    const handlePagination = (page) => {
        dispatch(setUpdateFeePaymentPagination(page));
        dispatch(fetchFeePayments());
    };

    const handlePageSize = (size) => {
        dispatch(setUpdateFeePaymentPageSize(size));
        dispatch(fetchFeePayments());
    };

    const handleFilterChange = (key, value) => {
        const payload = {};
        payload[key] = value;
        dispatch(setFeePaymentFilters(payload));
    };

    const tableProps = {
        data: feePaymentData?.feePayments?.data || [],
        title: {
            referenceId: "Reference",
            orderId: "Order ID",
            fullName: "Payer",
            // membershipId: "Membership ID",
            category: "Category",
            feeType: "Fee Type",
            year: "Year",
            amount: "Amount",
            status: "Status",
            paymentMethod: "Payment Method",
            createdOn: "Created On",
        },
        dataKeys: [
            "referenceId",
            "orderId",
            "fullName",
            // "membershipId",
            "category",
            "feeType",
            "year",
            "amount",
            "status",
            "paymentMethod",
            "createdOn",
        ],
        sn: true,
        handlePagination,
        handlePageSize,
        itemsPerPage: feePaymentData?.feePayments?.data?.length || feePaymentData?.feePayments?.currentPageRecord,
        totalRecord: feePaymentData?.feePayments?.totalRecord,
        pageNumber: feePaymentData?.feePayments?.currentPage || feePaymentData?.feePaymentParams?.page,
        pageCount: feePaymentData?.feePayments?.totalPages || Math.ceil((feePaymentData?.feePayments?.totalRecord || 0) / (feePaymentData?.feePaymentParams?.pageSize || 10)),
        nextPage: feePaymentData?.feePayments?.nextPage,
        previousPage: feePaymentData?.feePayments?.previousPage,
        pageSize: feePaymentData?.feePaymentParams?.pageSize,
        transformRow: (item) => ({
            referenceId: item?.referenceId || item?.reference || "-",
            orderId: item?.orderId || "-",
            fullName: item?.fullName || item?.payerName || "-",
            // membershipId: item?.membershipId || "-",
            category: item?.category || "-",
            feeType: item?.feeType || "-",
            year: item?.year || "-",
            amount: typeof item?.amount === "number" ? item.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : item?.amount ?? "-",
            status: item?.status || "-",
            paymentMethod: item?.paymentMethod || "-",
            createdOn: item?.createdOn ? new Date(item.createdOn).toLocaleString() : item?.createdOn || "-",
        }),
    };

    if (feePaymentData?.loading && (!feePaymentData?.feePayments?.data || feePaymentData.feePayments.data.length === 0)) {
        return <DotLoader />;
    }

    return (
        <Box p={6}>
            <Flex justify="space-between" align="center" mb={6}>
                <Heading as="h1" size="lg">
                    Fee Payment History
                </Heading>
            </Flex>

            <Flex mb={6} gap={4} align="center">
                <Input
                    placeholder="Search by payer, reference or other..."
                    value={feePaymentData?.feePaymentParams?.searchTerm}
                    onChange={handleSearch}
                    w="320px"
                />

                <Select
                    placeholder="Select Year"
                    value={feePaymentData?.feePaymentParams?.year}
                    onChange={(e) => handleFilterChange("year", e.target.value)}
                    w="160px"
                >
                    {/* Simple recent years list */}
                    <option value="2025">2025</option>
                    <option value="2024">2024</option>
                    <option value="2023">2023</option>
                    <option value="2022">2022</option>
                    <option value="2021">2021</option>
                    <option value="2020">2020</option>
                    <option value="2019">2019</option>
                    <option value="2018">2018</option>
                    <option value="2017">2017</option>
                    <option value="2016">2016</option>
                    <option value="2015">2015</option>
                    <option value="2014">2014</option>
                    <option value="2013">2013</option>
                    <option value="2012">2012</option>
                    <option value="2011">2011</option>
                    <option value="2010">2010</option>
                    <option value="1999">1999</option>
                    <option value="1998">1998</option>
                    <option value="1997">1997</option>
                    <option value="1996">1996</option>
                    <option value="1995">1995</option>
                </Select>

                <Select
                    placeholder="Fee Type"
                    value={feePaymentData?.feePaymentParams?.feeType}
                    onChange={(e) => handleFilterChange("feeType", e.target.value)}
                    w="180px"
                >
                    {feeTypeOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </Select>

                <Select
                    placeholder="Category"
                    value={feePaymentData?.feePaymentParams?.category}
                    onChange={(e) => handleFilterChange("category", e.target.value)}
                    w="180px"
                >
                    {categoryOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </Select>

                <Select
                    placeholder="Status"
                    value={feePaymentData?.feePaymentParams?.status}
                    onChange={(e) => handleFilterChange("status", e.target.value)}
                    w="140px"
                >
                    <option value="0">Pending</option>
                    <option value="1">Failed</option>
                    <option value="2">Paid</option>
                </Select>

                <Button colorScheme="blue" onClick={() => dispatch(fetchFeePayments())}>
                    Filter
                </Button>
            </Flex>

            {error && errorsArray[0] && (
                <Alert status="error" mb={4} borderRadius="md">
                    <AlertIcon />
                    <AlertTitle>{errorsArray[0]}</AlertTitle>
                </Alert>
            )}

            <CustomTablePage2 {...tableProps} />
        </Box>
    );
};

export default FeePaymentHistory;
