import type { Array9Lenght } from "../types/Array9Lenght";

 export function shuffleRow(item9array:Array9Lenght){
    if(item9array.length!==9) {
      console.log('array item is not 9 but:',item9array.length)
      throw new Error
    }

    const row:Array9Lenght = [...item9array];

    for (let i=0; i<row.length; i++){
      const temp = row[i];
      let randomIndex = Math.floor(Math.random()*10);
      if(randomIndex===row.length){
        --randomIndex;
      }
      console.log(randomIndex)
      row[i]=row[randomIndex];
      row[randomIndex]=temp;
    }

    console.log(row)
    return row;
  }