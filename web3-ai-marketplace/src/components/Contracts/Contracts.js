import React from 'react';
import { motion } from 'framer-motion';
import { IconContext } from 'react-icons/lib';
import {
  TopContractsSection,
  TopContractsWrapper,
} from './Contracts.elements';
import Card from '../ContractCard/ContractCard';
import Grid from '@mui/material/Grid2';
import useMarketplaceContract from '../../hooks/useMarketplaceContract';

const Contracts = () => {
  const { AIContracts } = useMarketplaceContract();
  return (

    <IconContext.Provider value={{ color: '#a9b3c1', size: 64 }}>
      <TopContractsSection>
        <TopContractsWrapper>
          <Grid sx={{ width: '80%' }} container spacing={{ xs: 2, md: 3 }}>
            {AIContracts.map((item, index) => (
              <Grid key={index} size={{ xs: 12, sm: 12, md: 6, lg: 3, xl: 3 }}>
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }} // Staggered animation
                >
                  <Card data={item} />
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </TopContractsWrapper>
      </TopContractsSection>
    </IconContext.Provider>
  );
}

export default Contracts;