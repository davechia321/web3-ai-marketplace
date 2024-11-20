import React from 'react';
import { Contracts} from '../../components';
import {MarketHeader} from './components';
const Market = () => {
  const handleStateChange = () => { };
  return (
    <>
      <MarketHeader onPageStateChange={handleStateChange} />
      <Contracts/>
    </>
  )
}

export default Market;