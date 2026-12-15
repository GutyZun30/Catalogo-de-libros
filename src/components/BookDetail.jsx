import * as API from '../service/data'
import {useParams} from 'react-router';
import {useEffect, useState} from 'react';
import {Box,Flex, Center, Image} from '@chakra-ui/react'
import loading from '../img/loading-icon.gif'

export function BookDetail() {
    let params = useParams();
    const [book, setBook] = useState([]);

    useEffect(() => {
        API.getBookDetail(params.id).then(setBook);
    }, [params.id]);

    return (
        <Box mt='50'>
                <Box mt='6' borderWidth='1px' borderRadius='1g' p='6'>
                    {!book[0]?(<Center><Image src={loading}/></Center>):(
                    <>
                     <Flex mb='2'>
                        <Box w='20%' color='gray.400'>Title</Box>
                        <Box w='80%'>{book[0].title}</Box>
                     </Flex>
                     <Flex mb='2'>
                        <Box w='20%' color='gray.400'>Author</Box>
                        <Box w='80%'>{book[0].author_name?.join(', ')}</Box>
                     </Flex>
                     <Flex mb='2'>
                        <Box w='20%' color='gray.400'>Publisher</Box>
                        <Box w='80%'>{book[0].publisher?.join(', ')}</Box>
                     </Flex>
                     <Flex mb='2'>
                        <Box w='20%' color='gray.400'>Publisher Date</Box>
                        <Box w='80%'>{book[0].first_publish_year}</Box>
                     </Flex>
                     <Flex mb='2'>
                        <Box w='20%' color='gray.400'>Pages</Box>
                        <Box w='80%'>{book[0].number_of_pages_median}</Box>
                     </Flex>
                     <Flex mb='2'>
                        <Box w='20%' color='gray.400'>Languages</Box>
                        <Box w='80%'>{book[0].language?.join(', ')}</Box>
                     </Flex>
                     <Flex mb='2'>
                        <Box w='20%' color='gray.400'>Categories</Box>
                        <Box w='80%'>{book[0].subject?.map(categorie =>(categorie+" "))}</Box>
                     </Flex>
                     <Flex mb='2'>
                        <Box w='20%' color='gray.400'>Link</Box>
                        <Box w='80%'><a href={'https://openlibrary.org/works/' + params.id} target='_blank'>Ver en Open Library</a></Box>
                     </Flex>
                     <Flex mb='2'>
                        <Box w='20%' color='gray.400'>Primera frase</Box>
                        <Box w='80%'>{book[0].first_sentence?.[0]}</Box>
                     </Flex>
                     <Center>
                        <Image src={'https://covers.openlibrary.org/b/id/' + book[0].cover_i + '-M.jpg'} width='300px' borderRadius='lg' mt='6'/>
                     </Center>
                    </>
                    )}
                </Box>
            </Box>
    )
}