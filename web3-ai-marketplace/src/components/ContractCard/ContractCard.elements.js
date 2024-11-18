import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const ContractCardInfo = styled.div`
  display: flex;
  flex-direction: column;
  height: 330px;
  padding: 24px;
  align-items: center;
  border-radius : 20px;
  border : 2px solid white;
    cursor : pointer;

  &:hover {
    transform: scale(1.06);
    transition: all 0.3s ease-out;
  }
`;

export const ContractCardIcon = styled.div`
  margin: 24px 0;
`;

export const ContractCardName = styled.h3`
  margin-bottom: 5px;
  font-size: 20px;
`;
export const ContractCardDescription = styled.div`
  font-size: 14px;
  width : 100%;
  margin-bottom: 24px;
`;

export const ContractCardFeatures = styled.ul`
  margin: 5px 0 5px;
  list-style: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #a9b3c1;
`;

export const ContractCardFeature = styled.li`
`;
export const Img = styled.img`
  padding-right: 0;
  width : 100%;
  height : 100px;
  border: 0;
  max-width: 100%;
  vertical-align: middle;
  display: inline-block;
`;