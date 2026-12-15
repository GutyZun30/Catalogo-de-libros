import * as API from '../service/data';
import { useEffect, useState } from 'react';
import { BookItem } from '../components/BookItem'
import { Flex, Image, Center} from '@chakra-ui/react';
import loading from '../img/loading-icon.gif'

export function BookList() {
    const [books, setBooks] = useState ([]);

    useEffect(() => {
        API.getData().then(setBooks);
    }, [])
    return (
        <>
            {books.length == 0 ? (<Center><Image src={loading}/></Center>) :(
            <section>
                <Flex drirection='column'>
                {
                    data.map(data =>(
                        <BookItem key={data.id} {...data} />
                    ))
                }
                </Flex>
            </section>
            )}
        </>
    )
}