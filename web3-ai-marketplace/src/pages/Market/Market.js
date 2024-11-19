import React from 'react';
import { Contracts, MarketHeader } from '../../components';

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