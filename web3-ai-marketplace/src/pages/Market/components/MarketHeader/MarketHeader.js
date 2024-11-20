import React from 'react'
import {
    MarketHeaderNav,
    MarketHeaderContainer,
} from './MarketHeader.elements'
import { IconContext } from 'react-icons/lib'
import CustomSelect from '../../../../components/CustomSelect';

const sortData = {
    head: "Sort by",
    items: ['Lastest', 'Trending', 'Price (Low to Hight)', 'Price (Hight to Low)']
}

const filterData = {
    head: "Filter by",
    items: ['All', 'Finance & Market Analytics', 'Natural Language Processing', 'Predictive Analytics']
}


const MarketHeader = ({ onPageStateChange }) => {

    const handleStateChange = (head, value) => {
        onPageStateChange(head, value);
    };

    return (
        <>
            <IconContext.Provider value={{ color: '#fff' }}>
                <MarketHeaderNav>
                    <MarketHeaderContainer>
                        <div style={{ margin: '20px' }}>
                            <CustomSelect onStateChange={handleStateChange} data={sortData} />
                        </div>
                        <div style={{ margin: '20px' }}>
                            <CustomSelect onStateChange={handleStateChange} data={filterData} />
                        </div>
                    </MarketHeaderContainer>
                </MarketHeaderNav>
            </IconContext.Provider>
        </>
    )
}

export default MarketHeader;
