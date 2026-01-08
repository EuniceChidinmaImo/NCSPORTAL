import React, { useState, useEffect } from "react";
import {
  Box,
  Flex,
  FormControl,
  FormLabel,
  Input,
  Button,
  VStack,
  Icon,
  Text,
} from "@chakra-ui/react";
import { Formik, Form } from "formik";
import { useDispatch } from "react-redux";
import { FiUpload } from "react-icons/fi";
// import * as yup from "yup";
// import { setQualificationInfo } from "../redux/slices/studentRegistrationSlice";
// import { fetchEntryQualificationType } from "../redux/slices/entryQualificationTypeSlice";

const documentFields = [
  {
    name: "Upload Passport",
    label: "Upload Passport",
    description: "*Only JPEG format & size must not be more than 100KB",
  },
  {
    name: "Nysc",
    label: "NYSC (Discharged/Exempted) / Professional Certificate",
    description: "*Only JPEG format & size must not be more than 100KB",
  },
  {
    name: "Evidence of Change of Name",
    label: "Evidence of Change of Name",
    description: "*Only JPEG format & size must not be more than 100KB",
  },
  {
    name: "CurriculumVitae",
    label: "Curriculum Vitae",
    description: "* Only PDF is accepted & size must not be more than 200KB",
  },
];

// const validationSchema = yup.object().shape(
//   documentFields.reduce((acc, field) => {
//     acc[field.name] = yup
//       .mixed()
//       .required(`${field.label} is required`)
//       .test("fileType", "Unsupported file format", (value) => {
//         if (!value) return false;
//         const validFormats = ["image/jpeg", "image/png", "application/pdf", "application/msword"];
//         return validFormats.includes(value.type);
//       })
//       .test("fileSize", "File too large", (value) => {
//         if (!value) return false;
//         return value.size <= 500000; // 500KB limit
//       });
//     return acc;
//   }, {})
// );

const IndividualDocUploadForm = ({ handlePrevious, handleNext }) => {
  const dispatch = useDispatch();
  const [fileNames, setFileNames] = useState({});

  // useEffect(() => {
  //   dispatch(fetchEntryQualificationType());
  // }, [dispatch]);

  const handleFileChange = (event, setFieldValue, fieldName) => {
    const file = event.target.files[0];
    setFieldValue(fieldName, file);
    setFileNames((prev) => ({ ...prev, [fieldName]: file ? file.name : "" }));
  };

  return (
    <Formik
      initialValues={documentFields.reduce(
        (acc, field) => ({ ...acc, [field.name]: null }),
        {}
      )}
      //   validationSchema={validationSchema}
      // onSubmit={(values) => {
      //   dispatch(setQualificationInfo(values));
      //   handleNext(values);
      // }}
    >
      {({ setFieldValue, errors, touched }) => (
        <Form>
          <Box p={5} w="100%" maxW="600px" mx="auto">
            <VStack spacing={8} align="stretch">
              {documentFields.map((doc, index) => (
                <FormControl
                  key={index}
                  isInvalid={errors[doc.name] && touched[doc.name]}
                >
                  <FormLabel fontWeight="bold">{doc.label}</FormLabel>
                  <Button
                    as="label"
                    htmlFor={doc.name}
                    cursor="pointer"
                    leftIcon={<Icon as={FiUpload} />}
                    colorScheme="green"
                    variant="solid"
                    w="100%"
                  >
                    Choose File
                  </Button>
                  <Input
                    id={doc.name}
                    type="file"
                    display="none"
                    onChange={(event) =>
                      handleFileChange(event, setFieldValue, doc.name)
                    }
                  />
                  <Text fontSize="sm" color="gray.500" mt={1}>
                    {fileNames[doc.name] || doc.description}
                  </Text>
                  <Text color="red.500" fontSize="sm">
                    {errors[doc.name]}
                  </Text>
                </FormControl>
              ))}
            </VStack>

            <Flex
              px={["30px", "40px", "40px", "50px"]}
              flexDirection={["column", "row"]}
              gap={["20px", "50px"]}
              alignItems="center"
              mt="50px"
              mb={10}
            >
              <Button
                bg="#A6A6A6"
                color="#FFFFFF"
                w="200px"
                onClick={handlePrevious}
                _hover={{ bg: "#888" }}
              >
                Back
              </Button>
              <Button
                bg="#23A455CC"
                color="#FFFFFF"
                w="200px"
                type="submit"
                _hover={{ bg: "#1B7C3C" }}
              >
                Next
              </Button>
            </Flex>
          </Box>
        </Form>
      )}
    </Formik>
  );
};

export default IndividualDocUploadForm;
