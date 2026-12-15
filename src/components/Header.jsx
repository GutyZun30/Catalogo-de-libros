import {Link} from 'react-router';
import {Flex, Image, Box, Input, InputGroup} from '@chakra-ui/react'
import {FaSearch} from 'react-icons/fa'
import {useState} from 'react'
import logo from '../img/logo.png'

export function Header() {
    const [word, setWord] = useState('');
    return (
        <>
        <Flex w='100%' h='70px' p='6px' align='center' justify='flex-start' bgColor='#2B6CB0' color='white'>
            <Link to={'/'}>
                <Image src={logo} h='50px'/>
            </Link>
            <Box w='500px'>
                <InputGroup endElement={<Link to={'/search/' + encodeURIComponent(word)}><FaSearch cursor='pointer' color='black'/></Link>}>
                    <Input size='sm' ml='10' bgColor='white' color='black' onChange={event => setWord(event.target.value)}/>
                </InputGroup>
            </Box>

        </Flex>
        </>
    )
}