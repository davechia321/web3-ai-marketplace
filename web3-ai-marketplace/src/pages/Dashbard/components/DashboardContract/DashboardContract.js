import React, { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid2';
import { ContractInfoFeature, ContractInfoFeatures, ModalStyle, VisuallyHiddenInput } from './DashboardContract.elements';
import { TextField } from '@mui/material';
import { CustomFormStyle } from '../../../../globalStyles';
import Button from '@mui/material/Button';
import { motion } from 'framer-motion';
import { AIOracleContract, marketplaceContract } from '../../../../blockchain';
import { useSigner } from '@thirdweb-dev/react';
import { ethers } from 'ethers';
import useMarketplaceContract from '../../../../hooks/useMarketplaceContract';
const DashboardContract = ({ onClose }) => {
  const signer = useSigner();
  const { updateAIContracts } = useMarketplaceContract();

  const [name, setName] = useState();
  const [description, setDescription] = useState();
  const [price, setPrice] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState("Upload");

  const deployContract = async () => {
    return await AIOracleContract.deploy(signer, name, description)
  }

  const setAccessController = async (aIContract) => {
    const tx = await aIContract.setAccessController(marketplaceContract.address);
    await tx.wait();
  }

  const registerToMarketplace = async (aIContract) => {
    const tx = await marketplaceContract.connect(signer).registerOracle(aIContract.address, ethers.utils.parseUnits(String(price)));
    await tx.wait();
  }

  const uploadContract = async () => {
    try {
      setIsLoading(true);
      if (!signer) throw new Error("please connect wallet");

      setStatus("Deploying contract...");
      const newAIContract = await deployContract();

      setStatus("Setting AccessController...");
      await setAccessController(newAIContract);

      setStatus("register To Marketplace...");
      await registerToMarketplace(newAIContract);

      updateAIContracts();
      setIsLoading(false);
      setStatus("Upload");
    } catch (error) {
      setIsLoading(false);
      setStatus("Upload")
      console.log("uploadContract error", error.message);
    }
    onClose();
  }

  return (
    <Box sx={{ borderRadius: '20px', border: '2px, solid, white', flexGrow: 1, background: '#121212', padding: '10px' }}>
      <Grid container spacing={2}>

        <Grid size={12}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }} // Staggered animation
          >
            <ContractInfoFeatures>
              <ContractInfoFeature>
                <div>
                  <TextField
                    sx={{ ...CustomFormStyle, marginTop: '30px' }}
                    required
                    id="outlined-basic"
                    label="Name"
                    variant="outlined"
                    fullWidth
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <TextField
                    rows={4}
                    multiline
                    sx={{ ...CustomFormStyle, marginTop: '30px' }}
                    required
                    id="outlined-basic"
                    label="Description"
                    variant="outlined"
                    fullWidth
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                  <TextField
                    sx={{ ...CustomFormStyle, color: 'white', marginTop: '30px' }}
                    required id="outlined-basic"
                    label="Price"
                    variant="outlined"
                    fullWidth
                    type='number'
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </div>
              </ContractInfoFeature>
              <Button style={{ width: '60%', margin: '30px' }} onClick={uploadContract} disabled={isLoading}>{status}</Button>
            </ContractInfoFeatures>
          </motion.div>
        </Grid>
      </Grid>
    </Box>
  )
}

export default DashboardContract;