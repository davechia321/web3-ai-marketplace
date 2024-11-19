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
  margin-right: 0px;
  margin-left: 0px;
  padding-right: 30px;
  padding-left: 30px;
  @media screen and (max-width: 991px) {
    padding-right: 30px;
    padding-left: 30px;
  }
`;

export const Button = styled.button`
    background-color: #713FC0 !important; /* Default background color */
    color: white !important; /* Text color */
    border: none; /* Remove border */
    padding-left : 20px;
    padding-right : 20px;
    border-radius: 50px !important; /* Rounded corners */
    transition: background-color 0.3s !important; /* Smooth transition */
    height : 40px;
    font-weight : bold;
    font-size : 1rem;
    cursor : pointer;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3) !important;
    &:hover {
        background-color: #200934 !important; /* Change background color on hover */
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4) !important;
    }
`;
export const CustomFormStyle = {
  backgroundColor: '#A497F3',
  '& .MuiInputLabel-root': {
    color: '#bbb', // Label color
  },
  '& .MuiOutlinedInput-root': {
  
  '&.Mui-focused fieldset': {
      borderColor: '#7766E0', // Focused border color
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