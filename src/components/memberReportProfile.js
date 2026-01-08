import React, { useEffect, useState, useRef } from "react";
import { Form, Formik } from "formik";
import {
  Alert,
  AlertIcon,
  AlertTitle,
  Box,
  Flex,
  Text,
  Avatar,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Input,
  Select,
  Button,
  Divider,
  useToast,
} from "@chakra-ui/react";
import { useDispatch, useSelector } from "react-redux";
import { BiLeftArrowAlt } from "react-icons/bi";
import { useNavigate, useSearchParams } from "react-router-dom";
import { File_URL, BASE_URL } from "../config/settings";
import {
  fetchBioData,
  updateBioData,
} from "../redux/slices/membershipManagementSlice";
import { setloadTost } from "../redux/slices/toastSlice";
import { GetCountries, GetState } from "react-country-state-city";
import "react-country-state-city/dist/react-country-state-city.css";
import httpRequest from "../utils/httpRequest";

const MemberReportProfile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const toast = useToast();
  const [searchParams] = useSearchParams();
  const membershipNo = searchParams.get("membershipNo");
  const bioDataDetail = useSelector(
    (state) => state?.membershipManagement?.bioDataDetail
  );
  console.log("BioData Detail:", bioDataDetail);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const errorsArray = Array.isArray(error) ? error : [error];
  const memberDetails = useSelector((state) => state?.report2?.memberDetails);

  const [countriesList, setCountriesList] = useState([]);
  const [statesList, setStatesList] = useState([]);
  const [selectedCountryId, setSelectedCountryId] = useState(null);
  const [selectedCountryName, setSelectedCountryName] = useState("");
  const [selectedStateName, setSelectedStateName] = useState("");

  const [chapters, setChapters] = useState([]);
  const [interestAreas, setInterestAreas] = useState([]);
  const [interestGroups, setInterestGroups] = useState([]);
  const [profilePicture, setProfilePicture] = useState(null);
  const [profilePicturePreview, setProfilePicturePreview] = useState("");

  const previousBioDataIdRef = useRef(null);
  const [shouldReinitialize, setShouldReinitialize] = useState(true);

  useEffect(() => {
    if (bioDataDetail?.id && previousBioDataIdRef.current !== bioDataDetail.id) {
      previousBioDataIdRef.current = bioDataDetail.id;
      setShouldReinitialize(true);
    } else if (bioDataDetail?.id === previousBioDataIdRef.current && previousBioDataIdRef.current !== null) {
      setShouldReinitialize(false);
    }
  }, [bioDataDetail?.id]);

  useEffect(() => {
    const actualMembershipNo = membershipNo || bioDataDetail?.membershipNumber;

    if (actualMembershipNo) {
      const payload = {
        memberNumber: actualMembershipNo,
        memberCategory: bioDataDetail?.membershipCategory,
      };
      console.log("Fetching member bio for:", payload);
      dispatch(fetchBioData(payload));
    } else {
      console.warn("No membership number available to fetch member details");
    }
  }, [dispatch, membershipNo, bioDataDetail?.membershipNumber]);

  useEffect(() => {
    const fetchCountriesList = async () => {
      try {
        const countries = await GetCountries();
        setCountriesList(countries);
        console.log("Countries fetched:", countries);
      } catch (error) {
        console.error("Failed to fetch countries:", error);
        toast({
          title: "Error",
          description: "Failed to load countries list",
          status: "error",
          duration: 3000,
          isClosable: true,
          position: "top",
        });
      }
    };

    fetchCountriesList();
  }, [toast]);

  useEffect(() => {
    const fetchStatesList = async () => {
      if (selectedCountryId) {
        try {
          const states = await GetState(selectedCountryId);
          setStatesList(states);
          console.log("States fetched:", states);
        } catch (error) {
          console.error("Failed to fetch states:", error);
          setStatesList([]);
        }
      }
    };

    fetchStatesList();
  }, [selectedCountryId]);

  useEffect(() => {
    const fetchLists = async () => {
      try {
        const ch = await httpRequest(`${BASE_URL}/v2/Chapter/chapters?page=1&pageSize=100`, 'get');
        setChapters(ch?.data || ch?.chapters || ch?.data?.data || []);
      } catch (e) {
        console.warn('Failed to fetch chapters', e);
      }

      try {
        const ia = await httpRequest(`${BASE_URL}/v2/InterestArea/interest-areas?page=1&pageSize=100`, 'get');
        console.log('Interest Areas fetched:', ia);
        setInterestAreas(ia?.data || ia?.interestAreas || ia?.data?.data || []);
      } catch (e) {
        console.warn('Failed to fetch interest areas', e);
      }

      try {
        const ig = await httpRequest(`${BASE_URL}/v2/InterestGroup/interest-Groups?page=1&pageSize=100`, 'get');
        console.log('Interest Groups fetched:', ig);
        setInterestGroups(ig?.data || ig?.interestGroups || ig?.data?.data || []);
      } catch (e) {
        console.warn('Failed to fetch interest groups', e);
      }
    };

    fetchLists();
  }, []);

  useEffect(() => {
    if (bioDataDetail?.country && countriesList.length > 0) {
      try {
        const foundCountry = countriesList.find(
          (c) => c.name.toLowerCase() === bioDataDetail.country.toLowerCase()
        );

        if (foundCountry) {
          setSelectedCountryId(foundCountry.id);
          setSelectedCountryName(foundCountry.name);
          console.log("Found country:", foundCountry);

          if (bioDataDetail?.stateOfOrigin) {
            setSelectedStateName(bioDataDetail.stateOfOrigin);
          }
        }
      } catch (e) {
        console.error("Country mapping failed", e);
        setSelectedCountryName(bioDataDetail.country);
        setSelectedStateName(bioDataDetail.stateOfOrigin);
      }
    } else if (bioDataDetail?.country) {
      setSelectedCountryName(bioDataDetail.country);
      setSelectedStateName(bioDataDetail.stateOfOrigin);
    }

    if (bioDataDetail?.profilePicture || bioDataDetail?.passport) {
      const imagePath = bioDataDetail?.profilePicture || bioDataDetail?.passport;
      const imageUrl = `${File_URL}${imagePath.replace(/\\/g, "/")}`;
      setProfilePicturePreview(`${imageUrl}?t=${Date.now()}`);
    }
  }, [bioDataDetail, countriesList]);

  const initialValues = {
    title: bioDataDetail?.title || "",
    firstName: bioDataDetail?.firstName || bioDataDetail?.fullName?.split(" ")[0] || "",
    lastName: bioDataDetail?.lastName || bioDataDetail?.fullName?.split(" ").pop() || "",
    otherName: bioDataDetail?.otherName || "",
    fullName: bioDataDetail?.fullName || memberDetails?.fullName || "",
    membershipNo: bioDataDetail?.membershipNumber || memberDetails?.membershipNumber || "",
    email: bioDataDetail?.email || memberDetails?.email || "",
    phoneNumber: bioDataDetail?.phoneNumber || memberDetails?.phoneNumber || "",
    gender: bioDataDetail?.gender || memberDetails?.gender || "",
    qualification: bioDataDetail?.qualification || memberDetails?.qualification || "",
    grade: bioDataDetail?.membershipCategory || memberDetails?.grade || "",
    memberCategory: bioDataDetail?.membershipCategory || "",
    age: bioDataDetail?.age || memberDetails?.age || "0",
    address: bioDataDetail?.address || memberDetails?.address || "",
    homeAddress: bioDataDetail?.homeAddress || memberDetails?.homeAddress || "",
    postCode: bioDataDetail?.postCode || memberDetails?.postCode || "",
    dob: bioDataDetail?.dateOfBirth || bioDataDetail?.dob || memberDetails?.dob || "",
    dateOfBirth: bioDataDetail?.dateOfBirth ? new Date(bioDataDetail.dateOfBirth).toISOString().slice(0, 10) : "",
    maritalStatus: bioDataDetail?.maritalStatus || "",
    country: "",
    stateOfOrigin: "",
    chapterId: bioDataDetail?.chapterId || bioDataDetail?.chapter?.id || "",
    interestAreaId: bioDataDetail?.interestAreaId || bioDataDetail?.interestArea?.id || "",
    interestGroupId: bioDataDetail?.interestGroupId || bioDataDetail?.interestGroup?.id || "",
  };

  const handleProfilePictureChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePicture(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePicturePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCountryChange = (e, setFieldValue) => {
    const countryId = parseInt(e.target.value);
    const country = countriesList.find((c) => c.id === countryId);

    setSelectedCountryId(countryId);
    setSelectedCountryName(country?.name || "");
    setSelectedStateName("");
    setFieldValue('country', countryId);
    setFieldValue('stateOfOrigin', "");
  };

  const handleStateChange = (e, setFieldValue) => {
    const stateName = e.target.value;
    setSelectedStateName(stateName);
    setFieldValue('stateOfOrigin', stateName);
  };

  const normalizeValue = (value) => {
    if (value === undefined || value === null || value === "") {
      return null;
    }
    const trimmed = String(value).trim();
    return trimmed === "" ? null : trimmed;
  };


  const normalizeDate = (dateValue) => {
    if (!dateValue) return null;
    try {
      const date = new Date(dateValue);
      if (isNaN(date.getTime())) return null;
      return date.toISOString().slice(0, 10);
    } catch (e) {
      console.error("Date normalization failed:", e);
      return null;
    }
  };

  const handleSubmit = async (values) => {
    const normalizedDOB = normalizeDate(values?.dateOfBirth);

    const payload = {
      title: normalizeValue(values?.title),
      firstName: normalizeValue(values?.firstName),
      lastName: normalizeValue(values?.lastName),
      otherName: normalizeValue(values?.otherName),
      gender: normalizeValue(values?.gender),
      maritalStatus: normalizeValue(values?.maritalStatus),
      phoneNumber: normalizeValue(values?.phoneNumber),
      email: normalizeValue(values?.email),
      homeAddress: normalizeValue(values?.homeAddress),
      country: normalizeValue(selectedCountryName || values?.country),
      stateOfOrigin: normalizeValue(selectedStateName || values?.stateOfOrigin),
      postalCode: normalizeValue(values?.postCode),
      dateOfBirth: normalizedDOB,
      membershipCategory: normalizeValue(values?.memberCategory || values?.grade),
      chapterId: normalizeValue(values?.chapterId),
      interestAreaId: normalizeValue(values?.interestAreaId),
      interestGroupId: normalizeValue(values?.interestGroupId),
    };

    console.log("Payload being sent to backend:", payload);

    if (profilePicture && profilePicture instanceof File) {
      const formDataMultipart = new FormData();
      formDataMultipart.append('command', JSON.stringify(payload));
      formDataMultipart.append('ProfilePicture', profilePicture);
      return handleUpdateBioData(formDataMultipart);
    }

    return handleUpdateBioData(payload);
  };

  const handleUpdateBioData = async (formData) => {
    setLoading(true);
    setError("");

    try {
      const response = await dispatch(
        updateBioData({ memberId: bioDataDetail?.id, arg: formData })
      );
      if (response?.payload?.isSuccess === true) {
        setLoading(false);
        setProfilePicture(null);

        const membershipNumber = bioDataDetail?.membershipNumber || membershipNo;
        if (membershipNumber) {
          dispatch(
            fetchBioData({
              memberNumber: membershipNumber,
              memberCategory: bioDataDetail?.membershipCategory,
            })
          );
        }

        dispatch(
          setloadTost({
            title: "BioData Update",
            description: `${bioDataDetail?.fullName} Biodata updated successfully`,
            status: "success",
            duration: 5000,
            isClosable: true,
            position: "top",
          })
        );
      } else {
        setLoading(false);
        setError(
          response?.payload?.errors?.map((errors) => errors) ||
          response?.payload?.error?.description ||
          "Failed to update Biodata"
        );
      }
    } catch (error) {
      setLoading(false);
      setError(
        error?.payload?.message ||
        "Failed to update Biodata, please check your network"
      );
    }
  };

  const pendingDataSource = bioDataDetail?.isSuccess ? [bioDataDetail] : [];

  const userPendingApproval = pendingDataSource[0] || null;

  const hasPendingApproval = !!bioDataDetail?.isSuccess;

  const pendingTableProps = {
    data: pendingDataSource,
    title: {
      fullName: "Full Name",
      membershipNumber: "Membership No",
      membershipCategory: "Category",
      phoneNumber: "Phone",
      email: "Email",
      homeAddress: "Address",
      isApproved: "Approved",
    },
    dataKeys: [
      "fullName",
      "membershipNumber",
      "membershipCategory",
      "phoneNumber",
      "email",
      "homeAddress",
      "isApproved",
    ],
    // isLoading: pendingLoading,
    transformRow: (item) => ({
      fullName: <Box>{item?.fullName}</Box>,
      membershipNumber: <Box>{item?.membershipNumber}</Box>,
      membershipCategory: <Box>{item?.membershipCategory}</Box>,
      phoneNumber: <Box>{item?.phoneNumber}</Box>,
      email: <Box>{item?.email}</Box>,
      homeAddress: <Box>{item?.homeAddress || "-"}</Box>,
      isApproved: <Box>{item?.isApproved ? "Yes" : "No"}</Box>,
    }),
  };

  return (
    <Box bg={"#FFFFFF"} py={"30px"} minH={"100vh"} px={3}>
      <Flex
        alignItems={"center"}
        gap={"20px"}
        borderBottom={"1px solid #B4B1B1"}
        pb={4}
        mb={5}
        cursor={"pointer"}
      >
        <Box
          bg={"#F9A36238"}
          rounded={"full"}
          p={1}
          onClick={() => navigate(-1)}
        >
          <BiLeftArrowAlt color="#D8991F" size={"20px"} />
        </Box>
        <Text
          fontSize={"18px"}
          fontWeight={"700"}
          color={"#222B45"}
          opacity={"0.5"}
        >
          All Members / Members Profile
        </Text>
      </Flex>

      <Flex gap={"15px"} borderBottom={"1px solid #B4B1B1"} pb={7} mb={5}>
        <Box
          w={"96px"}
          h={"96px"}
          borderRadius={"full"}
          overflow={"hidden"}
          bg={"#22944E"}
          display={"flex"}
          alignItems={"center"}
          justifyContent={"center"}
        >
          {profilePicturePreview ? (
            <img
              src={profilePicturePreview}
              alt="Profile"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            <Text color={"#FFFFFF"} fontSize={"40px"} fontWeight={"700"}>
              {bioDataDetail?.firstName?.charAt(0)}{bioDataDetail?.lastName?.charAt(0)}
            </Text>
          )}
        </Box>
        <Flex flexDirection={"column"}>
          <Text color={"#384D6C"} fontWeight={"700"} fontSize={"20px"}>
            {bioDataDetail?.fullName}
          </Text>
          <Text color={"#384D6C"} fontWeight={"400"} fontSize={"20px"}>
            {bioDataDetail?.membershipCategory}
          </Text>
        </Flex>
      </Flex>

      {error && (
        <Alert status="error" className="mt-3" mb={3}>
          <AlertIcon />
          <AlertTitle>{errorsArray.join(", ")}</AlertTitle>
        </Alert>
      )}

      {hasPendingApproval ? (
        <Box>
          <Alert status="info" mb={5}>
            <AlertIcon />
            <AlertTitle>
              Your biodata update is pending approval. You cannot submit another update until this one is reviewed.
            </AlertTitle>
          </Alert>

          <Text fontSize={"16px"} fontWeight={"600"} color={"#22944E"} mb={4}>
            Pending Application
          </Text>

          <Box bg={"#FFFFFF"} p={6} borderRadius={8} border={"1px solid #EAEAEA"}>
            <Flex direction={["column", "row"]} gap={6} alignItems="center">
              <Box w="96px" h="96px" borderRadius="full" overflow="hidden" bg="#F3F3F3" display="flex" alignItems="center" justifyContent="center">
                {bioDataDetail?.profilePicture ? (
                  <img src={`${File_URL}${bioDataDetail.profilePicture.replace(/\\/g, "/")}?t=${Date.now()}`} alt="passport" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <Text fontSize={"28px"} fontWeight={700} color="#22944E">
                    {bioDataDetail?.fullName?.split(' ').map(n => n[0]).slice(0, 2).join('')}
                  </Text>
                )}
              </Box>
              <Box flex={1}>
                <Text fontSize={"18px"} fontWeight={700}>{bioDataDetail?.fullName}</Text>
                <Text color="#666" mt={1}>{bioDataDetail?.membershipCategory} • {bioDataDetail?.membershipNumber}</Text>
                <Text mt={2}><b>Email:</b> {bioDataDetail?.email || '—'}</Text>
                <Text mt={1}><b>Phone:</b> {bioDataDetail?.phoneNumber || '—'}</Text>
              </Box>
            </Flex>
          </Box>

          <Flex justifyContent={"flex-start"} mt={6} gap={4}>
            <Button
              borderRadius={"8px"}
              size={"lg"}
              bg={"#FFFFFF"}
              color={"#22944E"}
              border={"1px solid #22944E"}
              fontSize={"14px"}
              fontWeight={"700"}
              lineHeight={"21px"}
              _hover={{ backgroundColor: "#f9f9f9" }}
              _active={{ backgroundColor: "#f0f0f0" }}
              onClick={() => navigate(-1)}
            >
              Back
            </Button>
          </Flex>
        </Box>
      ) : (
        <Formik
          enableReinitialize={shouldReinitialize}
          initialValues={initialValues}
          onSubmit={(values) => handleSubmit(values)}
        >
          {({ errors, touched, values, handleBlur, handleChange, setFieldValue }) => (
            <Form>
              {/* Personal Information Section */}
              <Text fontSize={"16px"} fontWeight={"600"} color={"#22944E"} mt={6} mb={3}>
                Personal Information
              </Text>

              {/* Title + Name Fields */}
              <Flex flexDirection={["column", "row", "row"]} alignItems={"center"} gap={[null, 3, 5]}>
                <FormControl mt={4}>
                  <FormLabel htmlFor="title" fontSize={"16px"}>Title</FormLabel>
                  <Select
                    name="title"
                    bg={"#FFFFFF"}
                    borderRadius={"0"}
                    fontSize={"small"}
                    value={values?.title || ""}
                    onChange={(e) => handleChange(e)}
                  >
                    <option value="">Select title</option>
                    <option value="Mr">Mr</option>
                    <option value="Mrs">Mrs</option>
                    <option value="Miss">Miss</option>
                    <option value="Dr">Dr</option>
                    <option value="Prof">Prof</option>
                    <option value="Other">Other</option>
                  </Select>
                </FormControl>
                <FormControl mt={4} isInvalid={errors.firstName && touched.firstName}>
                  <FormLabel htmlFor="firstName" fontSize={"16px"}>First Name</FormLabel>
                  <Input
                    placeholder="Enter Here"
                    fontSize={"small"}
                    bg={"#FFFFFF"}
                    name="firstName"
                    focusBorderColor="#22944E"
                    borderRadius={"0"}
                    borderColor={"#B4B1B1"}
                    _placeholder={{ color: "#B4B1B1" }}
                    _hover={{ borderColor: "#22944E" }}
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values?.firstName}
                  />
                  <FormErrorMessage>{errors.firstName}</FormErrorMessage>
                </FormControl>
              </Flex>

              <Flex flexDirection={["column", "row", "row"]} alignItems={"center"} gap={[null, 3, 5]}>
                <FormControl mt={4} isInvalid={errors.lastName && touched.lastName}>
                  <FormLabel htmlFor="lastName" fontSize={"16px"}>Last Name</FormLabel>
                  <Input
                    placeholder="Enter Here"
                    fontSize={"small"}
                    bg={"#FFFFFF"}
                    name="lastName"
                    focusBorderColor="#22944E"
                    borderRadius={"0"}
                    borderColor={"#B4B1B1"}
                    _placeholder={{ color: "#B4B1B1" }}
                    _hover={{ borderColor: "#22944E" }}
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values?.lastName}
                  />
                  <FormErrorMessage>{errors.lastName}</FormErrorMessage>
                </FormControl>
                <FormControl mt={4}>
                  <FormLabel htmlFor="otherName" fontSize={"16px"}>Other Name</FormLabel>
                  <Input
                    placeholder="Enter Here"
                    fontSize={"small"}
                    bg={"#FFFFFF"}
                    name="otherName"
                    focusBorderColor="#22944E"
                    borderRadius={"0"}
                    borderColor={"#B4B1B1"}
                    _placeholder={{ color: "#B4B1B1" }}
                    _hover={{ borderColor: "#22944E" }}
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values?.otherName}
                  />
                </FormControl>
              </Flex>

              {/* Gender + DOB + Marital Status */}
              <Flex flexDirection={["column", "row", "row"]} alignItems={"center"} gap={[null, 3, 5]}>
                <FormControl mt={4}>
                  <FormLabel htmlFor="gender" fontSize={"16px"}>Gender</FormLabel>
                  <Select
                    name="gender"
                    bg={"#FFFFFF"}
                    borderRadius={"0"}
                    fontSize={"small"}
                    value={values?.gender || ""}
                    onChange={handleChange}
                  >
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </Select>
                </FormControl>
                <FormControl mt={4}>
                  <FormLabel htmlFor="dateOfBirth" fontSize={"16px"}>Date of Birth</FormLabel>
                  <Input
                    type="date"
                    placeholder="N/A"
                    borderRadius={"0"}
                    fontSize={"small"}
                    bg={"#FFFFFF"}
                    name="dateOfBirth"
                    borderColor={"#B4B1B1"}
                    value={values?.dateOfBirth || ""}
                    onChange={handleChange}
                  />
                </FormControl>
              </Flex>

              <Flex flexDirection={["column", "row", "row"]} alignItems={"center"} gap={[null, 3, 5]}>
                <FormControl mt={4}>
                  <FormLabel htmlFor="maritalStatus" fontSize={"16px"}>Marital Status</FormLabel>
                  <Select
                    name="maritalStatus"
                    bg={"#FFFFFF"}
                    borderRadius={"0"}
                    fontSize={"small"}
                    value={values?.maritalStatus || ""}
                    onChange={handleChange}
                  >
                    <option value="">Select</option>
                    <option value="Single">Single</option>
                    <option value="Married">Married</option>
                    <option value="Divorced">Divorced</option>
                    <option value="Widowed">Widowed</option>
                    <option value="Other">Other</option>
                  </Select>
                </FormControl>
                <FormControl mt={4} isInvalid={errors.phoneNumber && touched.phoneNumber}>
                  <FormLabel htmlFor="phoneNumber" fontSize={"16px"}>Phone Number</FormLabel>
                  <Input
                    type="text"
                    placeholder="Enter Here"
                    borderRadius={"0"}
                    fontSize={"small"}
                    bg={"#FFFFFF"}
                    name="phoneNumber"
                    focusBorderColor="#22944E"
                    borderColor={"#B4B1B1"}
                    _hover={{ borderColor: "#22944E" }}
                    _placeholder={{ color: "#B4B1B1" }}
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values?.phoneNumber}
                  />
                  <FormErrorMessage>{errors.phoneNumber}</FormErrorMessage>
                </FormControl>
              </Flex>

              {/* Membership Information Section */}
              <Text fontSize={"16px"} fontWeight={"600"} color={"#22944E"} mt={8} mb={3}>
                Membership Information
              </Text>

              <Flex flexDirection={["column", "row", "row"]} alignItems={"center"} gap={[null, 3, 5]}>
                <FormControl mt={4}>
                  <FormLabel htmlFor="email" fontSize={"16px"}>Email Address</FormLabel>
                  <Input
                    type="email"
                    placeholder="Enter Here"
                    borderRadius={"0"}
                    fontSize={"small"}
                    bg={"#F3F3F3"}
                    name="email"
                    borderColor={"#FFFFFF"}
                    value={values?.email}
                    readOnly
                  />
                </FormControl>
                <FormControl mt={4}>
                  <FormLabel htmlFor="membershipNo" fontSize={"16px"}>Membership ID</FormLabel>
                  <Input
                    type="text"
                    placeholder="N/A"
                    borderRadius={"0"}
                    fontSize={"small"}
                    bg={"#F3F3F3"}
                    name="membershipNo"
                    borderColor={"#FFFFFF"}
                    value={values?.membershipNo}
                    readOnly
                  />
                </FormControl>
              </Flex>

              <Flex flexDirection={["column", "row", "row"]} alignItems={"center"} gap={[null, 3, 5]}>
                <FormControl mt={4}>
                  <FormLabel htmlFor="grade" fontSize={"16px"}>Member Category</FormLabel>
                  <Input
                    type="text"
                    placeholder="N/A"
                    borderRadius={"0"}
                    fontSize={"small"}
                    bg={"#F3F3F3"}
                    name="grade"
                    borderColor={"#FFFFFF"}
                    value={values?.grade}
                    readOnly
                  />
                </FormControl>
                <FormControl mt={4}>
                  <FormLabel htmlFor="qualification" fontSize={"16px"}>Qualification</FormLabel>
                  <Input
                    type="text"
                    placeholder="N/A"
                    borderRadius={"0"}
                    fontSize={"small"}
                    bg={"#F3F3F3"}
                    name="qualification"
                    borderColor={"#FFFFFF"}
                    value={values?.qualification}
                    readOnly
                  />
                </FormControl>
              </Flex>

              <Flex flexDirection={["column", "row", "row"]} alignItems={"center"} gap={[null, 3, 5]}>
                <FormControl mt={4}>
                  <FormLabel htmlFor="chapterId" fontSize={"16px"}>Chapter</FormLabel>
                  <Select
                    name="chapterId"
                    bg={"#FFFFFF"}
                    value={values?.chapterId || ""}
                    onChange={handleChange}
                  >
                    <option value="">Select chapter</option>
                    {chapters?.map((c) => (
                      <option key={c.id || c.chapterId || c.value} value={c.id || c.chapterId || c.value}>
                        {c.name || c.chapterName || c.value}
                      </option>
                    ))}
                  </Select>
                </FormControl>
                <FormControl mt={4}>
                  <FormLabel htmlFor="interestAreaId" fontSize={"16px"}>Interest Area</FormLabel>
                  <Select
                    name="interestAreaId"
                    bg={"#FFFFFF"}
                    value={values?.interestAreaId || ""}
                    onChange={handleChange}
                  >
                    <option value="">Select interest area</option>
                    {interestAreas?.map((ia) => (
                      <option key={ia.id || ia.value} value={ia.id || ia.value}>
                        {ia.name || ia.interestAreaName || ia.value}
                      </option>
                    ))}
                  </Select>
                </FormControl>
              </Flex>

              <Flex flexDirection={["column", "row", "row"]} alignItems={"center"} gap={[null, 3, 5]}>
                <FormControl mt={4}>
                  <FormLabel htmlFor="interestGroupId" fontSize={"16px"}>Interest Group</FormLabel>
                  <Select
                    name="interestGroupId"
                    bg={"#FFFFFF"}
                    value={values?.interestGroupId || ""}
                    onChange={handleChange}
                  >
                    <option value="">Select interest group</option>
                    {interestGroups?.map((ig) => (
                      <option key={ig.id || ig.value} value={ig.id || ig.value}>
                        {ig.name || ig.code || ig.value}
                      </option>
                    ))}
                  </Select>
                </FormControl>
                <Box flex={1} />
              </Flex>

              {/* Address Information Section */}
              <Text fontSize={"16px"} fontWeight={"600"} color={"#22944E"} mt={8} mb={3}>
                Address Information
              </Text>

              <Flex flexDirection={["column", "row", "row"]} alignItems={"center"} gap={[null, 3, 5]}>
                <FormControl mt={4}>
                  <FormLabel htmlFor="country" fontSize={"16px"}>Country</FormLabel>
                  <Select
                    name="country"
                    bg={"#FFFFFF"}
                    borderRadius={"0"}
                    fontSize={"small"}
                    value={selectedCountryId || ""}
                    onChange={(e) => handleCountryChange(e, setFieldValue)}
                    borderColor={"#B4B1B1"}
                  >
                    <option value="">Select country</option>
                    {countriesList?.map((country) => (
                      <option key={country.id} value={country.id}>
                        {country.name}
                      </option>
                    ))}
                  </Select>
                </FormControl>
                <FormControl mt={4}>
                  <FormLabel htmlFor="stateOfOrigin" fontSize={"16px"}>State of Origin</FormLabel>
                  <Select
                    name="stateOfOrigin"
                    bg={"#FFFFFF"}
                    borderRadius={"0"}
                    fontSize={"small"}
                    value={selectedStateName || ""}
                    onChange={(e) => handleStateChange(e, setFieldValue)}
                    borderColor={"#B4B1B1"}
                    isDisabled={!selectedCountryId}
                  >
                    <option value="">Select state</option>
                    {statesList?.map((state) => (
                      <option key={state.id} value={state.name}>
                        {state.name}
                      </option>
                    ))}
                  </Select>
                </FormControl>
              </Flex>

              <Flex flexDirection={["column", "row", "row"]} alignItems={"center"} gap={[null, 3, 5]}>
                <FormControl mt={4}>
                  <FormLabel htmlFor="homeAddress" fontSize={"16px"}>Home Address</FormLabel>
                  <Input
                    type="text"
                    placeholder="Enter address"
                    borderRadius={"0"}
                    fontSize={"small"}
                    bg={"#FFFFFF"}
                    name="homeAddress"
                    borderColor={"#B4B1B1"}
                    value={values?.homeAddress || ""}
                    onChange={handleChange}
                  />
                </FormControl>
                <FormControl mt={4}>
                  <FormLabel htmlFor="postCode" fontSize={"16px"}>Post Code</FormLabel>
                  <Input
                    type="text"
                    placeholder="Enter post code"
                    borderRadius={"0"}
                    fontSize={"small"}
                    bg={"#FFFFFF"}
                    name="postCode"
                    borderColor={"#B4B1B1"}
                    value={values?.postCode || ""}
                    onChange={handleChange}
                  />
                </FormControl>
              </Flex>

              <Divider py={8} borderBottom={"1px solid #B4B1B1"} />

              <Flex justifyContent={"flex-end"} mt={6} gap={4}>
                <Button
                  borderRadius={"8px"}
                  size={"lg"}
                  bg={"#FFFFFF"}
                  color={"#22944E"}
                  border={"1px solid #22944E"}
                  fontSize={"14px"}
                  fontWeight={"700"}
                  lineHeight={"21px"}
                  _hover={{ backgroundColor: "#f9f9f9" }}
                  _active={{ backgroundColor: "#f0f0f0" }}
                  onClick={() => navigate(-1)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  borderRadius={"8px"}
                  size={"lg"}
                  bg={"#22944E"}
                  color={"#FFFFFF"}
                  fontSize={"14px"}
                  fontWeight={"700"}
                  lineHeight={"21px"}
                  _hover={{ backgroundColor: "#1a7a3d" }}
                  _active={{ backgroundColor: "#156632" }}
                  isLoading={loading}
                  loadingText="Applying..."
                >
                  Apply
                </Button>
              </Flex>
            </Form>
          )}
        </Formik>
      )}
    </Box>
  );
};


export default MemberReportProfile;