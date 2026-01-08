// import React from "react";
// import { Box, Flex, Text } from "@chakra-ui/react";
// import { HiDocumentText } from "react-icons/hi";
// import ApproveDecline from "./ApproveDecline";
// import { File_URL } from "../config/settings";
// import { Link } from "react-router-dom";

// const DocumentsUpload = ({ individualDetails }) => {
//   const certificates = individualDetails?.educationHistoryInformation?.[0]?.educationCertificate;
//   // const certificates =
//   //   individualDetails?.educationHistoryInformation?.map(
//   //     item => item.educationCertificate
//   //   ) ?? [];

//   console.log(certificates);

//   const tagData2 = [
//     {
//       title: "Degree Certificate:",
//       discription: "View File",
//       // data: individualDetails?.educationHistoryInformation[0]?.educationCertificate,
//       data: certificates,
//     },
//     {
//       title: "Marriage Certificate:",
//       discription: "View Photo",
//       data: individualDetails?.marriageInformation?.marriageCertificate,
//     },
//     {
//       title: "Resume:",
//       discription: "View File",
//       data: individualDetails?.employmentInformation?.cv,
//     },
//   ];


//   return (
//     <>
//       <Box h={"60vh"} overflow={"scroll"}>
//         {tagData2?.map((data, index) => (
//           <Flex
//             px={[1, null, null]}
//             my={5}
//             fontSize={"18px"}
//             fontWeight={"500"}
//             fontFamily={"roboto"}
//             justifyContent={"flex-start"}
//             alignItems={"center"}
//             mb={4}
//             key={index}
//             gap={[6, 3, 3]}
//           >
//             <Text
//               width={"35%"}
//               color={"#121212"}
//               fontWeight={"400"}
//               lineHeight={"18.9px"}
//             >
//               {data?.title}
//             </Text>
//             <Flex width={"65%"} gap={2}>
//               {data?.data ? (
//                 <Link
//                   to={`${File_URL}${data?.data}`}
//                   target="_blank"
//                   style={{ color: "#D11A2A", textDecoration: "none" }}
//                 >
//                   <Text
//                     color={"#D11A2A"}
//                     opacity={"0.5"}
//                     lineHeight={"21.09px"}
//                     textDecoration={"underline"}
//                     cursor={"pointer"}
//                   >
//                     {data?.discription}{" "}
//                   </Text>
//                 </Link>
//               ) : (
//                 <Text
//                   color={"#D11A2A"}
//                   opacity={"0.5"}
//                   lineHeight={"21.09px"}
//                   textDecoration={"underline"}
//                   cursor={"pointer"}
//                 >
//                   {data?.discription}{" "}
//                 </Text>
//               )}
//               <HiDocumentText style={{ color: "#D11A2A" }} />
//             </Flex>
//           </Flex>
//         ))}
//         {!individualDetails?.memberCategory && (
//           <ApproveDecline individualDetails={individualDetails} />
//         )}
//       </Box>
//     </>
//   );
// };

// export default DocumentsUpload;



import React from "react";
import { Box, Flex, Text } from "@chakra-ui/react";
import { HiDocumentText } from "react-icons/hi";
import ApproveDecline from "./ApproveDecline";
import { File_URL } from "../config/settings";
import { Link } from "react-router-dom";

const DocumentsUpload = ({ individualDetails }) => {
  const certificates =
    individualDetails?.educationHistoryInformation?.map(
      item => item.educationCertificate
    ) ?? [];

  console.log(certificates);

  const tagData2 = [
    {
      title: "Degree Certificate:",
      discription: "View File",
      data: certificates[0],
    },
    {
      title: "Marriage Certificate:",
      discription: "View Photo",
      data: individualDetails?.marriageInformation?.marriageCertificate,
    },
    {
      title: "Resume:",
      discription: "View File",
      data: individualDetails?.employmentInformation?.cv,
    },
  ];

  return (
    <>
      <Box h={"60vh"} overflow={"scroll"}>
        {tagData2?.map((data, index) => (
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
              {data?.title}
            </Text>
            <Flex width={"65%"} gap={2}>
              {data?.data ? (
                <Link
                  to={`${File_URL}${data?.data}`}
                  target="_blank"
                  style={{ color: "#D11A2A", textDecoration: "none" }}
                >
                  <Text
                    color={"#D11A2A"}
                    opacity={"0.5"}
                    lineHeight={"21.09px"}
                    textDecoration={"underline"}
                    cursor={"pointer"}
                  >
                    {data?.discription}
                  </Text>
                </Link>
              ) : (
                <Text
                  color={"#D11A2A"}
                  opacity={"0.5"}
                  lineHeight={"21.09px"}
                  cursor={"default"}
                  style={{ pointerEvents: "none" }}
                >
                  {data?.discription}
                </Text>
              )}
              <HiDocumentText style={{ color: "#D11A2A" }} />
            </Flex>
          </Flex>
        ))}
        {!individualDetails?.memberCategory && (
          <ApproveDecline individualDetails={individualDetails} />
        )}
      </Box>
    </>
  );
};

export default DocumentsUpload;