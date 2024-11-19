import * as React from 'react';
import Stack from '@mui/material/Stack';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import SettingsIcon from '@mui/icons-material/Settings';
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import VideoLabelIcon from '@mui/icons-material/VideoLabel';
import { CustomConnector } from './HowItWorks.elements';

const steps = [
    {
      label : 'Browse AI Contracts',
      color1 : '#A8B8F7',
      color2 : '#BBC9FF'
    },
    {
      label : 'Subscribe and Access',
      color1 : '#6A84E5',
      color2 : '#97AAF3'
    },
    {
      label : 'Get AI-Powered Insights',
      color1 : '#8B7BEB',
      color2 : '#A497F3'
    },
    {
      label :"Leave Feedback",
      color1 : '#6353C7',
      color2 : '#7766E0'
    }
  ];

const HowItWorks = () => {
  return (
    <Stack spacing={4}>
      <h3 style={{textAlign: 'center', marginTop:'50px', marginBottom:'70px' }}>How It Works</h3>
      <Stepper nonLinear alternativeLabel connector={<CustomConnector/>}>
        {steps.map((item) => (
          <Step sx={{
            '& .MuiStepIcon-root': {
              border: `4px solid ${item.color2}`, // Add border to the step circle
              borderRadius: '50%', // Make it circular
              backgroundColor: `${item.color1}`, // Circle background color
              color: 'transparent', // Hide the default icon color
              width: '50px', // Set width for the circle
              height: '50px', // Set height for the circle
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            },
            '& .MuiStepLabel-root': {
              textAlign: 'center',
              color: 'white', // Set label color
            },
          }} key={item} active>
            <StepLabel>
              <span style={{fontSize: '1rem', textAlign: 'center',}}>
                {item.label}
              </span></StepLabel>
          </Step>
        ))}
      </Stepper>
    </Stack>
  );
}
export default HowItWorks;