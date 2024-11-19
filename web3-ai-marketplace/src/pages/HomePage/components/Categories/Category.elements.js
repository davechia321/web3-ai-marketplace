import styled from 'styled-components';

export const CategorySection = styled.div`
    color: black;
    background: white;
  
`;

export const CategoryWrapper = styled.div`
  padding-top : 30px;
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


export const DescriptionDiv = styled.div`
  color: ${(props) => props.color};
  font-size : 20px;
  font-weight : bold;
  margin: 20px 0; /* Margin for spacing */
`;
export const BackgroundDiv = styled.div`
  background-image: url(${(props) => props.backgroundImage}); /* Use the prop for the background image */
  background-size: cover; /* Cover the entire area */
  background-position: center; /* Center the image */
  padding: 30px; /* Padding for inner content */
  border-radius: 30px; /* Optional: rounded corners */
  display: flex; /* Use flexbox for layout */
  flex-direction: column; /* Stack items vertically */
  align-items: center; /* Center items horizontally */
  color: white; /* Text color */
`;

