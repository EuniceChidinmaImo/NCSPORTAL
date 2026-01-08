import React from "react";
import { Tab, TabList, TabPanel, Tabs, TabPanels } from "@chakra-ui/react";
import PersonalInformation from "./PersonalInformation";
import EmploymentInformation from "./EmploymentInformation";
// import EducationInformation from "./EducationInformation";
// import QualificationsInformation from './QualificationsInformation';
import DocumentsUpload from "./DocumentsUpload";
import MarriageRefereeInfo from "./MarriageRefereeInfo";
import { useSelector } from "react-redux";
import EducationInformation from "./EducationInformation";

const IndividualDetails = () => {
  const fetchedIndividualDetails = useSelector(
    (state) => state.modal.formModal?.data
  );
  const individualDetails = { ...fetchedIndividualDetails };
  return (
    <>
      <Tabs variant="unstyled" pt={5}>
        <TabList
          gap={"20px"}
          pb={4}
          sx={{
            overflowX: "auto",
            scrollbarWidth: "thin",
            msOverflowStyle: "auto",
            "-ms-overflow-style": "auto",
            "&::-webkit-scrollbar": {
              display: "block",
              height: "6px",
              background: "#E9E9E9"
            },
          }}
          overflowX={"auto"}
        >
          <Tab
            _selected={{ color: "#FFFFFF", bg: "#23A455CC" }}
            lineHeight={"16.41px"}
            whiteSpace="nowrap"
            p={"15px"}
            bg={"#E9E9E9"}
            w={["100%", "40%", "40%", "40%"]}
            borderRadius={'4px'}
            letterSpacing={'-0.25px'}
            color={'#54595F'}
          >
            Personal Information
          </Tab>
          <Tab
            _selected={{ color: "#FFFFFF", bg: "#23A455CC" }}
            lineHeight={"16.41px"}
            whiteSpace="nowrap"
            p={"15px"}
            bg={"#E9E9E9"}
            w={["100%", "40%", "40%", "40%"]}
            borderRadius={'4px'}
            letterSpacing={'-0.25px'}
            color={'#54595F'}
          >
            Employment Information
          </Tab>
          <Tab
            _selected={{ color: "#FFFFFF", bg: "#23A455CC" }}
            lineHeight={"16.41px"}
            whiteSpace="nowrap"
            p={"15px"}
            bg={"#E9E9E9"}
            w={["100%", "40%", "40%", "40%"]}
            borderRadius={'4px'}
            letterSpacing={'-0.25px'}
            color={'#54595F'}
          >
            Education Information
          </Tab>
          <Tab
            _selected={{ color: "#FFFFFF", bg: "#23A455CC" }}
            lineHeight={"16.41px"}
            whiteSpace="nowrap"
            p={"15px"}
            bg={"#E9E9E9"}
            w={["100%", "40%", "40%", "40%"]}
            borderRadius={'4px'}
            letterSpacing={'-0.25px'}
            color={'#54595F'}
          >
            Marriage/Referee Info
          </Tab>
          <Tab
            _selected={{ color: "#FFFFFF", bg: "#23A455CC" }}
            lineHeight={"16.41px"}
            whiteSpace="nowrap"
            p={"15px"}
            bg={"#E9E9E9"}
            w={["100%", "40%", "40%", "40%"]}
            borderRadius={'4px'}
            letterSpacing={'-0.25px'}
            color={'#54595F'}
          >
            Documents Upload
          </Tab>
        </TabList>
        <TabPanels bg={"#FFFFFF"}>
          <TabPanel>
            <PersonalInformation individualDetails={individualDetails} />
          </TabPanel>
          <TabPanel>
            <EmploymentInformation individualDetails={individualDetails} />
          </TabPanel>
          <TabPanel>
            <EducationInformation individualDetails={individualDetails} />
          </TabPanel>
          {/* <TabPanel>
                <QualificationsInformation individualDetails={individualDetails} />
            </TabPanel> */}
          <TabPanel>
            <MarriageRefereeInfo individualDetails={individualDetails} />
          </TabPanel>
          <TabPanel>
            <DocumentsUpload individualDetails={individualDetails} />
          </TabPanel>
        </TabPanels>
      </Tabs >
    </>
  );
};

export default IndividualDetails;
