'use client'
import {iconsStore, TPM} from "@/app/client/components/memory-game/constant-memory-game";
import {useEffect, useState} from "react";

const useCardList = (gridLength, clientDispatcher, queueRunning) => {

    //my lovely states:
    const [cardList, setCardList] = useState([]);

    const [selectedCard, setSelectedCard] = useState(null);

    const [seconds, setSeconds] = useState(TPM);
    const initCardList = () => {
        let length = (gridLength * gridLength);
        if (length % 2 != 0) {
            length -= 1;
        }

        let storeSize = iconsStore.length;


        //we need to take length randoms from 5 numbers
        //length is predefined propery for array.from

        const sortingArray = Array.from({length: storeSize}, () => Math.random());

        const cardTypes = Array.from({length: storeSize}, (_, i) => i)
            .sort((a, b) => sortingArray[a] - sortingArray[b])
            .slice(0, length / 2);

        console.log("card type for " + length + " length:\n" + cardTypes);
        const funcCardList = [];

        for (let c of cardTypes) {
            const card1 = {
                iconIndex: c,
                isFlipped: false,
                key: c + "A"

            };

            funcCardList.push(card1);
            const card2 = {...card1};
            card2.key = c + "B";
            funcCardList.push(card2);
        }

        console.log("func card list - ", funcCardList)

        //shuffle
        for (let i = funcCardList.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [funcCardList[i], funcCardList[j]] = [funcCardList[j], funcCardList[i]];
        }

        console.log("func card list - after shuffle ", funcCardList)

        setCardList(funcCardList);


    }

    //common logic for failure queue
    const onFailureQueue = () => {
        clientDispatcher?.failureQueue();
        resetTimer();
        const snd2 = new Audio("data:audio/wav;base64,UklGRlQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YTAAAAAAAP8A/wAAAP8AAP8AAP8AAP8AAP8AAP8AAP8AAP8AAP8AAP8A");
        snd2.play();
    }


    //in case only one selected or zero
    const hideOneSelected = () => {

        // I don't want it to happen with delay but immediately
        //run only if selected card not null
        if (selectedCard) {
            setCardList(prev => prev.map(cardItem => cardItem.key === selectedCard.key ? {
                ...cardItem,
                isFlipped: false
            } : cardItem));
            setSelectedCard(null);

        }


        clientDispatcher?.startQueue();
    }


    const resetTimer = () => setSeconds(TPM);


    //Effects
    useEffect(() => {
        console.log("interval effect")
        if (!queueRunning) return;
        const invl = setInterval(() => {
            console.log("interval")
            setSeconds(updatedSeconds => updatedSeconds - 1);
        }, 1000);

        return () => clearInterval(invl);
    }, [queueRunning]);

    useEffect(()=>{

        if(seconds<=0){
            onFailureQueue();

            hideOneSelected();
        }

    },[seconds]);

    useEffect(() => {

        initCardList();
    }, [gridLength]);
    console.log("cards item = ", cardList)

//functions:
    const selectCard = (card) => {
        let updatedList = cardList.map(cardItem => cardItem.key === card.key ? {
            ...cardItem,
            isFlipped: true
        } : cardItem);
        setCardList(updatedList);

        // const indexOf = cardList.findIndex(item => item.key === card.key);
        if (!selectedCard) {
            const snd = new Audio("data:audio/wav;base64,UklGRlQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YTAAAAAAAP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A");
            snd.play();
            setSelectedCard(card)
        } else {//case of 2nd choice
            //case of failure

            onFailureQueue();
            if (selectedCard.iconIndex !== card.iconIndex) {


                setTimeout(() => {

                    setCardList(prev => prev.map(cardItem => cardItem.key === card.key || cardItem.key === selectedCard.key ? {
                        ...cardItem,
                        isFlipped: false
                    } : cardItem));

                    setSelectedCard(null);

                    clientDispatcher?.startQueue();
                }, 2000);

            } else {//success case

                // setCardList(prev => prev.map(cardItem => cardItem.key === selectedCard.key ? {...cardItem, isFlipped: true} : cardItem));
                setSelectedCard(null);

                clientDispatcher?.successQueue();

                //checking if all flipped
                const allFlipped = updatedList.every(i => i.isFlipped === true);

                console.log("card list = ", updatedList);
                if (allFlipped) clientDispatcher?.successFinishRound();
                else {
                    setTimeout(() => {
                        resetTimer();
                        clientDispatcher?.startQueue();
                    }, 1000);
                }


                const snd3 = new Audio("data:audio/wav;base64,UklGRlAAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YTAAAAAAAP8AAP8A/wD/AP8A/wD/AP8A/////wAAAP8A/wD/AP8A");
                snd3.play();

            }

        }

    }

//outcome
    return {cardList, selectCard, seconds};


}

export default useCardList;