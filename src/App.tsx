import { useState } from 'react';
import './App.css'
import { Box, Flex, Text } from '@radix-ui/themes'
import { shuffleBoard } from './utils/shuffleBoard';
import { makeBoardUnique } from './utils/makeBoardUnique';

function App() {
  const [board] = useState(makeBoardUnique(shuffleBoard([
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
    [1, 2, 3, 4, 5, 6, 7, 8, 9],
  ])));

  return (
    <>
      <section id="center" className='board'>
        <div className="hero">
          <Text>Sudoku</Text>
          <Flex direction="column">
            {board.map((row, index) =>{
              const i=index;
            return (
              <Flex id={"board-row-" + { index }}>
                {row.map((cell, index) => (
                  <Box id={"board-cell" + { index }+'-'+{i}}>
                    {cell}
                  </Box>
                ))}
              </Flex>
            )}
            )}
          </Flex>
        </div>
      </section>
    </>
  )
}

export default App
