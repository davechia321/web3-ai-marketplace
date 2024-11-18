import { Padding } from '@mui/icons-material';
import styled, { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    font-family: 'Source Sans Pro', sans-serif;
}
* {
  scrollbar-width: thin;
  scrollbar-color: rgba(155, 155, 155, 0.5) transparent;
}
*::-webkit-scrollbar {
  width: 0.5px;
}
*::-webkit-scrollbar-track {
  background: transparent;
}
*::-webkit-scrollbar-thumb {
  background: rgba(155, 155, 155, 0.5);
  border-radius: 20px;
  border: transparent;
}
`;


export const Container = styled.div`
  z-index: 1;
  width: 100%;
  max-width: 1300px;
  margin-right: auto;
  margin-left: auto;
  padding-right: 30px;
  padding-left: 30px;
  @media screen and (max-width: 991px) {
    padding-right: 30px;
    padding-left: 30px;
  }
`;

export const Button = styled.button`
  border-radius: 4px;
  background: ${({ primary }) => (primary ? '#4B59F7' : '#0467FB')};
  white-space: nowrap;
  padding: ${({ big }) => (big ? '12px 64px' : '10px 20px')};
  color: #fff;
  font-size: ${({ fontbig }) => (fontbig ? '20px' : '16px')};
  outline: none;
  border: none;
  cursor: pointer;
  &:hover {
    transition: all 0.3s ease-out;
    background: #fff;
    background-color: ${({ primary }) => (primary ? '#0467FB' : '#4B59F7')};
  }
  @media screen and (max-width: 960px) {
    width: 100%;
  }
`; 

export const CustomFormStyle = {
  backgroundColor: '#2C2F33',
  borderRadius: '8px',
  '& .MuiInputLabel-root': {
  color: '#bbb', // Label color
  },
  '& .MuiOutlinedInput-root': {
  '& fieldset': {
      borderColor: '#fff', // Default border color
  },
  '&:hover fieldset': {
      borderColor: '#00bcd4', // Hover border color
  },
  '&.Mui-focused fieldset': {
      borderColor: '#00bcd4', // Focused border color
  },
  },
  '& .MuiSelect-icon': {
    color: '#fff', // Icon color
  },
  color : 'white'
}

export const ModalStyle = {
    
  position: 'absolute',
  top: '50%',
  left: '50%',
  width : {
      xs: '70%', // Height for extra small screens
      sm: '60%', // Height for small screens
      md: '50%', // Height for medium screens
      lg: '40%', // Height for large screens
      xl: '30%', // Height for extra large screens
    },
  transform: 'translate(-50%, -50%)',
};
export default  GlobalStyles;   