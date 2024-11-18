import React, { useState, useEffect } from 'react'
import {
    Nav,
    NavbarContainer,
    NavLogo,
    NavIcon,
    HamburgerIcon,
    NavMenu,
    NavItem,
    NavLinks,
    NavItemBtn,
    StyledWeb3Button,
} from './Navbar.elements'
import { FaTimes, FaBars } from 'react-icons/fa';
import { IconContext } from 'react-icons/lib'
import { Button } from '../../globalStyles';

import SearchInput from '../Search';
import useMarketplaceContract from '../../hooks/useMarketplaceContract';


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
                            <NavIcon />
                            Title
                        </NavLogo>
                        <HamburgerIcon onClick={handleClick}>
                            {click ? <FaTimes /> : <FaBars />}
                        </HamburgerIcon>
                        <div style={{
                            display: 'grid',
                            placeItems: 'center' // Center both horizontally and vertically
                        }}>
                            <SearchInput value={searchQuery} onChange={(e) => { setSearchQuery(e.target.value) }} />
                        </div>
                        <NavMenu onClick={handleClick} click={click} >
                            <NavItem>
                                <NavLinks to='/' onClick={closeMobileMenu}>
                                    Home
                                </NavLinks>
                            </NavItem>
                            <NavItem>
                                <NavLinks to='/market' onClick={closeMobileMenu}>
                                    Market
                                </NavLinks>
                            </NavItem>
                            <NavItem>
                                <NavLinks to='/dashboard' onClick={closeMobileMenu}>
                                    Dashboard
                                </NavLinks>
                            </NavItem>
                            <NavItemBtn>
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
                            </NavItemBtn>
                        </NavMenu>
                    </NavbarContainer>
                </Nav>
            </IconContext.Provider>
        </>
    )
}

export default Navbar
