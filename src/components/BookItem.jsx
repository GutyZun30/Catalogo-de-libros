import {Link} from 'react-router'
import {Box, Image, Text, Button, Spacer, Center, Badge} from '@chakra-ui/react'
import {FaBook, FaLanguage} from 'react-icons/fa'

export function BookItem (book) {
    return (
        <Box w='100%' p='4px' display='flex' borderWidth='1px' borderRadius='lg'>
            <Image src={'https://covers.openlibrary.org/b/id/' + book.cover_i + '-M.jpg'} width='100px' borderRadius='lg'/>
            <Box display='flex' p='4' flexDirection='column'>
                <Text as= 'samp' fontSize='xl'>{book.title}</Text>
                <Text color='teal'>{book.first_publish_year}</Text>
                <Link to={'/book/' + book.id}>
                    <Button colorPalette='blue' w='100px' mt='4'>Details</Button>
                </Link>
            </Box>
            <Spacer/>
            <Box display='flex' p='6' mr='20' flexDirection='column'>
                <Center><FaBook/><Badge m='1' p='2' colorPalette='green' fontSize='sm'>{book.number_of_pages_median}</Badge></Center>
                <Center><FaLanguage/><Text m='1'>{book.language?.join(', ')}</Text></Center>
            </Box>
        </Box>
    )
}