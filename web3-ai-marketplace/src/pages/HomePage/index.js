import React from 'react';
import {InfoSection, HowItWorks, Category} from './components'
import { Contracts } from '../../components';

const Home = () => {
    return (
        <div>
            <InfoSection/>
            <h3 style={{textAlign: 'center', marginTop:'100px'}}>Top - Rated Contracts</h3>
            <Contracts/>
            <Category/>
            <HowItWorks/>
        </div>
    )
}

export default Home;