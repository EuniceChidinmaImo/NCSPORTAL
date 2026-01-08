import React, { useEffect } from "react";
import { Box, Button, Flex, Image, Text } from "@chakra-ui/react";
import heroImg from "../Assets/Images/student-hero-img.svg";
import CustomTable from "../components/CustomTable";
import { upcomingStudentEvent } from "../data/mock";
import UpcomingExams from "../components/UpcomingExams";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchMemberDues, setUpdateMemberDuesPagination, setUpdateMemberDuesPageSize } from "../redux/slices/membershipManagementSlice";

const IndividualDashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleMakePayment = (item) => {
    // console.log("item", item);
    navigate("/mydues/paymentdetails");
  };

  const handlePagination = (page) => {
    dispatch(setUpdateMemberDuesPagination(page));
    dispatch(fetchMemberDues());
  };

  const handlePageSize = (size) => {
    dispatch(setUpdateMemberDuesPageSize(size));
    dispatch(fetchMemberDues());
  };

  useEffect(() => {
    dispatch(fetchMemberDues());
  }, [dispatch]);

  const formatNGN = (value) => {
    if (value === null || value === undefined || value === "") return "";
    const cleaned = String(value).replace(/[^0-9.-]+/g, "");
    const num = Number(cleaned);
    if (Number.isNaN(num)) return String(value);
    return `NGN${num.toLocaleString()}`;
  };

  const member = useSelector((state) => state.auth?.memberProfile);
  const duesData = useSelector((state) => state?.membershipManagement);

  const tableProps = {
    // data: duesData?.memberDues?.dues,
    data: duesData?.memberDues || [],
    title: {
      feeName: "Fee Name",
      year: "Fee Year",
      amountOwed: " Amount Owed",
    },
    dataKeys: ["feeName", "year", "amountOwed"],
    sn: true,
    handlePagination,
    handlePageSize,
    itemsPerPage: duesData?.memberDues?.currentPageRecord,
    totalRecord: duesData?.memberDues?.totalRecord,
    pageNumber: duesData?.memberDuesParams?.page,
    pageCount: Math.ceil((duesData?.memberDues?.totalRecord || 0) / (duesData?.memberDuesParams?.pageSize || 10)),
    nextPage: duesData?.memberDues?.nextPage,
    previousPage: duesData?.memberDues?.previousPage,
    pageSize: duesData?.memberDuesParams?.pageSize,
    transformRow: (item) => ({
      feeName: <Box style={{ cursor: "pointer" }}>{item?.name}</Box>,
      year: <Box style={{ cursor: "pointer" }}>{item?.year}</Box>,
      amountOwed: <Box style={{ cursor: "pointer" }}>{formatNGN(item?.amountOwed)}</Box>,
    }),
  };
  return (
    <Flex
      flexDirection={"column"}
      gap={"20px"}
      py={"30px"}
      minH={"100vh"}
      px={3}
    >
      <Box borderRadius={"20px"} bgGradient="linear(to-r, #61CE70, #D8F5E3)">
        <Flex
          px={10}
          py={6}
          flexDirection={["column", "row", "row"]}
          justifyContent={["center", "space-between", "space-between"]}
          alignItems={"center"}
          gap={"20px"}
        >
          <Flex
            flexDirection={"column"}
            fontFamily={"inter"}
            gap={3}
            color={"#FFFFFF"}
            letterSpacing={"-0.15px"}
          >
            <Text fontWeight={"700"} fontSize={"20px"} lineHeight={"24.2px"}>
              Welcome {member?.fullName} (
              {member?.membershipId})
            </Text>
            <Text fontWeight={"700"} fontSize={"18px"} lineHeight={"21.78px"}>
              Current Grade: {member?.memberCategory}
            </Text>
            <Text
              mt={4}
              fontWeight={"500"}
              fontSize={"14px"}
              lineHeight={"16.94px"}
            ></Text>
            {/* <Button
              mt={3}
              borderRadius={"12px"}
              bgColor={"#DCFCE7"}
              color={"#121212"}
              fontWeight={"700"}
              fontSize={"14px"}
              lineHeight={"21.41px"}
              _hover={{ bgColor: "" }}
              _active={{ bgColor: "" }}
              onClick={(item) => handleMakePayment(item)}
            >
              Make Payments Now!
            </Button>*/}
          </Flex>
          <Image
            src={heroImg}
            alt="Individual Hero Image"
            h={"230px"}
            w={"250px"}
          />
        </Flex>
      </Box>
      <Flex
        flexDirection={["column", "row", "row"]}
        alignItems={"center"}
        gap={"20px"}
        my={3}
      >
        <Flex
          flexDirection={"column"}
          w={["100%", "70%", "70%"]}
          bg={"#FFFFFF"}
          borderRadius={"20px"}
          p={5}
          gap={4}
          h={"400px"}
          sx={{
            overflowY: "scroll",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            "-ms-overflow-style": "none",
            "&::-webkit-scrollbar": {
              display: "none",
            },
          }}
          overflowY={"auto"}
        >
          <Text
            fontWeight={"700"}
            fontSize={"14px"}
            lineHeight={"20px"}
            color={"#18203A"}
          >
            {" "}
            Outstanding Payments
          </Text>
          <CustomTable {...tableProps} />
        </Flex>
        {/* <Flex w={["100%", "30%", "30%"]}>
          <UpcomingExams
            showAdmin={false}
            upcomingEvents={upcomingStudentEvent}
          />
        </Flex> */}
      </Flex>
    </Flex>
  );
};

export default IndividualDashboard;
