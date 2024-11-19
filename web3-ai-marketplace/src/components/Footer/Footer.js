import React from 'react';
import { Button } from '../../globalStyles';
import {
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaTwitter,
  FaTelegram,
  FaDiscord,
  FaMedium
} from 'react-icons/fa';
import {
  FooterContainer,
  FooterLinksContainer,
  FooterLinkItems,
  FooterLinkTitle,
  FooterLink,
  SocialMedia,
  SocialMediaWrap,
  SocialLogo,
  WebsiteRights,
  SocialIcons,
  SocialIconLink,
  FooterBottom
} from './Footer.elements';
import backImg from '../../images/footer.webp';
import backImg2 from '../../images/footer2.webp';
import Grid from '@mui/material/Grid2';

function Footer() {

  const date = new Date();

  return (
    <>
    <FooterContainer img = {backImg} img1 = {backImg2}>
      <SocialMedia>
        <SocialMediaWrap>
          <SocialIcons>
          <SocialIconLink href='/' target='_blank' aria-label='Facebook'>
              <FaMedium />
            </SocialIconLink>
            <SocialIconLink href='/' target='_blank' aria-label='Facebook'>
              <FaFacebook />
            </SocialIconLink>
            <SocialIconLink href='/' target='_blank' aria-label='Telgram'>
              <FaTelegram />
            </SocialIconLink>
            <SocialIconLink href='/' target='_blank' aria-label='Facebook'>
              <FaDiscord />
            </SocialIconLink>
            <SocialIconLink href='/' target='_blank' aria-label='Instagram'>
              <FaInstagram />
            </SocialIconLink>
            <SocialIconLink href='/' target='_blank' aria-label='YouTube' >
              <FaYoutube />
            </SocialIconLink>
            <SocialIconLink href='/' target='_blank' aria-label='Twitter'>
              <FaTwitter />
            </SocialIconLink>
          </SocialIcons>
        </SocialMediaWrap>
      </SocialMedia>
      
      <Grid container spacing={{xs : 2, md: 3}}>
          <Grid  size={{ xs: 12, sm: 12, md: 6, lg: 2, xl: 2 }}>
            <FooterLinkItems>
              <FooterLinkTitle>Layer1 / Layer0</FooterLinkTitle>
              <FooterLink to='/'>Layer1</FooterLink>
              <FooterLink to='/'>Layer0</FooterLink>
              <FooterLink to='/'>Phron Coin</FooterLink>
              <FooterLink to='/'>Ecosystem</FooterLink>
              <FooterLink to='/'>Team</FooterLink>
              <FooterLink to='/'>RoadMap</FooterLink>
            </FooterLinkItems>
            
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 6, lg: 2, xl: 2}}>
            <FooterLinkItems>
              <FooterLinkTitle>Build</FooterLinkTitle>
              <FooterLink to='/'>Github</FooterLink>
              <FooterLink to='/'>Docs</FooterLink>
            </FooterLinkItems>
            
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 6, lg: 2, xl: 2 }}>
            <FooterLinkItems>
              <FooterLinkTitle>Network</FooterLinkTitle>
              <FooterLink to='/'>PhronScan</FooterLink>
              <FooterLink to='/'>Telemetry</FooterLink>
              <FooterLink to='/'>Become a Validator</FooterLink>
            </FooterLinkItems>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 6, lg: 2, xl: 2 }}>
            <FooterLinkItems>
              <FooterLinkTitle>Community</FooterLinkTitle>
              <FooterLink to='/'>News</FooterLink>
              <FooterLink to='/'>Events</FooterLink>
            </FooterLinkItems>
          </Grid>
          <Grid size={{ xs: 12, sm: 12, md: 6, lg: 2, xl: 2 }}>
            <Button> Support </Button>
          </Grid>
      </Grid>
    </FooterContainer>
      <FooterBottom>
        <SocialLogo/>
        <div style={{justifyItems : 'right'}}>
        <div>
          <WebsiteRights>Privacy policy | Cookie policy | Terms of service | DSAR(data removal)</WebsiteRights>
          </div>
          <div>
          <WebsiteRights>{date.getFullYear()} © PhronAI All rights reserved </WebsiteRights>
        </div>
        </div>
        
        
      </FooterBottom>
     
    </>
    
      
  );
}

export default Footer;