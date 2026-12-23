
export const getInitRoundPointsV1=(gridSize)=>{


    const points =  gridSize*gridSize / 2 + gridSize;


    return Math.floor(points);

    //in case it 3 should be 4+3 = 7 in case it's 4 - 8+4 = 12

}