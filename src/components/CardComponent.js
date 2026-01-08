import React from 'react'
import { Box, Button, Flex, Text } from '@chakra-ui/react'

function CardComponent({onclick, buttonText, text1, text2, handleModal}) {
   
    return (
        <Box border={'1px solid #DEDEDE'} height={'118px'} w={'496px'} ml={10} mb={12}>
            <Flex onClick={handleModal} alignItems={'center'} p={5} justifyContent={'space-between'}>
                <Flex flexDirection={'column'}  >
                    <Text color={'#121212'} fontWeight={700} opacity={'50%'} fontSize={'18px'} mb={3}>{text1}</Text>
                    <Text color={'#121212'} fontWeight={400} opacity={'50%'} fontSize={'16px'}>{text2}</Text>
                </Flex>
                <Button onClick={onclick} bgColor={'#0F9C3F'} borderRadius={'10px'} color={'white'} fontSize={'16px'} fontWeight={500}>{buttonText}</Button>
            </Flex>
        </Box>
    )
}

export default CardComponent