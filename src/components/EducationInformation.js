import React from "react";
import { Box, Flex, Text, Divider } from "@chakra-ui/react";
import ApproveDecline from "./ApproveDecline";

const EducationInformation = ({ individualDetails }) => {
    const education = individualDetails?.educationHistoryInformation || [];

    return (
        <>
            <Box h={"60vh"} overflow={{ base: "auto", md: "auto" }} px={1}>
                {education && education.length > 0 ? (
                    education.map((edu, idx) => (
                        <Box key={edu?.id || idx} mb={6}>
                            <Flex mb={2} alignItems="center" gap={4}>
                                <Text width={"30%"} color="#121212" fontWeight={"600"}>
                                    School
                                </Text>
                                <Text width={"70%"} color="#7A7A7A">
                                    {edu?.school || "-"}
                                </Text>
                            </Flex>

                            <Flex mb={2} alignItems="center" gap={4}>
                                <Text width={"30%"} color="#121212" fontWeight={"600"}>
                                    Course of Study
                                </Text>
                                <Text width={"70%"} color="#7A7A7A">
                                    {edu?.courseOfStudy || "-"}
                                </Text>
                            </Flex>

                            <Flex mb={2} alignItems="center" gap={4}>
                                <Text width={"30%"} color="#121212" fontWeight={"600"}>
                                    Qualification
                                </Text>
                                <Text width={"70%"} color="#7A7A7A">
                                    {edu?.qualification || "-"}
                                </Text>
                            </Flex>

                            <Flex mb={2} alignItems="center" gap={4}>
                                <Text width={"30%"} color="#121212" fontWeight={"600"}>
                                    Year Of Graduation
                                </Text>
                                <Text width={"70%"} color="#7A7A7A">
                                    {edu?.yearOfGraduation || "-"}
                                </Text>
                            </Flex>

                            {idx !== education.length - 1 && <Divider my={4} />}
                        </Box>
                    ))
                ) : (
                    <Text color="#7A7A7A">No education history found.</Text>
                )}

                {!individualDetails?.memberCategory && (
                    <ApproveDecline individualDetails={individualDetails} />
                )}
            </Box>
        </>
    );
};

export default EducationInformation;
