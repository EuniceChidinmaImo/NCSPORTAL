import React from "react";
import { Box, Flex, Image, Text } from "@chakra-ui/react";
// import { format } from 'date-fns';
import ApproveDecline from "./ApproveDecline";
import { File_URL } from "../config/settings";

const PersonalInformation = ({ individualDetails }) => {
  // Support both nested structure (personalInformation) and flat structure (for membership upgrades)
  const personalInfo = individualDetails?.personalInformation || individualDetails;

  const tagData = [
    {
      title: "Fullname:",
      discription:
        (personalInfo?.firstName
          ? personalInfo.firstName +
          " " +
          personalInfo.lastName +
          " " +
          (personalInfo?.otherName || "")
          : personalInfo?.fullName) || "",
    },
    {
      title: "Date of Birth:",
      discription: personalInfo?.dateOfBirth,
    },
    {
      title: "Gender:",
      discription: personalInfo?.gender,
    },
    {
      title: "Telephone:",
      discription: personalInfo?.phoneNumber,
    },
    {
      title: "Address:",
      discription: personalInfo?.homeAddress,
    },
    {
      title: "Country:",
      discription: personalInfo?.country,
    },
    {
      title: "Postcode:",
      discription: personalInfo?.postCode,
    },
    {
      title: "State of Origin:",
      discription: personalInfo?.stateOfOrigin,
    },
  ];

  return (
    <Box>
      <Flex justifyContent={"flex-start"} alignItems={"center"} my={6}>
        <Image
          src={`${File_URL}${personalInfo?.passport}`}
          alt="Profile Pics"
          rounded={"full"}
          width={"183px"}
          height={"183px"}
          overflow={"hidden"}
          objectFit={"cover"}
          border={"5px solid #23A455CC"}
          objectPosition={"center"}
        />
      </Flex>
      <Box h={"250px"} overflow={"scroll"}>
        {tagData?.map((data, index) => (
          <Flex
            px={[1, null, null]}
            my={5}
            fontSize={"18px"}
            fontWeight={"500"}
            fontFamily={"roboto"}
            justifyContent={"flex-start"}
            alignItems={"center"}
            mb={4}
            key={index}
            gap={[6, 3, 3]}
          >
            <Text
              width={"35%"}
              color={"#121212"}
              fontWeight={"400"}
              lineHeight={"18.9px"}
            >
              {data.title}
            </Text>
            <Text width={"65%"} color={"#7A7A7A"} lineHeight={"21.09px"}>
              {data.discription}
            </Text>
          </Flex>
        ))}

        {!individualDetails?.memberCategory && (
          <ApproveDecline individualDetails={individualDetails} />
        )}
      </Box>
    </Box>
  );
};

export default PersonalInformation;
