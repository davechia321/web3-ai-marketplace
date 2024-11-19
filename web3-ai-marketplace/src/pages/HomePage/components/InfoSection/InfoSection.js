import React from 'react'
import { InfoSec, InfoRow, InfoColumn, TextWrapper, TopLine, Heading, Subtitle, ImgWrapper, Img } from './InfoSection.elements'
import { Container, Button } from '../../../../globalStyles'
const homeInfo = {
    topLine: 'F E A T U R E D',
    headline: 'Adaptive AI Staking',
    description:
      'Explore a decentralized marketplace for AI contracts, where you can access, subscribe to, and review AI-driven insights and tools',
    img: require('../../../../images/home.webp'),
  };
const InfoSection = () => {
    return (
        <>
            <InfoSec>
                <Container>
                    <TextWrapper>
                        <TopLine>{homeInfo.topLine}</TopLine>
                        <Heading>{homeInfo.headline}</Heading>
                        <Subtitle>{homeInfo.description}</Subtitle>
                    </TextWrapper>
                    <Button><pre>                                                    </pre></Button>
                </Container>
            </InfoSec>
        </>
    )
}

export default InfoSection;