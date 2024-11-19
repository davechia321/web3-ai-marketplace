import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const ContractCardInfo = styled.div`
  display: flex;
  flex-direction: column;
  padding: 24px;
  align-items: left;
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
  margin-top : 20px;
  font-size: 14px;
  width : 100%;
  margin-bottom : 20px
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
  display: flex; /* Enable flexbox */
  width : 100%;
  justify-content: space-between; /* Space between the children */
  align-items: center;
  margin-bottom : 10px;
`;
export const Img = styled.img`
  padding-right: 0;
  width : 100%;
  height : auto;
  border: 0;
  max-width: 100%;
  vertical-align: middle;
  display: inline-block;
`;
export const Span = styled.span`
  color : #713FC0;
`;