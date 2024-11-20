import styled from 'styled-components';
import { Container } from '../../../../globalStyles'
export const MarketHeaderNav = styled.nav`
    background: white;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 1rem;
  }
`

export const MarketHeaderContainer = styled(Container)`
    display: flex;
    @media (max-width: 560px) {
    flex-direction: column; /* Switch to column layout for smaller screens */
    align-items: stretch; /* Make items fill container width */
    ${Container}
`
