import {Link} from 'react-router'
import {Box, Image, Text, Button, Spacer, Center, Tag} from '@chakra-ui/react'
import {Fabook, FaLanguage} from 'react-icons/fa'

export function DataItem (book) {
    return (
        <Box w='100p%' p='4px' display='flex' borderWidth='1px' borderRadius='1g'>
            <Image src={book.cover} widht='100px' borderRadius='1g'/>
            <Box display='Flex' p='4' flexDirection='column'>
                <Text as= 'samp' fontSize='xl'>{book.title}</Text>
                <Text color='teal'>{book.publisher_data}</Text>
                <Link to={'/book/' + book.id}>
                <Button colorSchema='blue' w='100px' mt='4'>Details</Button>
                </Link>
            </Box>
            <Spacer/>
            <Box display='flex' p='6' mr='20' flexDirection='column1'>
                <Center><Fabook/><Tag m='1' p='2' colorSchema='green' fontSize='sm'>{book.pages}</Tag></Center>
                <Center><FaLanguage/><Text m='1'>{book.language}</Text></Center>
            </Box>
        </Box>
    )
}