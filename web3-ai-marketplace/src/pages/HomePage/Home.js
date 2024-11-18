import React from 'react';
import { HowItWorks, InfoSection,Contracts,  } from '../../components';
import { homeObjOne,homeObjThree} from './Data';
import { ConnectWallet } from '@thirdweb-dev/react';

const Home = () => {
    return (
        <>
            <InfoSection {...homeObjOne} />
            <Contracts data = {homeObjThree}/>
            <HowItWorks/>
        </>
    )
}

export default Home;