import React, { useState, useEffect } from 'react'
import {
    Nav,
    NavbarContainer,
    NavLogo,
    NavLogoImg,
    HamburgerIcon,
    NavMenu,
    NavItem,
    NavLinks,
    StyledWeb3Button,
    NavLogoImg1,
} from './Navbar.elements'
import { FaTimes, FaBars } from 'react-icons/fa';
import { IconContext } from 'react-icons/lib'

import SearchInput from '../Search';
import useMarketplaceContract from '../../hooks/useMarketplaceContract';
import { Button } from '../../globalStyles';

const logo = require("../../images/logo.webp");
const logo2 = require("../../images/logo2.webp");


function Navbar() {
    const [click, setClick] = useState(false);
    const [button, setButton] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const { updateAIContracts, updateSubscriptions } = useMarketplaceContract();

    const handleClick = () => setClick(!click);

    const closeMobileMenu = () => setClick(false);

    const showButton = () => {
        // so if the screensize is <= 960px then set button state to false
        if (window.innerwidth <= 960) {
            setButton(false)
        } else {
            setButton(true)
        }
    }

    useEffect(() => {
        showButton();
        updateAIContracts();
        updateSubscriptions();
    }, [])

    window.addEventListener('resize', showButton);

    return (
        <>
            <IconContext.Provider value={{ color: '#fff' }}>
                <Nav>
                    <NavbarContainer>
                        <NavLogo to='/'>
                            <NavLogoImg src={logo}/>
                            <NavLogoImg1 src={logo2}/>
                        </NavLogo>
                        <NavMenu onClick={handleClick} click={click} >
                            <NavItem>
                                <NavLinks to='/market' onClick={closeMobileMenu}>
                                    Discover
                                </NavLinks>
                            </NavItem>
                            <NavItem>
                                <NavLinks to='/' onClick={closeMobileMenu}>
                                    Learn
                                </NavLinks>
                            </NavItem>
                        </NavMenu>
                        <HamburgerIcon onClick={handleClick}>
                            {click ? <FaTimes /> : <FaBars />}
                        </HamburgerIcon>
                        <SearchInput value={searchQuery} onChange={(e) => { setSearchQuery(e.target.value) }} />
                        <NavMenu onClick={handleClick} click={click} >
                            <NavItem>
                                <Button>Contribute</Button>
                            </NavItem>
                            <NavItem>
                                {button ? (
                                    <StyledWeb3Button switchToActiveChain={true} >
                                        Connect Wallet
                                    </StyledWeb3Button>)
                                    : (
                                        <StyledWeb3Button
                                            onClick={closeMobileMenu} fontbig primary
                                            switchToActiveChain={true}
                                        >
                                        </StyledWeb3Button>)}
                            </NavItem>
                        </NavMenu>
                    </NavbarContainer>
                </Nav>
            </IconContext.Provider>
        </>
    )
}

export default Navbar
