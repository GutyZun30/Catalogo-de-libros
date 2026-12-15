import {useParams} from 'react-router';
import * as API from '../service/data';
import loading from '../img/loading-icon.gif'
import {Flex, Image, Heading, Center, Section} from '@chakra-ui/react'
import {BookItem} from '../components/BookItem'

export function BookSearchList() {
    let params = useParams();
    const [book, setBook] = useState([]);
    useEffect(() => {
        API.getBookSearch(params.word).then(setBook);
    }, [book]);

    return (
        <>
        <Heading as='h1' size='xl'> Resultado de la búsqueda: {params.word}</Heading>
        {book.lenght == 0 ?(<Center><Image src={loading}/></Center>):
        ( <Section>
            <Flex direction='column'>
                {book.map(data => (
                    <DataItem key={book.id} {...book}/>
                ))}
            </Flex>
        </Section>
        )}
        </>
    )
}