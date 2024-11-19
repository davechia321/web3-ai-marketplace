import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ContractCardInfo,
  ContractCardFeatures,
  ContractCardFeature,
  ContractCardName,
  ContractCardDescription,
  Img,
  Span
} from './ContractCard.elements';
import { Avatar, CardMedia, Rating } from '@mui/material';
import AIImage from '../../images/ai1.webp';
import bitcoinAvatar from '../../images/bitcoin_avatar.webp';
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
        {isLoading ? "isLoading" : styledString(detail.description, 90)}
      </ContractCardDescription>
      <ContractCardFeatures>
        <ContractCardFeature>
          <Rating name="read-only" value={4} readOnly size='small' sx={{
            '& .MuiRating-iconFilled': {
              color: 'black', // Change hover star color
            },
            '& .MuiRating-iconEmpty': {
              color: 'black', // Change hover star color
            },
          }} />
          <span>{654}</span>
        </ContractCardFeature>
        <ContractCardFeature>
          <Avatar src={bitcoinAvatar} />
          <Span>${styledBigInt(data.price)} ETH / month</Span>
          </ContractCardFeature>
      </ContractCardFeatures>
    </ContractCardInfo>
  );
}

export default ContractCard;