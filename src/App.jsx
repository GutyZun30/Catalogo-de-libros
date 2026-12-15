import {Header} from './components/Header'
import {BookList} from './components/BookList'
import {BookSearchList} from './components/BookSearchList'
import {BookDetail} from './components/BookDetail'
import {Routes, Route} from 'react-router'
import {Box} from '@chakra-ui/react'


function App() {
  return (
    <>
      <Header />
      <Box ml="15%" mr="15%" mt="50px">
        <Routes>
          <Route path="/" element={<BookList />} />
          <Route path="/search/:word" element={<BookSearchList />} />
          <Route path="/book/:id" element={<BookDetail />} />
        </Routes>
      </Box>
    </>
  )
}

export default App
