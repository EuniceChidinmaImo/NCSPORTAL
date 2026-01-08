import React from 'react';
import { Box, Flex, Text } from '@chakra-ui/react';
import StudentApproveDecline from './StudentApproveDecline';


const StudentQualificationInformation = ({studentIndividualDetails}) => {
    const tagData2 = [
        { title: "Entry Qualification Type", discription: studentIndividualDetails?.qualificationInformation?.entryQualificationTypeName},
        { title: "Applicable Exception", discription: studentIndividualDetails?.qualificationInformation?.exemptionType},
        { title: "Institution Attended", discription: studentIndividualDetails?.qualificationInformation?.certificates[0]?.schoolAttended },
        { title: "Level Attained", discription: studentIndividualDetails?.qualificationInformation?.certificates[0]?.levelAttained },
        { title: "Course", discription: studentIndividualDetails?.qualificationInformation?.certificates[0]?.course },
    ]
    return (
        <>
            <Box h={'60vh'}
               overflow={'scroll'}
            >
                {
                    tagData2?.map((data, index) => (
                        <Flex px={[1, null, null]} my={5} fontSize={'18px'} fontWeight={'500'} fontFamily={'roboto'} justifyContent={'flex-start'} alignItems={'center'} mb={4} key={index} gap={[6, 3, 3]}

                        >
                            <Text width={'35%'} color={'#121212'} fontWeight={'400'} lineHeight={'18.9px'}  >{data.title}</Text>
                            <Text width={'65%'} color={'#7A7A7A'} lineHeight={'21.09px'} >{data.discription}</Text>
                        </Flex>
                    ))
                }
                <StudentApproveDecline studentIndividualDetails={studentIndividualDetails} />
            </Box>
        </>
    )
}

export default StudentQualificationInformation