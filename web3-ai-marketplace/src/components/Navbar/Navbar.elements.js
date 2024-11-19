import styled from 'styled-components';
import { Container } from '../../globalStyles'
import { FaMagento } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { ConnectWallet } from '@thirdweb-dev/react';
export const Nav = styled.nav`
    height: 100px;
    padding-left : 50px;
    padding-right : 50px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 1.5rem;
    position: absoulte;
    top: 0;
`

export const NavbarContainer = styled(Container)`
    display: flex;
    justify-content: space-between;
    height: 100px;

    ${Container}
`

export const NavLogo = styled(Link)`
    color: #fff;
    justify-self: flex-start;
    cursor: pointer;
    text-decoration: none;
    display: flex;
    align-items: center;
`
export const NavLogoImg = styled.img`
    display: none;  
    @media screen and (min-width: 1260px) {
        padding-right: 0;
        border: 0;
        vertical-align: middle;
        display: inline-block;
    }
`;

export const NavLogoImg1 = styled.img`
    display: none;  
    @media screen and (max-width: 1260px) {
        padding-right: 0;
        border: 0;
        vertical-align: middle;
        display: inline-block;
    }
`;

export const HamburgerIcon = styled.div`
    display: none;

    @media screen and (max-width: 1260px) {
        display: block;
        position: absolute;
        top: 0;
        right: 0;
        transform: translate(-100%, 60%);
        font-size: 1.8rem;
        cursor: pointer;   
    }
`

export const NavMenu = styled.ul`
    display: flex;
    align-items: center;
    list-style: none;
    text-align: center;
    
  
    @media screen and (max-width: 1260px) {
        display: flex;
        flex-direction: column;
        width: 100%;
        height: 90vh;
        position: absolute;
        top: 80px;
        opacity: 1;
        transition: all 0.5s ease;
        background-color: #101522;
        left: ${({ click }) => (click ? 0 : '-100%')};
    }
`
export const NavItem = styled.li`
    height: 100px;
    margin-right : 30px;
    justify-content: center;
    align-content : center;
    @media screen and (max-width: 1260px) {
        width: 100%;

        &:hover {
            border-bottom: none;
        }
    }

`

export const NavLinks = styled(Link)`
    color: black;
    font-weight : bold;
    display: flex;
    align-items: center;
    text-decoration: none;
    padding: 0.5rem 1rem;
    height: 100%;
    

    @media screen and (max-width: 960px) {
        text-align: center;
        padding: 2rem;
        width: 100%;
        display: table;

        &:hover {
            color: #4b59f7;
            transition: all 0.3s ease;
        }
    }
`
export const NavBtnLink = styled(Link)`
  display: flex;
  justify-content: center;
  align-items: center;
  text-decoration: none;
  padding: 8px 16px;
  height: 100%;
  width: 100%;
  border: none;
  outline: none;
`;

export const StyledWeb3Button = styled(ConnectWallet)`
    background-color: #713FC0 !important; /* Default background color */
    color: white !important; /* Text color */
    padding-left : 20px !important;
    padding-right : 20px !important;
    border: none; /* Remove border */
    border-radius: 50px !important; /* Rounded corners */
    transition: background-color 0.3s !important; /* Smooth transition */
    height : 40% !important;
    font-weight : bold !important;
    font-size : 1.2rem !important;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3) !important;

    &:hover {
        background-color: #200934 !important; /* Change background color on hover */
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4) !important;
    }
`;
