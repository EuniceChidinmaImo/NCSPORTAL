import React, { useState, useEffect } from "react";
import { Form, Formik } from "formik";
import {
  Box,
  Flex,
  Text,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Input,
  Select,
  Button,
  Divider,
  useToast,
  Spinner,
} from "@chakra-ui/react";
import { useSelector, useDispatch } from "react-redux";
import { fetchMemberUserProfile, fetchUserProfile } from "../redux/slices/authSlice";
import { useNavigate } from "react-router-dom";
import httpRequest from "../utils/httpRequest";
import { BASE_URL, File_URL } from "../config/settings";
import { GetCountries, GetState } from "react-country-state-city";
import "react-country-state-city/dist/react-country-state-city.css";


const Profile = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth?.userProfile);
  const member = useSelector((state) => state.auth?.memberProfile);
  const [loading, setLoading] = useState(false);
  const [fetchingProfile, setFetchingProfile] = useState(true);
  const [error, setError] = useState("");
  const [profilePicture, setProfilePicture] = useState(null);
  const [profileData, setProfileData] = useState(null);
  const [profilePicturePreview, setProfilePicturePreview] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);

  const [chapters, setChapters] = useState([]);
  const [interestAreas, setInterestAreas] = useState([]);
  const [interestGroups, setInterestGroups] = useState([]);

  // Country and state management
  const [countriesList, setCountriesList] = useState([]);
  const [statesList, setStatesList] = useState([]);
  const [selectedCountryId, setSelectedCountryId] = useState(null);
  const [selectedCountryName, setSelectedCountryName] = useState("");
  const [selectedStateName, setSelectedStateName] = useState("");

  const userId = user?.id || member?.id;
  const accountId = user?.accountId || member?.accountId;

  useEffect(() => {
    const hasAdminProperties = user?.staffId || user?.departmentId || user?.role;
    setIsAdmin(!!hasAdminProperties);
  }, [user]);

  // Fetch all countries on component mount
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

  // Fetch states when selected country changes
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
    const fetchProfileData = async () => {
      if (!userId) return;

      try {
        setFetchingProfile(true);

        const endpoint = isAdmin
          ? `${BASE_URL}/v2/Administrative/profile`
          : `${BASE_URL}/v2/MembershipManagement/profile`;

        const response = await httpRequest(endpoint, "get");

        console.log("Fetched profile data:", response);

        if (response?.isSuccess === true) {
          setProfileData(response);

          // Set country and state from profile data
          if (!isAdmin && response?.country && countriesList.length > 0) {
            try {
              // Find country by name
              const foundCountry = countriesList.find(
                (c) => c.name.toLowerCase() === response.country.toLowerCase()
              );

              if (foundCountry) {
                setSelectedCountryId(foundCountry.id);
                setSelectedCountryName(foundCountry.name);
                console.log("Found country:", foundCountry);

                // Set state if country is found
                if (response?.stateOfOrigin) {
                  setSelectedStateName(response.stateOfOrigin);
                }
              }
            } catch (e) {
              console.error("Country mapping failed", e);
              // Fallback: just store the string value
              setSelectedCountryName(response.country);
              setSelectedStateName(response.stateOfOrigin);
            }
          } else if (!isAdmin && response?.country) {
            // If countriesList not loaded yet, store string values as fallback
            setSelectedCountryName(response.country);
            setSelectedStateName(response.stateOfOrigin);
          }

          const imagePath = isAdmin
            ? response?.profilePicture
            : response?.passport;

          if (imagePath) {
            const imageUrl = `${File_URL}${imagePath.replace(/\\/g, "/")}`;
            setProfilePicturePreview(`${imageUrl}?t=${Date.now()}`);
          }
        } else {
          toast({
            title: "Error",
            description:
              response?.error?.description ||
              "Failed to fetch profile data",
            status: "error",
            duration: 5000,
            isClosable: true,
            position: "top",
          });
        }
      } catch (error) {
        toast({
          title: "Error",
          description:
            error?.error?.description || "Failed to fetch profile data",
          status: "error",
          duration: 5000,
          isClosable: true,
          position: "top",
        });
      } finally {
        setFetchingProfile(false);
      }
    };

    fetchProfileData();
  }, [isAdmin, userId, toast, countriesList]);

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

  const validateForm = (values) => {
    const errors = {};
    if (!values.firstName) errors.firstName = "Required";
    if (!values.lastName) errors.lastName = "Required";
    if (!values.phoneNumber) errors.phoneNumber = "Required";
    return errors;
  };

  const initialValues = isAdmin ? {
    firstName: profileData?.firstName || "",
    lastName: profileData?.lastName || "",
    email: profileData?.email || "",
    phoneNumber: profileData?.phoneNumber || "",
    staffId: profileData?.staffId || "",
    department: profileData?.department || "",
    role: profileData?.role || "",
  } : {
    firstName: profileData?.firstName || "",
    lastName: profileData?.lastName || "",
    otherName: profileData?.otherName || "",
    email: profileData?.email || "",
    phoneNumber: profileData?.phoneNumber || "",
    membershipId: profileData?.membershipId || "",
    userType: profileData?.userType || "",
    memberCategory: profileData?.memberCategory || "",
    gender: profileData?.gender || "",
    maritalStatus: profileData?.maritalStatus || "",
    title: profileData?.title || "",
    dateOfBirth: profileData?.dateOfBirth ? new Date(profileData.dateOfBirth).toISOString().slice(0, 10) : "",
    postCode: profileData?.postCode || "",
    country: selectedCountryId || "",
    stateOfOrigin: selectedStateName || "",
    homeAddress: profileData?.homeAddress || "",
    chapterId: profileData?.chapterId || profileData?.chapter?.id || "",
    interestAreaId: profileData?.interestAreaId || profileData?.interestArea?.id || "",
    interestGroupId: profileData?.interestGroupId || profileData?.interestGroup?.id || "",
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
    setSelectedStateName(""); // Reset state when country changes
    setFieldValue('country', countryId);
    setFieldValue('stateOfOrigin', "");
  };

  const handleStateChange = (e, setFieldValue) => {
    const stateName = e.target.value;
    setSelectedStateName(stateName);
    setFieldValue('stateOfOrigin', stateName);
  };

  const handleSubmit = async (values) => {
    setLoading(true);
    setError("");
    try {
      const payload = isAdmin ? {
        firstName: values?.firstName,
        lastName: values?.lastName,
        email: values?.email,
        phoneNumber: values?.phoneNumber,
        staffId: values?.staffId,
        department: values?.department,
        role: values?.role,
        userId: userId,
        accountId: accountId,
      } : (() => {
        // Create FormData for member update
        const formData = new FormData();
        formData.append('FirstName', values?.firstName);
        formData.append('LastName', values?.lastName);
        formData.append('OtherName', values?.otherName || "");
        formData.append('PhoneNumber', values?.phoneNumber);
        formData.append('UserId', userId);
        formData.append('AccountId', "062a54db-9c47-4062-ade8-23cf34851962");

        formData.append('Title', values?.title || "");
        formData.append('MaritalStatus', values?.maritalStatus || "");
        formData.append('Gender', values?.gender || "");
        if (values?.dateOfBirth) formData.append('DateOfBirth', values?.dateOfBirth);
        formData.append('PostalCode', values?.postCode || "");

        // Use the selected country name
        formData.append('Country', selectedCountryName);
        formData.append('StateOfOrigin', selectedStateName);
        formData.append('HomeAddress', values?.homeAddress || "");
        if (values?.chapterId) formData.append('ChapterId', values?.chapterId);
        if (values?.interestAreaId) formData.append('InterestAreaId', values?.interestAreaId);
        if (values?.interestGroupId) formData.append('InterestGroupId', values?.interestGroupId);

        if (profilePicture && profilePicture instanceof File) {
          formData.append('ProfilePicture', profilePicture);
        }

        return formData;
      })();

      const endpoint = isAdmin
        ? `${BASE_URL}/v2/Administrative/update-profile`
        : `${BASE_URL}/v2/MembershipManagement/update-member-profile`;

      const response = await httpRequest(endpoint, "post", payload);

      console.log("API Response:", response);
      console.log("Response isSuccess:", response?.isSuccess);

      if (response?.isSuccess === true) {
        toast({
          title: "Profile Updated",
          description: "Your profile has been updated successfully",
          status: "success",
          duration: 5000,
          isClosable: true,
          position: "top",
        });

        setProfilePicture(null);

        const fetchEndpoint = isAdmin
          ? `${BASE_URL}/v2/Administrative/profile`
          : `${BASE_URL}/v2/MembershipManagement/profile`;

        const updatedProfile = await httpRequest(fetchEndpoint, "get");

        if (updatedProfile?.isSuccess === true) {
          setProfileData(updatedProfile);
          const imagePath = isAdmin ? updatedProfile?.profilePicture : updatedProfile?.passport;
          if (imagePath) {
            const imageUrl = `${File_URL}${imagePath.replace(/\\/g, '/')}`;
            setProfilePicturePreview(`${imageUrl}?t=${Date.now()}`);
          }

          try {
            if (isAdmin) {
              dispatch(fetchUserProfile());
            } else {
              dispatch(fetchMemberUserProfile());
            }
          } catch (e) {
            console.error('Failed to refresh redux profile', e);
          }
        }
      } else {
        let errorMsg = "Failed to update profile";

        if (response?.error?.description) {
          errorMsg = response.error.description;
        }
        else if (response?.response?.data?.error?.description) {
          errorMsg = response.response.data.error.description;
        }
        else if (response?.response?.data?.errors && Array.isArray(response.response.data.errors)) {
          errorMsg = response.response.data.errors.join(", ");
        }
        else if (response?.errors && Array.isArray(response.errors)) {
          errorMsg = response.errors.join(", ");
        }

        console.error("Update error:", errorMsg);
        setError(errorMsg);

        toast({
          title: "Update Failed",
          description: errorMsg,
          status: "error",
          duration: 5000,
          isClosable: true,
          position: "top",
        });
      }
    } catch (error) {
      console.error("Catch block error:", error);

      let errorMessage = "Failed to update profile";

      if (error?.error?.description) {
        errorMessage = error.error.description;
      } else if (error?.response?.data?.error?.description) {
        errorMessage = error.response.data.error.description;
      } else if (error?.message) {
        errorMessage = error.message;
      } else if (error?.payload?.message) {
        errorMessage = error.payload.message;
      }

      setError(errorMessage);
      toast({
        title: "Error",
        description: errorMessage,
        status: "error",
        duration: 5000,
        isClosable: true,
        position: "top",
      });
    } finally {
      setLoading(false);
    }
  };

  if (fetchingProfile) {
    return (
      <Box bg={"#FFFFFF"} py={"30px"} minH={"100vh"} px={5}>
        <Flex justifyContent={"center"} alignItems={"center"} minH={"50vh"}>
          <Spinner size="xl" color="#22944E" />
        </Flex>
      </Box>
    );
  }

  return (
    <Box bg={"#FFFFFF"} py={"30px"} minH={"100vh"} px={5}>
      <Flex
        alignItems={"center"}
        gap={"20px"}
        borderBottom={"1px solid #B4B1B1"}
        pb={4}
        mb={5}
        cursor={"pointer"}
      >
        <Text
          fontSize={"18px"}
          fontWeight={"700"}
          color={"#22944E"}
          opacity={"0.5"}
        >
          User Profile
        </Text>
      </Flex>

      {/* Profile Picture Section */}
      <Flex
        flexDirection={["column", "column", "row"]}
        gap={6}
        justifyContent={"space-between"}
        borderBottom={"1px solid #B4B1B1"}
        pb={7}
        mb={2}
      >
        <Flex flexDirection={"column"} gap={5}>
          <FormControl>
            <Input
              type="file"
              id="profilePics"
              name="profilePics"
              display="none"
              accept="image/*"
              onChange={handleProfilePictureChange}
            />
          </FormControl>
          <Box
            w={"200px"}
            bg={"#22944E"}
            color={"#FFFFFF"}
            fontSize={"14px"}
            fontWeight={"700"}
            lineHeight={"21px"}
            textAlign={"center"}
            py={"10px"}
            px={5}
            cursor={"pointer"}
            borderRadius={"8px"}
            as="label"
            htmlFor="profilePics"
            display={"flex"}
            flexDirection={"column"}
            alignItems={"center"}
            gap={3}
          >
            <Box
              w={"96px"}
              h={"96px"}
              borderRadius={"full"}
              overflow={"hidden"}
              bg={"#FFFFFF"}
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
                <Text color={"#22944E"} fontSize={"40px"} fontWeight={"700"}>
                  {initialValues?.firstName?.charAt(0)}
                  {initialValues?.lastName?.charAt(0)}
                </Text>
              )}
            </Box>
            <Text>Upload Picture</Text>
            <Text fontSize={"12px"} fontWeight={"400"}>
              {profileData?.fullName || `${profileData?.firstName} ${profileData?.lastName}`}
            </Text>
          </Box>
        </Flex>
        <Flex flexDirection={["column", "row", "row"]} gap={10}>
          <Box>
            <Button
              borderRadius={"8px"}
              size={"lg"}
              bg={"#FFFFFF"}
              color={"#22944E"}
              border={"1px solid #22944E"}
              fontSize={"14px"}
              fontWeight={"700"}
              lineHeight={"21px"}
              _hover={{ backgroundColor: "" }}
              _active={{ backgroundColor: "" }}
            >
              Change Password
            </Button>
          </Box>
        </Flex>
      </Flex>

      {/* Display error message if exists */}
      {error && (
        <Box
          bg={"red.50"}
          border={"1px solid"}
          borderColor={"red.200"}
          borderRadius={"8px"}
          p={4}
          mb={4}
        >
          <Text color={"red.600"} fontSize={"14px"}>
            {error}
          </Text>
        </Box>
      )}

      <Formik
        enableReinitialize
        initialValues={initialValues}
        validate={validateForm}
        onSubmit={handleSubmit}
      >
        {({ errors, touched, values, handleBlur, handleChange, setFieldValue }) => (
          <Form>
            {isAdmin ? (
              // ADMIN FIELDS
              <>
                <Text fontSize={"16px"} fontWeight={"600"} color={"#22944E"} mt={6} mb={3}>
                  Personal Information
                </Text>
                <Flex flexDirection={["column", "row", "row"]} alignItems={"center"} gap={[null, 3, 5]}>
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
                </Flex>

                <Flex flexDirection={["column", "row", "row"]} alignItems={"center"} gap={[null, 3, 5]}>
                  <FormControl mt={4} isInvalid={errors.email && touched.email}>
                    <FormLabel htmlFor="email" fontSize={"16px"}>Email Address</FormLabel>
                    <Input
                      type="email"
                      placeholder="Enter Here"
                      fontSize={"small"}
                      bg={"#F3F3F3"}
                      name="email"
                      focusBorderColor="#ffffff"
                      borderRadius={"0"}
                      borderColor={"#FFFFFF"}
                      _placeholder={{ color: "#B4B1B1" }}
                      _hover={{ borderColor: "#FFFFFF" }}
                      value={values?.email}
                      readOnly
                    />
                  </FormControl>
                  <FormControl mt={4} isInvalid={errors.phoneNumber && touched.phoneNumber}>
                    <FormLabel htmlFor="phoneNumber" fontSize={"16px"}>Phone Number</FormLabel>
                    <Input
                      placeholder="Enter Here"
                      fontSize={"small"}
                      bg={"#FFFFFF"}
                      name="phoneNumber"
                      focusBorderColor="#22944E"
                      borderRadius={"0"}
                      borderColor={"#B4B1B1"}
                      _placeholder={{ color: "#B4B1B1" }}
                      _hover={{ borderColor: "#22944E" }}
                      onBlur={handleBlur}
                      onChange={handleChange}
                      value={values?.phoneNumber}
                    />
                    <FormErrorMessage>{errors.phoneNumber}</FormErrorMessage>
                  </FormControl>
                </Flex>

                <Text fontSize={"16px"} fontWeight={"600"} color={"#22944E"} mt={8} mb={3}>
                  Administrative Information
                </Text>
                <Flex flexDirection={["column", "row", "row"]} alignItems={"center"} gap={[null, 3, 5]}>
                  <FormControl mt={4}>
                    <FormLabel htmlFor="staffId" fontSize={"16px"}>Staff ID</FormLabel>
                    <Input
                      placeholder="N/A"
                      fontSize={"small"}
                      bg={"#F3F3F3"}
                      name="staffId"
                      borderRadius={"0"}
                      borderColor={"#FFFFFF"}
                      value={values?.staffId}
                      readOnly
                    />
                  </FormControl>
                  <FormControl mt={4}>
                    <FormLabel htmlFor="department" fontSize={"16px"}>Department</FormLabel>
                    <Input
                      placeholder="N/A"
                      fontSize={"small"}
                      bg={"#F3F3F3"}
                      name="department"
                      borderRadius={"0"}
                      borderColor={"#FFFFFF"}
                      value={values?.department}
                      readOnly
                    />
                  </FormControl>
                </Flex>

                <Flex flexDirection={["column", "row", "row"]} alignItems={"center"} gap={[null, 3, 5]}>
                  <FormControl mt={4}>
                    <FormLabel htmlFor="role" fontSize={"16px"}>Role</FormLabel>
                    <Input
                      placeholder="N/A"
                      fontSize={"small"}
                      bg={"#F3F3F3"}
                      name="role"
                      borderRadius={"0"}
                      borderColor={"#FFFFFF"}
                      value={values?.role}
                      readOnly
                    />
                  </FormControl>
                  <Box flex={1} />
                </Flex>
              </>
            ) : (
              // MEMBER FIELDS
              <>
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
                    <FormLabel htmlFor="membershipId" fontSize={"16px"}>Membership ID</FormLabel>
                    <Input
                      type="text"
                      placeholder="N/A"
                      borderRadius={"0"}
                      fontSize={"small"}
                      bg={"#F3F3F3"}
                      name="membershipId"
                      borderColor={"#FFFFFF"}
                      value={values?.membershipId}
                      readOnly
                    />
                  </FormControl>
                </Flex>

                <Flex flexDirection={["column", "row", "row"]} alignItems={"center"} gap={[null, 3, 5]}>
                  <FormControl mt={4}>
                    <FormLabel htmlFor="userType" fontSize={"16px"}>User Type</FormLabel>
                    <Input
                      type="text"
                      placeholder="N/A"
                      borderRadius={"0"}
                      fontSize={"small"}
                      bg={"#F3F3F3"}
                      name="userType"
                      borderColor={"#FFFFFF"}
                      value={values?.userType}
                      readOnly
                    />
                  </FormControl>
                  <FormControl mt={4}>
                    <FormLabel htmlFor="memberCategory" fontSize={"16px"}>Member Category</FormLabel>
                    <Input
                      type="text"
                      placeholder="N/A"
                      borderRadius={"0"}
                      fontSize={"small"}
                      bg={"#F3F3F3"}
                      name="memberCategory"
                      borderColor={"#FFFFFF"}
                      value={values?.memberCategory}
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
              </>
            )}

            <Divider py={8} borderBottom={"1px solid #B4B1B1"} />

            <Flex justifyContent={"flex-end"} mt={6} gap={4}>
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
                loadingText="Saving..."
              >
                Save Changes
              </Button>
            </Flex>
          </Form>
        )}
      </Formik>
    </Box>
  );
};

export default Profile;