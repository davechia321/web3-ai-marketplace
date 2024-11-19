import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import GlobalStyles from './globalStyles'
import { Navbar, Footer } from './components';
import Home from './pages/HomePage';
import { ThirdwebProvider } from '@thirdweb-dev/react';
// import Market from './pages/Market';
import ContractInfo from './pages/ContractInfo/ContractInfo';
import Dashboard from './pages/Dashbard/Dashboard';
import { GlobalContextProvider } from './context';
import Market from './pages/Market/Market';

const phronAI = {
  // Required information for connecting to the network
  chainId: 7744, // Chain ID of the network
  rpc: ["https://testnet.phron.ai"], // Array of RPC URLs to use

  // Information for adding the network to your wallet (how it will appear for first time users) === \\
  // Information about the chain's native currency (i.e. the currency that is used to pay for gas)
  nativeCurrency: {
    decimals: 18,
    name: "PHRON",
    symbol: "PHR",
  },
  shortName: "PHRON", // Display value shown in the wallet UI
  slug: "PHRON",
  testnet: true, // Boolean indicating whether the chain is a testnet or mainnet
  chain: "PHRON AI", // Name of the network
  name: "PHRON AI", // Name of the network
};

function App() {
  return (
    <ThirdwebProvider activeChain={phronAI}  >
      <GlobalContextProvider>
        <Router>
          <GlobalStyles />
          <Navbar />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/market' element={<Market/>} />
            <Route path='/market/:contract_id' element={<ContractInfo />} />
            <Route path='/dashboard' element={<Dashboard />} />
          </Routes>
          <Footer />
        </Router>
      </GlobalContextProvider>
    </ThirdwebProvider>
  );
}

export default App;
