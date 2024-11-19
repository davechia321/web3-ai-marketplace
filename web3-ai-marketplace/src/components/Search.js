import * as React from 'react';
import Paper from '@mui/material/Paper';
import InputBase from '@mui/material/InputBase';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';

export default function SearchInput({value, onChange}) {
  return (
    <Paper
      component="form"
      className='!shadow-none w-[200px] sm:w-[300px] md:w-[400px] lg:w-[600px]'
      sx={{borderRadius : '40px', display: 'flex', alignItems: 'center', alignSelf:'center',width:'25%', height:'40%', backgroundColor : 'white', marginLeft: '50px', marginRight : '50px'}}
    >
      <IconButton type="button" sx={{color : 'gray'}} aria-label="search">
        <SearchIcon />
      </IconButton>
      <InputBase
        sx={{paddingRight:'10px', ml: 1, flex: 1, color : 'gray', fontSize : '15px'}}
        placeholder="Search items, collections, creators.."
        value={value}
        onChange={onChange}
        inputProps={{ 'aria-label': 'Search Contract' }}
      />
    </Paper>
  );
}