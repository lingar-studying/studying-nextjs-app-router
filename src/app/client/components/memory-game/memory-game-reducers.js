import {getInitRoundPointsV1} from "@/app/client/components/memory-game/various-game-calculations";

export const gameReducer = (state, action) => {
    switch (action.type) {
        case "START_GAME":
            return {
                ...state,
                gameRunning: true
            };
        case "START_NEXT_ROUND":

            return {
                ...state,
                roundRunning: true,
                gridSize: state.gridSize+1,
                level: state.level+1

            };

        case "WAITING_APPROVAL": {

        }
        case "ROUND_RUNNING": {

        }
        case "ROUND_FINISHED": {
            console.log("finished game");

            const newState = { roundRunning: false};
            if(action.payload.isSuccess){
                newState.lastRoundPoints = action.payload.roundPoints;

            }
            return {
                ...state,
                ...newState
            }
            //
            // return {
            //     ...state,
            //     roundRunning: false
            // }
        }
        case "FINISH_GAME": {
            return {
                ...state,
                gameRunning: false

            }
        }

        case "ADD_POINTS": {
            console.log("finished game");

            const newState = { gamePoints: state.gamePoints + state.lastRoundPoints,
            lastRoundPoints: 0};

            return {
                ...state,
                ...newState
            }
        }
        default:
            return state;


    }

}

export const roundReducer = (state, action) => {
    switch (action.type) {

        case "START_ROUND":

            const points =  getInitRoundPointsV1(action.payload.gridSize)
            return {
                ...state,
                roundPoints: points

            };
        case "START_QUEUE":
            return {
                ...state,
                queueRunning: true,
                freeze: false
            };
        case "FINISH_QUEUE":{

        }
        case "SUCCESS_FINISH_ROUND": {
            console.log("success round");
            return {
                ...state,
                roundRunning: false,
                freeze: false,
                queueRunning: false
            };

        }
        case "FAILURE_ROUND": {//currently not in use
            // console.log("failure round");
            // return ;
        }
        case "SUCCESS_CHOICE": {
            console.log("success CHOICE");
            return {...state, roundPoints: state.roundPoints + state.pointPerQueue, queueRunning: false, freeze: true};
        }
        case "FAILURE_CHOICE": {

            console.log("failure CHOICE");

            return {
                ...state,
                roundPoints: state.roundPoints-1,
                freeze: true,
                queueRunning: false
            }
        }
        default:
            return state;


    }

}