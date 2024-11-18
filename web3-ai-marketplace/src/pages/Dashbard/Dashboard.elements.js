import { Height, Padding } from '@mui/icons-material';
import zIndex from '@mui/material/styles/zIndex';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const ContractInfoInfo = styled.div`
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

export const ContractInfoIcon = styled.div`
  margin: 24px 0;
`;

export const ContractInfoName = styled.h3`
  margin-bottom: 5px;
  font-size: 24px;
`;
export const ContractInfoDescription = styled.div`
  font-size: 14px;
  width : 100%;
  margin-bottom: 24px;
`;

export const ContractInfoFeatures = styled.ul`
  margin: 5px 0 5px;
  list-style: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #a9b3c1;
`;

export const ContractInfoFeature = styled.li`
    display: flex;
    border-bottom : 1px solid gray;
    width : 80%;
    padding : 20px;
    justify-content: space-between;
    align-items: center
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