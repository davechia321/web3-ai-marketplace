import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ContractCardInfo,
  ContractCardFeatures,
  ContractCardFeature,
  ContractCardName,
  ContractCardDescription,
  Img
} from './ContractCard.elements';
import { CardMedia, Rating } from '@mui/material';
import AIImage from '../../images/ai1.webp';
import useAIContract from '../../hooks/useAIContract';
import { styledBigInt, styledString } from '../../utils';

const ContractCard = ({ data }) => {
  const navigate = useNavigate();
  const { isLoading, detail } = useAIContract(data.oracle)

  return (
    <ContractCardInfo onClick={() => { navigate(`/market/${data.oracle}`) }}>
      <ContractCardName>
        {isLoading ? "isLoading" : styledString(detail.name, 15)}
      </ContractCardName>
      <Img src={AIImage} />
      <ContractCardDescription>
        {isLoading ? "isLoading" : styledString(detail.description, 100)}
      </ContractCardDescription>
      <ContractCardFeatures>
        <ContractCardFeature>
          <Rating name="read-only" value={4} readOnly size='small' sx={{
            '& .MuiRating-iconEmpty': {
              color: 'orange', // Change hover star color
            },
          }} />
        </ContractCardFeature>
        <ContractCardFeature>${styledBigInt(data.price)} per month</ContractCardFeature>
      </ContractCardFeatures>
    </ContractCardInfo>
  );
}

export default ContractCard;