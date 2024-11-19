import React from 'react';
import { motion } from 'framer-motion';
import { IconContext } from 'react-icons/lib';
import {
  BackgroundDiv,
  CategorySection,
  CategoryWrapper,
  DescriptionDiv
} from './Category.elements';
import Grid from '@mui/material/Grid2';
import { Button } from '../../../../globalStyles';

const categoryData = [
  {
    name :'Fiance & Market Analytics',
    description : 'Gain Insights into stock and crypto markets.',
    img : require ('../../../../images/category1.webp'),
    color : 'black'
  },
  {
    name :'Natural Language Processing',
    description : 'Unlock sentiment analysis chatbots, and more.',
    img : require ('../../../../images/category2.webp'),
    color : 'black'
  },
  {
    name :'Predective Analytics',
    description : 'Leverage predictive tools for sales, marketing and operations.',
    img : require ('../../../../images/category3.webp'),
    color : 'white'
  }
]

const Category = () => {
  return (

    <IconContext.Provider>
      <CategorySection>
        <CategoryWrapper>
          <h3>Categories</h3>
          <Grid sx={{ width: '80%', marginTop:'50px' }} container spacing={{ xs: 2, md: 5 }}>
            {
              categoryData.map((item, index) =>(
                <Grid key={index} size={{ xs: 12, sm: 12, md: 12, lg: 4, xl: 4 }}>
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }} // Staggered animation
                  >
                    <BackgroundDiv backgroundImage = {item.img}>
                      <DescriptionDiv color = {item.color}>
                        {item.description}
                      </DescriptionDiv>
                      <Button>{item.name}</Button>
                    </BackgroundDiv>
                  </motion.div>
              </Grid>
              ))
            }
          </Grid>
        </CategoryWrapper>
      </CategorySection>
    </IconContext.Provider>
  );
}

export default Category;