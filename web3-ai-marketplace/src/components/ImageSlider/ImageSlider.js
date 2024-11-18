import React from 'react';
import { Slide } from 'react-slideshow-image';
import 'react-slideshow-image/dist/styles.css';
import { IamgeDiv } from './ImageSlider.elements';
import { HamburgerIcon } from '../Navbar/Navbar.elements';
import Grid from '@mui/material/Grid2';
import { Box } from '@mui/material';
const ImageSlider = ({images}) => {
    return (
            <div>
                <Slide arrows = {false}>
                
                {
                    images.map((item) => (
                        // <IamgeDiv>
                        //     <div style={{ 'backgroundImage': `url(${item})` }}>
                        //     </div>
                        // </IamgeDiv>
                        <Box
                            sx={{
                                height: {
                                    xs: '150px', // Height for extra small screens
                                    sm: '200px', // Height for small screens
                                    md: '300px', // Height for medium screens
                                    lg: '400px', // Height for large screens
                                    xl: '500px', // Height for extra large screens
                                },
                            }}
                            >
                            <div style={{ backgroundImage: `url(${item})`, backgroundSize: 'contain', backgroundPosition:'center', backgroundRepeat : 'no-repeat', width : '100%', height : '100%'}}>
                            </div>
                        </Box>))
                }
            </Slide>
        </div>
    );
};

export default ImageSlider;