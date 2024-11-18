import * as React from 'react';
import PropTypes from 'prop-types';
import Stack from '@mui/material/Stack';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import SettingsIcon from '@mui/icons-material/Settings';
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import VideoLabelIcon from '@mui/icons-material/VideoLabel';

const steps = [
    {
      label : 'Browse AI Contracts',
      icon : <SettingsIcon/>
    },
    {
      label : 'Subscribe and Access',
      icon : <GroupAddIcon />
    },
    {
      label : 'Get AI-Powered Insights',
      icon : <GroupAddIcon />
    },
    {
      label :"Leave Feedback",
      icon : <VideoLabelIcon/>
    }
  ];

const HowItWorks = () => {
  return (
    <Stack sx={{ width: '100%', backgroundColor : '#101522'}} spacing={4}>
      <h1 style={{ color: '#fff', fontSize: '2.5rem', textAlign: 'center', marginBottom:'70px' }}>How It Works</h1>
      <Stepper nonLinear alternativeLabel>
        {steps.map((item) => (
          <Step sx={{color : 'white'}} key={item} active>
            <StepLabel>
              <span style={{ color: '#fff', fontSize: '1rem', textAlign: 'center',}}>
                {item.label}
              </span></StepLabel>
          </Step>
        ))}
      </Stepper>
    </Stack>
  );
}
export default HowItWorks;