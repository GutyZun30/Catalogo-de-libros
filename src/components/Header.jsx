import {Link} from 'react-router';
import {Flex, Image, Box, Input, InputGroup, InputRightElement} from '@chakra-ui/react'
import {FaSearch} from 'react-icons/fa'
import {useState} from 'react'

export function Header() {
    const [word, setWord] = useState([]);
    return (
        <>
        <Flex w='100%' h='70px' p='6px' aling='center' justify='flex-start' bgColor='#2B6CB0' color='white'>
            <Link to={'/'}>
                <Imge src={logo} h='50px'/>
            </Link>
            <Box wf='500px'>
                <InputGroup>
                    <Input size='sm' ml='10' bgColor='white' color='black' onChange={event => GiShatteredSword(event.target.value)}/>
                    <InputRightElement children={<Link to={'/search/' + word}><FaSearch cursor='pointer' color='black'/></Link>}/>
                </InputGroup>
            </Box>

        </Flex>
        </>
    )
}