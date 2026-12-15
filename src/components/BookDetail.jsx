import * as API from '../service/data'
import {useParams} from 'react-router';
import {useEffect, useState} from 'react';
import {Box,Flex, Center, Image} from '@chakra-ui/react'
import loading from '../img/loading-icon.gif'

export function BookDetail() {
    let params = useParams();
    const {book, setBook} = useState([]);

    useEffect(() => {
        API.getBookDetail(params.bookid).then(setBook);
    }, [book]);

    return (
        <Box mt='50'>
                <Box mt='6' borderWidth='1px' borderRadus='1g' p='6'>
                    {!data[0]?(<Center><Image src={loading}/></Center>):(
                    <>
                     <Flex mb='2'>
                        <Box w='20%' color='gray.400'>Title</Box>
                        <Box w='80%'>{book[0].title}</Box>
                     </Flex>
                     <Flex mb='2'>
                        <Box w='20%' color='gray.400'>Author</Box>
                        <Box w='80%'>{book[0].author}</Box>
                     </Flex>
                     <Flex mb='2'>
                        <Box w='20%' color='gray.400'>Publisher</Box>
                        <Box w='80%'>{data[0].publisher}</Box>
                     </Flex>
                     <Flex mb='2'>
                        <Box w='20%' color='gray.400'>Publisher Date</Box>
                        <Box w='80%'>{data[0].publisher_date}</Box>
                     </Flex>
                     <Flex mb='2'>
                        <Box w='20%' color='gray.400'>Pages</Box>
                        <Box w='80%'>{book[0].pages}</Box>
                     </Flex>
                     <Flex mb='2'>
                        <Box w='20%' color='gray.400'>Languages</Box>
                        <Box w='80%'>{book[0].languages}</Box>
                     </Flex>
                     <Flex mb='2'>
                        <Box w='20%' color='gray.400'>Categories</Box>
                        <Box w='80%'>{book[0].categories.map(categorie =>(categorie.name+" "))}</Box>
                     </Flex>
                     <Flex mb='2'>
                        <Box w='20%' color='gray.400'>Link</Box>
                        <Box w='80%'><a href={book[0].url_download} target='_blank'></a></Box>
                     </Flex>
                     <Flex mb='2'>
                        <Box w='20%' color='gray.400'>Link</Box>
                        <Box w='80%'>{book[0].content}</Box>
                     </Flex>
                     <Center>
                        <Image src={book[0].cover} widht='300px' borderRadius='lg' mt='6'/>
                     </Center>
                    </>
                    )}
                </Box>
            </Box>
    )
}