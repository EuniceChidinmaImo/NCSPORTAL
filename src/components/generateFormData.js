import { convertFileToBase64 } from "../utils/convertToBase64";

export const generateIndividualFormData = async (formData, isSubmitted) => {
  const passportfilebase64 = await convertFileToBase64(formData?.passportfile);
  const passportfileExtension = formData?.passportfile?.name?.split(".").pop();
  // const certificatefilebase64 = await convertFileToBase64(
  //   formData?.certificatefile
  // );
  // const certificatefileExtension = formData?.certificatefile?.name
  //   ?.split(".")
  //   .pop();
  const marriageCertfilebase64 = await convertFileToBase64(
    formData?.marriageCertfile
  );
  const marriageCertfileExtension = formData?.marriageCertfile?.name
    ?.split(".")
    .pop();

  const cvFilebase64 = await convertFileToBase64(formData?.cv);
  const cvFileExtension = formData?.cv?.name?.split(".").pop();

  return {
    personalInfo: {
      title: formData?.title,
      passport: {
        extension: `.${passportfileExtension}`,
        data: passportfilebase64,
      },
      firstName: formData?.firstname,
      lastName: formData?.surname,
      otherName: formData?.otherName,
      phoneNumber: formData?.telephone,
      dateOfBirth: formData?.DOB,
      gender: formData?.gender,
      postCode: formData?.postCode,
      country: formData?.country,
      stateOfOrigin: formData?.stateOfOrigin,
      homeAddress: formData?.address,
      chapterId: formData?.chapterId,
      interestAreaId: formData?.interestAreaId,
      interestGroupId: formData?.interestGroupId,
    },
    employmentInfo: {
      jobTitle: formData?.jobTitle,
      department: formData?.department,
      name: formData?.employerName,
      address: formData?.employerAddress,
      postalCode: formData?.employerPostCode,
      phoneNumber: formData?.businessPhone,
      email: formData?.businessEmail,
      country: formData?.businesscountry,
      primaryAddress: formData?.communicationAddress || "Home",
      cv: cvFilebase64
        ? {
            extension: `.${cvFileExtension}`,
            data: cvFilebase64,
          }
        : null,
    },
    // qualificationInfo: {
    //   entryQualificationTypeId: formData?.qualificationType,
    //   applicableException: formData?.exemptionType,
    //   certificates: [
    //     {
    //       course: formData?.course,
    //       schoolAttended: formData?.schoolAttended,
    //       levelAttained: formData?.levelAttained,
    //       fileAttach: {
    //         extension: `.${certificatefileExtension}`,
    //         data: certificatefilebase64,
    //       },
    //     },
    //   ],
    // },
    educationHistories:
      formData?.educationHistories?.map((item) => ({
        school: item?.school,
        courseOfStudy: item?.courseOfStudy,
        qualification: item?.qualification,
        yearOfGraduation: item?.yearOfGraduation,
        educationCertificate: item?.educationCertificate
          ? {
            extension: item.educationCertificate.extension,
            data: item.educationCertificate.data,
          }
          : null,
      })) || [],
    marriageInfo: {
      maritalStatus: formData?.maritalStatus,
      marriageCertificate: marriageCertfilebase64
        ? {
          extension: `.${marriageCertfileExtension}`,
          data: marriageCertfilebase64,
        }
        : null,
    },
    refereeInfo: {
      membershipId: formData?.RefMembershipNumber,
      fullName: formData?.RefFullName,
      email: formData?.RefEmailAddress,
      phoneNumber: formData?.RefPhoneNumber,
      qualification: formData?.refereeQualifications,
      jobTitle: formData?.occupation,
    },
    isSubmitted: isSubmitted,
  };
};
