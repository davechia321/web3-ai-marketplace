import React, {useState, useEffect} from 'react'
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { CustomFormStyle } from '../globalStyles';

const CustomSelect = ({data, onStateChange}) =>{
    const [value, setValue] = useState(0);
    return(
        <FormControl
            fullWidth
            sx={CustomFormStyle}
            >
            <InputLabel id="demo-simple-select-label">{data.head}</InputLabel>
            <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={value}
                label={data.head}
                onChange={(e) => {setValue(e.target.value);onStateChange(data.head, e.target.value);console.log(e.target.value)}}
                sx={{
                color: '#fff', // Text color
                '& .MuiMenuItem-root': {
                    color: '#000', // Menu item text color
                },
                }}
            >
                    {data.items.map((item, index) => (
                        <MenuItem value={index}>{item}</MenuItem>
                     ))}
            </Select>
            </FormControl>
    )
}

export default CustomSelect;