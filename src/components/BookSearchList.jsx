import {useEffect, useState} from 'react';
import {useParams} from 'react-router';
import * as API from '../service/data';
import loading from '../img/loading-icon.gif'
import {Flex, Image, Heading, Center} from '@chakra-ui/react'
import {BookItem} from '../components/BookItem'

export function BookSearchList() {
    let params = useParams();
    const [book, setBook] = useState([]);
    useEffect(() => {
        API.getBookSearch(params.word).then(setBook);
    }, [params.word]);

    return (
        <>
        <Heading as='h1' size='xl'> Resultado de la búsqueda: {params.word}</Heading>
        {book.length == 0 ?(<Center><Image src={loading}/></Center>):
        ( <section>
            <Flex direction='column'>
                {book.map(data => (
                    <BookItem key={data.key} id={data.key.split('/').pop()} {...data} />
                ))}
            </Flex>
        </section>
        )}
        </>
    )
}