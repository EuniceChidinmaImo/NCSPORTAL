import React, { useCallback, useEffect, useState, useMemo } from "react";
import { Box, Button, Flex, Text } from "@chakra-ui/react";
import { useDispatch, useSelector } from "react-redux";
import { BiLeftArrowAlt } from "react-icons/bi";
import { useNavigate } from "react-router-dom";
// import interLogo from "../Assets/Images/interswitch_group_logo.svg.svg";
// import visaLogo from "../Assets/Images/visa_inc_logo.svg.svg";
// import interIcon from "../Assets/Images/interswitch_group_icon.png.svg";
// import etranzactLogo from "../Assets/Images/etranzact_logo.png.svg";
import { setFormModal } from "../redux/slices/modalSlice";
import {
  setFeePaymentDetail,
  setFeepaymentId,
} from "../redux/slices/individualApplicationApprovalSlice";
import { setloadTost } from "../redux/slices/toastSlice";
import httpRequest from "../utils/httpRequest";
import { BASE_URL } from "../config/settings";
import { fetchMemberDues } from "../redux/slices/membershipManagementSlice";


const DuesPaymentDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [feePaymentResponse, setFeePaymentResponse] = useState(null);
  const myDuesDetailsData = useSelector(
    (state) => state?.myDues?.myDuesDetails
  );

  const formatNGN = (value) => {
    if (value === null || value === undefined || value === "") return "";
    const cleaned = String(value).replace(/[^0-9.-]+/g, "");
    const num = Number(cleaned);
    if (Number.isNaN(num)) return String(value);
    return `NGN${num.toLocaleString()}`;
  };

  const feeNames = useMemo(() => {
    if (!myDuesDetailsData || !Array.isArray(myDuesDetailsData)) return "";
    return myDuesDetailsData.map((item) => `${item?.name} (${item?.year})`).join(", ");
  }, [myDuesDetailsData]);

  const totalAmount = useMemo(() => {
    if (!myDuesDetailsData || !Array.isArray(myDuesDetailsData)) return 0;
    return myDuesDetailsData
      .map((item) => parseInt(item?.amountOwed, 10) || 0)
      .reduce((acc, curr) => acc + curr, 0);
  }, [myDuesDetailsData]);

  const selectedDuesIds = useMemo(() => {
    if (!myDuesDetailsData || !Array.isArray(myDuesDetailsData)) return [];
    return myDuesDetailsData.map((item) => item?.id).filter(Boolean);
  }, [myDuesDetailsData]);

  console.log("selectedDuesIds", selectedDuesIds);

  const paymentDuesDetails = feePaymentResponse ? [
    { title: "Full Name:", description: feePaymentResponse?.fullName },
    { title: "Email:", description: feePaymentResponse?.email },
    { title: "Principal Amount:", description: formatNGN(feePaymentResponse?.principalAmount) },
    { title: "Technology Usage Fee:", description: formatNGN(feePaymentResponse?.techFee) },
    { title: "Total Amount:", description: formatNGN(feePaymentResponse?.totalAmount) },
    { title: "Description:", description: feePaymentResponse?.description },
  ] : [
    { title: "Payment Description:", description: feeNames },
    { title: "Transaction Amount:", description: formatNGN(totalAmount) },
    { title: "Technology Usage Fee:", description: "Dues" },
  ];

  useEffect(() => {
    dispatch(fetchMemberDues());
  }, [dispatch])

  const feePaymentId = useSelector(
    (state) => state?.individualApplicationApproval?.feepaymentId
  );

  const appFeePayment = useCallback(async () => {
    try {
      if (!selectedDuesIds || selectedDuesIds.length === 0) return;
      const payload = selectedDuesIds;

      const response = await httpRequest(
        `${BASE_URL}/v2/Dues/dues-payment`,
        "post",
        payload
      );
      if (response?.isSuccess) {
        setFeePaymentResponse(response?.value);
        const allIds = response?.value?.feePaymentIds || [];
        if (allIds.length > 0) {
          dispatch(setFeepaymentId(allIds));
        }
      }
    } catch (err) {
      console.error("Error fetching fee payment ID:", err);
    }
  }, [dispatch, selectedDuesIds]);

  useEffect(() => {
    if (selectedDuesIds && selectedDuesIds.length > 0) {
      appFeePayment();
    }
  }, [appFeePayment, selectedDuesIds]);

  const handleMakePayment = async () => {
    setLoading(true);
    setError("");
    try {
      const generatedIds =
        feePaymentResponse?.feePaymentIds || feePaymentResponse?.feePaymentIds?.length
          ? feePaymentResponse?.feePaymentIds
          : null;
      const fallbackIds = feePaymentId ? [feePaymentId] : selectedDuesIds;
      const payload = Array.isArray(generatedIds) && generatedIds.length > 0
        ? generatedIds
        : Array.isArray(fallbackIds) && fallbackIds.length > 0
          ? fallbackIds
          : [];

      if (!payload || payload.length === 0) {
        throw new Error("Payment ID(s) not available. Please try again.");
      }
      const response = await httpRequest(
        `${BASE_URL}/v2/Payment/paystack/initiate`,
        "post",
        payload
      );
      if (response?.isSuccess) {
        const payload = response?.value || response;
        dispatch(setFeePaymentDetail(payload));
        dispatch(
          setFormModal({
            status: true,
            title: "Payment Details",
            type: "regPaymentDetails",
            data: payload,
          })
        );
      } else {
        const errorMessage =
          response?.payload?.data?.error?.description ||
          "Failed to get fee payment";
        setError(errorMessage);
        dispatch(
          setloadTost({
            title: "Error",
            description: errorMessage,
            status: "warning",
            duration: 5000,
            isClosable: true,
            position: "top",
          })
        );
      }
    } catch (err) {
      setError("Failed to get fee payment, please check your request/network");
    } finally {
      setLoading(false);
    }
  };

  // const handleSubmitPayment = () => {
  //   if (selectedPaymentOption !== null) {
  //     dispatch(
  //       setFormModal({
  //         status: true,
  //         title: "Dues",
  //         type: "PaymentSuccessModal",
  //         data: "PaymentSuccessModal",
  //       })
  //     );
  //   }
  // };

  return (
    <Box py={"20px"} minH={"100vh"}>
      <Box>
        <Flex
          alignItems={"center"}
          gap={3}
          bgColor={"#3ACB72"}
          px={["20px", "40px", "40px"]}
          py={"20px"}
        >
          <Box
            bg={"#F9A36238"}
            rounded={"full"}
            p={1}
            onClick={() => navigate(-1)}
          >
            <BiLeftArrowAlt color="#121212" size={"20px"} />
          </Box>
          <Text
            color={"#222B45"}
            fontWeight={"700"}
            fontSize={"14px"}
            lineHeight={"16px"}
          >
            Payment Details
          </Text>
        </Flex>
        <Box bgColor={"#FFFFFF"} px={["20px", "40px", "40px"]} py={"30px"}>
          {paymentDuesDetails &&
            paymentDuesDetails?.map((item, index) => (
              <Flex key={index} alignItems={"center"} gap={5}>
                <Text
                  mb={5}
                  color={"#000000"}
                  fontWeight={"700"}
                  fontSize={"16px"}
                  lineHeight={"24.46px"}
                  opacity={"0.5"}
                  width={"30%"}
                >
                  {item?.title}
                </Text>
                <Text
                  mb={5}
                  color={"#000000"}
                  fontWeight={"700"}
                  fontSize={"16px"}
                  lineHeight={"24.46px"}
                  opacity={"0.5"}
                  width={"70%"}
                >
                  {item?.description}
                </Text>
              </Flex>
            ))}
        </Box>

        {/* <Button onClick={handleMakePayment}>Make Payment Now</Button> */}
        <Button
          mb={3}
          px={8}
          bgColor={"#3ACB72"}
          color={"#FFFFFF"}
          fontWeight={"500"}
          fontSize={"14px"}
          lineHeight={"16px"}
          borderRadius={"5px"}
          _hover={{ bgColor: "" }}
          _active={{ bgColor: "" }}
          onClick={handleMakePayment}
        >
          Make Payment Now
        </Button>

      </Box>
      {/* <Box mt={5}>
        <Flex
          alignItems={"center"}
          gap={3}
          bgColor={"#3ACB72"}
          px={["20px", "40px", "40px"]}
          py={"20px"}
        >
          <Text
            color={"#222B45"}
            fontWeight={"700"}
            fontSize={"14px"}
            lineHeight={"16px"}
          >
            Please Note
          </Text>
        </Flex>
        <Box bgColor={"#FFFFFF"} px={["20px", "40px", "40px"]} py={"30px"}>
          <Flex
            flexDirection={["column", "column", "column", "row"]}
            gap={["20px", "20px", "20px", "150px"]}
          >
            <Flex width={["100%", "100%", "100%", "30%"]}>
              <OrderedList
                fontSize={"13px"}
                fontWeight={"400"}
                lineHeight={"19.88px"}
                color={"#222B45"}
              >
                <ListItem mb={4}>
                  Please ensure your card is enabled for online payment by your
                  bank before proceeding
                </ListItem>
                <ListItem mb={4}>
                  A transaction may fail due to insufficient funds, wrong
                  credentials, card being blacklisted at issuer bank or network
                  failure. In the event of a network failure, kindly check with
                  your bank for any debits, before attempting again
                </ListItem>
                <ListItem mb={4}>
                  For Visa Card kindly use Remita Platform.
                </ListItem>
              </OrderedList>
            </Flex>
            <Flex
              flexDirection={"column"}
              width={["100%", "100%", "100%", "70%"]}
              gap={4}
            >
              <Text
                textAlign={"center"}
                color={"#222B45"}
                fontWeight={"400"}
                fontSize={"14px"}
                lineHeight={"21.41px"}
              >
                Use any of the options below to test the payment flow
              </Text>
              <RadioGroup
                value={selectedPaymentOption}
                onChange={handlePaymentOptionChange}
              >
                {paymentTypeData &&
                  paymentTypeData?.map((item, index) => (
                    <Flex
                      key={index}
                      justifyContent={"space-between"}
                      alignItems={"center"}
                      gap={5}
                      p={5}
                      w={"full"}
                      border={"1px solid #C4C4C4"}
                      borderRadius={"5px"}
                      mb={4}
                    >
                      <Flex alignItems={"center"} gap={5} width={"full"}>
                        <Radio value={item.title} colorScheme="green"></Radio>
                        <Text
                          color={"#222B45"}
                          fontWeight={"400"}
                          fontSize={"14px"}
                          lineHeight={"21.41px"}
                        >
                          {item?.title}
                        </Text>
                      </Flex>
                      <Image
                        src={item?.logo}
                        alt="payment logo"
                        width={["150px", "200px", "300px", "300px"]}
                        h={"40px"}
                      />
                    </Flex>
                  ))}
              </RadioGroup>
              <Button
                bgColor={"#3ACB72"}
                color={"#FFFFFF"}
                fontWeight={"700"}
                fontSize={"14px"}
                lineHeight={"21.41px"}
                borderRadius={"10px"}
                _hover={{ backgroundColor: "" }}
                _active={{ backgroundColor: "" }}
                onClick={handleSubmitPayment}
              >
                Pay NGN {totalAmount}
              </Button>
              <Text
                textAlign={"center"}
                color={"#222B45"}
                fontWeight={"400"}
                fontSize={"14px"}
                lineHeight={"21.41px"}
              >
                Use another card
              </Text>
            </Flex>
          </Flex>
        </Box>
      </Box> */}
    </Box>
  );
};

export default DuesPaymentDetails;
