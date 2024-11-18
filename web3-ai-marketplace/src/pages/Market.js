import React from 'react';
import { MarketHeader, Contracts } from '../components';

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