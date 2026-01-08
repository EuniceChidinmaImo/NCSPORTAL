import React from "react";
import {
  Box,
  Flex,
  // Text,
} from "@chakra-ui/react";
import DetailsCard from "../components/DetailsCard";
import DashboardBarChart from "../components/DashboardBarChart";
import { HiUserGroup } from "react-icons/hi2";
import { PiSquaresFourBold } from "react-icons/pi";
import UpcomingExams from "../components/UpcomingExams";
import { upcomingExams } from "../data/mock";
import { barChartData } from "../data/mock";

const TrainingPrgmOfficerDashboard = () => {
  const details = [
    {
      name: "Total Student",
      number: "250",
      bgcolor: "#EFC3CD87",
      icon: <HiUserGroup size={"1.5rem"} color="#D11A2A" />,
    },
    {
      name: "Total Corporate",
      number: "90",
      bgcolor: "#758EFE40",
      icon: <PiSquaresFourBold size={"1.5rem"} color="#3064FC" />,
    },
    {
      name: "Total Individual",
      number: "20",
      bgcolor: "#CD73D142",
      icon: <HiUserGroup size={"1.5rem"} color="#6C1270" />,
    },
    // {
    //   name: "Total Fellows",
    //   number: "20",
    //   bgcolor: "#FFC34F5C",
    //   icon: <PiSquaresFourBold size={"1.5rem"} color="#000000" />,
    // },
  ];
  return (
    <Flex
      flexDirection={"column"}
      gap={"20px"}
      py={"30px"}
      minH={"100vh"}
      px={3}
    >
      {/* <Flex flexDirection={['column', 'column', 'row']} gap={'20px'} borderBottom={'1px solid #B4B1B1'} pb={2} mb={5}>
            <Text fontSize={'18px'} fontWeight={'500'} fontFamily={'Roboto'} color={'brand.primary'}>WELCOME ADMIN</Text>
        </Flex> */}
      <Flex
        flexDirection={["column", "column", "column", "row"]}
        justifyContent={["center", "center", "space-between"]}
        alignItems={"center"}
        gap={"20px"}
      >
        <Box w={["100%", "100%", "100%", "67%", "70%"]}>
          <DetailsCard details={details} />
        </Box>
        <Box width={["100%", "100%", "100%", "30%", "30%"]}>
          <UpcomingExams
            upcomingEvents={upcomingExams}
            title={"Upcoming Events"}
          />
        </Box>
      </Flex>
      <DashboardBarChart barChartData={barChartData} />
    </Flex>
  );
};

export default TrainingPrgmOfficerDashboard;
