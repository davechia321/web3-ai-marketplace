import { Link } from 'react-router-dom';
import styled from 'styled-components';

export const TopContractsSection = styled.div`
    color: #fff;
    padding: 50px 50px;
    background: ${({lightBg}) => (lightBg ? '#fff' : '#101522')};
  
`;

export const TopContractsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0 auto;
  @media screen and (max-width: 960px) {
    margin: 0 30px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
`;


