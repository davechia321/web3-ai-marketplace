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
      sx={{ p: '2px 4px', display: 'flex', alignItems: 'center', height:'50%', backgroundColor : '#3047d0c2', marginRight:'50px', marginLeft:'50px'}}
    >
      <InputBase
        sx={{ ml: 1, flex: 1, color : 'white'}}
        placeholder="Search Contracts"
        value={value}
        onChange={onChange}
        inputProps={{ 'aria-label': 'Search Contract' }}
      />
      <IconButton type="button" sx={{ p: '10px', color : 'white'}} aria-label="search">
        <SearchIcon />
      </IconButton>
    </Paper>
  );
}