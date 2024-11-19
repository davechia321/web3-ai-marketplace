import React, { useEffect, useMemo, useState } from 'react';
import { ImageSlider } from '../../components';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid2';
import { ContractInfoFeature, ContractInfoFeatures } from './ContractInfo.elements';
import { FormControl, InputLabel, MenuItem, Rating, Select, TextField } from '@mui/material';
import { Button, CustomFormStyle } from '../../globalStyles';
import { motion } from 'framer-motion';
import AIImage1 from '../../images/ai1.webp';
import AIImage2 from '../../images/ai2.webp';
import AIImage3 from '../../images/ai3.webp';
import useAIContract from '../../hooks/useAIContract';
import useMarketplaceContract from '../../hooks/useMarketplaceContract';
import { styledBigInt } from '../../utils';

const defaultdata = {
  price: 10,
  owner: "user"
}

const ContractInfo = () => {
  let { contract_id } = useParams();
  const { AIContracts, getAIContract, subscribe } = useMarketplaceContract();
  const { isLoading, detail } = useAIContract(contract_id);
  const [userContract, setUserContract] = useState("")

  const AIContractInfo = useMemo(() => {
    if (!contract_id) return defaultdata;
    const AIContract = getAIContract(contract_id);
    if (!AIContract) return defaultdata;
    return AIContract;
  }, [contract_id, AIContracts])

  const onSubscribe = async () => {
    subscribe(AIContractInfo, userContract)
  }

  return (
    <Box sx={{
      flexGrow: 1, background: 'white', padding: {
        xs: '20px', // Height for extra small screens
        sm: '40px', // Height for small screens
        md: '50px', // Height for medium screens
        lg: '60px', // Height for large screens
        xl: '70px', // Height for extra large screens
      }
    }}>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 12, md: 7, lg: 7, xl: 7 }}>
          <ImageSlider images={[AIImage1, AIImage2, AIImage3]} />
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 5, lg: 5, xl: 5 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }} // Staggered animation
          >
            <ContractInfoFeatures>
              <ContractInfoFeature>
                <div style={{ fontSize: 'clamp(30px, 5vw, 30px)' }}>{isLoading ? "isLoading" : detail.name}</div>
              </ContractInfoFeature>
              <ContractInfoFeature>
                < div style={{ fontSize: 'clamp(35px, 5vw, 50px)' }}>{styledBigInt(AIContractInfo.price)} ETH</div>
                <div>
                  <Rating name="read-only" value={4} readOnly size='large' sx={{
                    '& .MuiRating-iconEmpty': {
                      color: 'orange' // Change hover star color
                    },
                  }} />
                </div>
              </ContractInfoFeature>
              <ContractInfoFeature>
                <div>{isLoading ? "isLoading" : detail.description}</div>
              </ContractInfoFeature>
              <ContractInfoFeature>
                <div>
                  <TextField
                    sx={{ ...CustomFormStyle, color: 'white', marginTop: '30px' }}
                    required
                    id="outlined-basic"
                    label="contract address"
                    variant="outlined"
                    fullWidth
                    value={userContract}
                    onChange={(e) => { setUserContract(e.target.value) }}
                  />
                  {/* <Grid container spacing={2}>
                    <Grid size={{ xs: 12, sm: 12, md: 5, lg: 5, xl: 5 }}>
                      <FormControl fullWidth sx={{ ...CustomFormStyle, marginTop: '30px' }}>
                        <InputLabel id="demo-simple-select-label">Select period</InputLabel>
                        <Select
                          labelId="demo-simple-select-label"
                          id="demo-simple-select"
                          value={periodMode}
                          label="Select period"
                          onChange={(e) => { setPeriodMode(e.target.value) }}
                        >
                          <MenuItem value={0}>1 month</MenuItem>
                          <MenuItem value={1}>6 months</MenuItem>
                          <MenuItem value={2}>1 year</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>

                  </Grid> */}
                </div>
              </ContractInfoFeature>
              <Button style={{ width: '60%', margin: '30px' }} onClick={onSubscribe}>Subscribe</Button>
            </ContractInfoFeatures>
          </motion.div>
        </Grid>
      </Grid>
    </Box>
  )
}

export default ContractInfo;